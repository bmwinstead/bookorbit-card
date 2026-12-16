import { LitElement, PropertyValues, TemplateResult, css, html, nothing, svg } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import "./editor";
import {
  Audiobook,
  CardConfig,
  HassLike,
  Page,
  SERIES_PAGE_LIMITS,
  Player,
  SeriesSummary,
  SmartScope,
  buildPlayCall,
  errorMessage,
  filterPlayers,
  findScope,
  formatDuration,
  matchesQuery,
  paginate,
  progressPercent,
  seriesIndexOf,
  sortBySeriesIndex,
} from "./logic";

const STORAGE_KEY = "bookorbit-card:player";
const SEARCH_DELAY_MS = 300;
const MIN_SEARCH_CHARS = 2;
// Cover links last 1 hour. Reload at half that when the tab comes back.
const STALE_MS = 30 * 60 * 1000;
const TOAST_MS = 6000;

const ICONS = {
  play: "M8,5.14V19.14L19,12.14L8,5.14Z",
  pause: "M14,19H18V5H14M6,19H10V5H6V19Z",
  prev: "M6,18V6H8V18H6M9.5,12L18,6V18L9.5,12Z",
  next: "M16,18H18V6H16M6,18L14.5,12L6,6V18Z",
  back: "M20,11V13H8L13.5,18.5L12.08,19.92L4.16,12L12.08,4.08L13.5,5.5L8,11H20Z",
  close: "M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z",
  speaker:
    "M17,2H7C5.89,2 5,2.89 5,4V20A2,2 0 0,0 7,22H17A2,2 0 0,0 19,20V4C19,2.89 18.1,2 17,2M12,4A2,2 0 0,1 14,6A2,2 0 0,1 12,8A2,2 0 0,1 10,6A2,2 0 0,1 12,4M12,20A4,4 0 0,1 8,16A4,4 0 0,1 12,12A4,4 0 0,1 16,16A4,4 0 0,1 12,20Z",
};

const icon = (name: keyof typeof ICONS) =>
  html`<svg viewBox="0 0 24 24" aria-hidden="true">${svg`<path d=${ICONS[name]}></path>`}</svg>`;

interface Toast {
  text: string;
  error: boolean;
}

declare global {
  interface Window {
    customCards?: Array<Record<string, unknown>>;
  }
}

@customElement("bookorbit-card")
export class BookOrbitCard extends LitElement {
  @property({ attribute: false }) hass!: HassLike;

  @state() private _config: CardConfig = {};
  @state() private _page = 1;
  @state() private _seriesPage = 1;
  @state() private _series: SeriesSummary[] | null = null;
  @state() private _open: SeriesSummary | null = null;
  @state() private _books: Audiobook[] | null = null;
  @state() private _results: Audiobook[] | null = null;
  @state() private _query = "";
  @state() private _loading = false;
  @state() private _error = "";
  @state() private _picker = false;
  @state() private _pending: Audiobook | null = null;
  @state() private _busy: Audiobook["book_id"] | null = null;
  @state() private _playerId = "";
  @state() private _toast: Toast | null = null;
  @state() private _failed = new Set<string>();
  @state() private _scopes: SmartScope[] | null = null;

  private _players: Player[] = [];
  private _started = false;
  private _loadedAt = 0;
  private _token = 0;
  private _searchTimer?: ReturnType<typeof setTimeout>;
  private _toastTimer?: ReturnType<typeof setTimeout>;

  setConfig(config: CardConfig): void {
    if (!config) throw new Error("Invalid configuration");
    const scopeChanged = this._scope() !== this._scopeOf(config);
    this._config = config;
    this._playerId = this._readStored();
    if (scopeChanged && this._started) {
      this._open = null;
      this._books = null;
      this._results = null;
      this._query = "";
      this._page = this._seriesPage = 1;
      void this._loadScopes();
      void this._loadSeries();
    }
  }

  static getConfigElement(): HTMLElement {
    return document.createElement("bookorbit-card-editor");
  }

  getCardSize(): number {
    return 6;
  }

  static getStubConfig(): Record<string, unknown> {
    return {};
  }

  connectedCallback(): void {
    super.connectedCallback();
    document.addEventListener("visibilitychange", this._onVisible);
    if (this._started) this._reload();
  }

  disconnectedCallback(): void {
    super.disconnectedCallback();
    document.removeEventListener("visibilitychange", this._onVisible);
    clearTimeout(this._searchTimer);
    clearTimeout(this._toastTimer);
  }

  private _onVisible = () => {
    if (document.visibilityState === "visible" && Date.now() - this._loadedAt > STALE_MS) this._reload();
  };

  protected shouldUpdate(changed: PropertyValues): boolean {
    if (changed.size === 1 && changed.has("hass")) {
      const old = changed.get("hass") as HassLike | undefined;
      if (old && old.entities === this.hass.entities && this._players.every((p) => old.states[p.id] === this.hass.states[p.id])) {
        return false;
      }
    }
    return true;
  }

  protected willUpdate(changed: PropertyValues): void {
    if (!this.hass) return;
    if (changed.has("hass")) this._players = filterPlayers(this.hass);
    if (!this._started) {
      this._started = true;
      void this._loadSeries();
      void this._loadScopes();
    }
  }

  // ---- data ----

  private _scopeOf(config: CardConfig): string {
    return String(config.smart_scope ?? "").trim();
  }

  private _scope(): string {
    return this._scopeOf(this._config);
  }

  /** The `smart_scope` field for get_library and get_series, or nothing when the card shows all books. */
  private _scopeData(): { smart_scope?: string | number } {
    const scope = this._scope();
    return scope ? { smart_scope: this._config.smart_scope } : {};
  }

  /** Looks up the scope name for the header chip. The chip shows the configured value if this fails. */
  private async _loadScopes(): Promise<void> {
    if (!this._scope() || this._scopes) return;
    try {
      const r = await this._call<{ smart_scopes: SmartScope[] }>("get_smart_scopes");
      this._scopes = Array.isArray(r.smart_scopes) ? r.smart_scopes : [];
    } catch {
      this._scopes = [];
    }
  }

  private async _call<T>(service: string, data: Record<string, unknown> = {}): Promise<T> {
    const res = await this.hass.callWS<{ response: T }>({
      type: "call_service",
      domain: "bookorbit",
      service,
      service_data: data,
      return_response: true,
    });
    return res.response;
  }

  private async _guarded<T>(work: () => Promise<T>, apply: (value: T) => void): Promise<void> {
    const token = ++this._token;
    this._loading = true;
    this._error = "";
    try {
      const value = await work();
      if (token !== this._token) return;
      apply(value);
      this._loadedAt = Date.now();
    } catch (err) {
      if (token === this._token) this._error = errorMessage(err);
    } finally {
      if (token === this._token) this._loading = false;
    }
  }

  private _loadSeries(): Promise<void> {
    return this._guarded(
      () => this._call<{ series: SeriesSummary[] }>("get_series", this._scopeData()),
      (r) => {
        this._series = r.series;
        this._failed = new Set();
      },
    );
  }

  private _loadBooks(series: SeriesSummary): Promise<void> {
    return this._guarded(
      () => this._call<{ audiobooks: Audiobook[] }>("get_library", { series: String(series.id), ...this._scopeData() }),
      (r) => {
        this._books = sortBySeriesIndex(r.audiobooks, series.id);
        this._failed = new Set();
      },
    );
  }

  private async _runSearch(): Promise<void> {
    const q = this._query.trim();
    if (q.length < MIN_SEARCH_CHARS) {
      this._results = null;
      return;
    }
    await this._guarded(
      () => this._call<{ audiobooks: Audiobook[] }>("get_library", { search: q, ...this._scopeData() }),
      (r) => {
        this._results = r.audiobooks;
        this._failed = new Set();
      },
    );
  }

  private _reload(): void {
    if (!this.hass) return;
    if (this._open) void this._loadBooks(this._open);
    else {
      void this._loadSeries();
      if (this._results) void this._runSearch();
    }
  }

  // ---- actions ----

  private _openSeries(series: SeriesSummary): void {
    this._open = series;
    this._books = null;
    this._results = null;
    // The grid page only fits the unfiltered list, so a filtered grid goes back to page 1.
    if (this._query) this._seriesPage = 1;
    this._query = "";
    this._page = 1;
    void this._loadBooks(series);
  }

  private _back(): void {
    this._open = null;
    this._books = null;
    this._query = "";
    this._page = 1;
    void this._loadSeries();
  }

  private _onSearch(e: Event): void {
    this._query = (e.target as HTMLInputElement).value;
    this._page = 1;
    this._seriesPage = 1;
    clearTimeout(this._searchTimer);
    if (this._open) return;
    this._searchTimer = setTimeout(() => void this._runSearch(), SEARCH_DELAY_MS);
  }

  private _goToPage(key: "_page" | "_seriesPage", page: number): void {
    this[key] = page;
    // The series grid scrolls to the card itself, so the search box and header show too.
    void this.updateComplete.then(() =>
      (key === "_page" ? (this.renderRoot.querySelector(".books") ?? this) : this).scrollIntoView?.({ block: "start" }),
    );
  }

  private _choosePlayer(player: Player): void {
    this._playerId = player.id;
    try {
      localStorage.setItem(STORAGE_KEY, player.id);
    } catch {
      // Storage is blocked. The choice lasts until the page reloads.
    }
    this._picker = false;
    const pending = this._pending;
    this._pending = null;
    if (pending) void this._play(pending);
  }

  private _closePicker(): void {
    this._picker = false;
    this._pending = null;
  }

  private _readStored(): string {
    try {
      return localStorage.getItem(STORAGE_KEY) ?? "";
    } catch {
      return "";
    }
  }

  private _showToast(text: string, error = false): void {
    this._toast = { text, error };
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => (this._toast = null), TOAST_MS);
  }

  private _player(): Player | undefined {
    const byId = (id?: string) => this._players.find((p) => p.id === id);
    return byId(this._playerId) ?? byId(this._config.default_player);
  }

  private async _play(book: Audiobook): Promise<void> {
    const player = this._player();
    if (!player) {
      this._pending = book;
      this._picker = true;
      return;
    }
    this._busy = book.book_id;
    try {
      await this.hass.callWS(buildPlayCall(player.id, book));
      this._showToast(`Playing ${book.title ?? "book"} on ${player.name}.`);
    } catch (err) {
      this._showToast(`Could not play ${book.title ?? "book"}: ${errorMessage(err)}`, true);
    } finally {
      this._busy = null;
    }
  }

  private _control(service: string, data: Record<string, unknown> = {}): void {
    this.hass
      .callWS({
        type: "call_service",
        domain: "media_player",
        service,
        target: { entity_id: this._player()?.id },
        service_data: data,
      })
      .catch((err) => this._showToast(`Player error: ${errorMessage(err)}`, true));
  }

  // ---- render ----

  private _cover(url: string | null, alt: string, label: string): TemplateResult {
    if (!url || this._failed.has(url)) {
      return html`<div class="cover ph" aria-hidden="true">${label.trim().charAt(0).toUpperCase()}</div>`;
    }
    return html`<img
      class="cover"
      src=${url}
      alt=${alt}
      loading="lazy"
      @error=${() => (this._failed = new Set(this._failed).add(url))}
    />`;
  }

  private _bookRow(book: Audiobook, seriesId?: SeriesSummary["id"]): TemplateResult {
    const title = book.title ?? "Untitled";
    const index = seriesId == null ? null : seriesIndexOf(book, seriesId);
    const pct = progressPercent(book);
    const meta = [formatDuration(book.duration_seconds), pct == null ? "" : `${pct}% done`].filter(Boolean).join(" · ");
    return html`<li>
      <button class="book" @click=${() => void this._play(book)} aria-label=${`Play ${title}`}>
        ${this._cover(book.cover_url, `Cover of ${title}`, title)}
        <span class="text">
          <span class="title">${index != null ? html`<span class="idx">${index}.</span> ` : nothing}${title}</span>
          ${book.authors.length ? html`<span class="sub">${book.authors.join(", ")}</span>` : nothing}
          ${book.narrators.length ? html`<span class="sub">Narrated by ${book.narrators.join(", ")}</span>` : nothing}
          ${meta ? html`<span class="sub">${meta}</span>` : nothing}
          ${pct == null ? nothing : html`<span class="bar" aria-hidden="true"><span style="width:${pct}%"></span></span>`}
        </span>
        <span class="go">${this._busy === book.book_id ? html`<span class="sub">Starting…</span>` : icon("play")}</span>
      </button>
    </li>`;
  }

  private _bookList(books: Audiobook[], seriesId?: SeriesSummary["id"]): TemplateResult {
    const p = paginate(books, this._page, this._config.page_size);
    return html`<ul class="books">${p.items.map((b) => this._bookRow(b, seriesId))}</ul>${this._pager(p, "_page")}`;
  }

  private _pager(p: Page<unknown>, key: "_page" | "_seriesPage"): TemplateResult | typeof nothing {
    if (p.pageCount < 2) return nothing;
    return html`<nav class="pager" aria-label="Pagination">
      <button class="page-btn" ?disabled=${p.page <= 1} @click=${() => this._goToPage(key, p.page - 1)} aria-label="Previous page">Previous</button>
      <span class="pages" aria-live="polite">
        <span class="title">Page ${p.page} of ${p.pageCount}</span>
        <span class="sub">${p.start} to ${p.end} of ${p.total}</span>
      </span>
      <button class="page-btn" ?disabled=${p.page >= p.pageCount} @click=${() => this._goToPage(key, p.page + 1)} aria-label="Next page">Next</button>
    </nav>`;
  }

  private _renderSeriesGrid(): TemplateResult {
    const list = (this._series ?? []).filter((s) => matchesQuery([s.name], this._query));
    const grid = paginate(list, this._seriesPage, this._config.series_page_size, SERIES_PAGE_LIMITS);
    const searching = this._query.trim().length >= MIN_SEARCH_CHARS;
    return html`
      ${list.length
        ? html`<ul class="grid">
            ${grid.items.map(
              (s) => html`<li>
                <button class="tile" @click=${() => this._openSeries(s)}>
                  ${this._cover(s.cover_url, `Cover of ${s.name ?? "series"}`, s.name ?? "?")}
                  <span class="title">${s.name ?? "Unnamed series"}</span>
                  <span class="sub">${s.book_count} ${s.book_count === 1 ? "book" : "books"}</span>
                </button>
              </li>`,
            )}
          </ul>
          ${this._pager(grid, "_seriesPage")}`
        : this._series && !this._loading && !searching
          ? html`<p class="note">No series found.</p>`
          : nothing}
      ${searching && this._results
        ? html`<h3>Books</h3>
            ${this._results.length
              ? this._bookList(this._results)
              : html`<p class="note">No books found.</p>`}`
        : nothing}
    `;
  }

  private _renderBooks(): TemplateResult {
    const open = this._open!;
    const books = (this._books ?? []).filter((b) => matchesQuery([b.title, ...b.authors, ...b.narrators], this._query));
    return html`${books.length
      ? this._bookList(books, open.id)
      : this._books && !this._loading
        ? html`<p class="note">No books found.</p>`
        : nothing}`;
  }

  private _renderPicker(): TemplateResult {
    return html`
      <div class="head">
        <h2>Choose a player</h2>
        <button class="icon" @click=${this._closePicker} aria-label="Close">${icon("close")}</button>
      </div>
      ${this._players.length
        ? html`<ul class="players">
            ${this._players.map(
              (p) => html`<li>
                <button class="player" aria-pressed=${p.id === this._playerId} @click=${() => this._choosePlayer(p)}>
                  ${icon("speaker")}
                  <span class="text"><span class="title">${p.name}</span><span class="sub">${p.state}</span></span>
                </button>
              </li>`,
            )}
          </ul>`
        : html`<p class="note">No Music Assistant players found.</p>`}
    `;
  }

  private _renderNowPlaying(): TemplateResult | typeof nothing {
    const player = this._player();
    if (!player) return nothing;
    const s = this.hass.states[player.id];
    const attrs = s?.attributes ?? {};
    const off = player.state === "unavailable" || player.state === "unknown";
    const volume = typeof attrs.volume_level === "number" ? Math.round(attrs.volume_level * 100) : 0;
    const picture = typeof attrs.entity_picture === "string" ? attrs.entity_picture : null;
    const title = typeof attrs.media_title === "string" && attrs.media_title ? attrs.media_title : "Nothing playing";
    const playing = player.state === "playing";
    return html`<div class="now" role="group" aria-label="Now playing">
      ${this._cover(picture, `Cover of ${title}`, title)}
      <span class="text"><span class="title">${title}</span><span class="sub">${player.name} · ${player.state}</span></span>
      <span class="ctl">
        <button class="icon" ?disabled=${off} @click=${() => this._control("media_previous_track")} aria-label="Previous">${icon("prev")}</button>
        <button class="icon main" ?disabled=${off} @click=${() => this._control("media_play_pause")} aria-label=${playing ? "Pause" : "Play"}>
          ${icon(playing ? "pause" : "play")}
        </button>
        <button class="icon" ?disabled=${off} @click=${() => this._control("media_next_track")} aria-label="Next">${icon("next")}</button>
      </span>
      <input
        class="vol"
        type="range"
        min="0"
        max="100"
        step="1"
        aria-label="Volume"
        ?disabled=${off}
        .value=${String(volume)}
        @change=${(e: Event) => this._control("volume_set", { volume_level: Number((e.target as HTMLInputElement).value) / 100 })}
      />
    </div>`;
  }

  protected render(): TemplateResult {
    if (!this.hass) return html`<ha-card></ha-card>`;
    const player = this._player();
    return html`<ha-card>
      ${this._picker
        ? this._renderPicker()
        : html`
            <div class="head">
              ${this._open
                ? html`<button class="icon" @click=${this._back} aria-label="Back to all series">${icon("back")}</button>`
                : nothing}
              <h2>${this._open ? (this._open.name ?? "Series") : "Audiobooks"}</h2>
              <button class="who" @click=${() => (this._picker = true)}>
                ${icon("speaker")}<span>${player?.name ?? "Choose player"}</span>
              </button>
            </div>
            ${this._scope()
              ? html`<p class="scope"><span>Scope: ${findScope(this._scopes ?? [], this._config.smart_scope)?.name ?? this._scope()}</span></p>`
              : nothing}
            <input
              class="search"
              type="search"
              placeholder=${this._open ? "Search this series" : "Search series and books"}
              aria-label="Search"
              .value=${this._query}
              @input=${this._onSearch}
            />
            ${this._error ? html`<p class="note err" role="alert">${this._error}</p>` : nothing}
            ${this._loading ? html`<p class="note" role="status">Loading…</p>` : nothing}
            ${this._open ? this._renderBooks() : this._renderSeriesGrid()}
          `}
      <div class="toast ${this._toast?.error ? "err" : ""}" role=${this._toast?.error ? "alert" : "status"}>${this._toast?.text ?? ""}</div>
      ${this._renderNowPlaying()}
    </ha-card>`;
  }

  static styles = css`
    :host {
      display: block;
    }
    ha-card {
      display: block;
      padding: 12px;
      box-sizing: border-box;
      color: var(--primary-text-color);
    }
    ul {
      list-style: none;
      margin: 0;
      padding: 0;
    }
    button {
      font: inherit;
      color: inherit;
      background: none;
      border: 0;
      cursor: pointer;
      text-align: left;
    }
    button:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    button:disabled {
      opacity: 0.4;
      cursor: default;
    }
    svg {
      width: 24px;
      height: 24px;
      fill: currentColor;
      flex: none;
    }
    h2 {
      flex: 1;
      margin: 0;
      font-size: 1.2rem;
      font-weight: 500;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    h3 {
      margin: 16px 0 4px;
      font-size: 1rem;
      font-weight: 500;
    }
    .head {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-bottom: 8px;
    }
    .icon {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: 44px;
      height: 44px;
      border-radius: 50%;
      color: var(--primary-text-color);
    }
    .icon.main {
      background: var(--primary-color);
      color: var(--text-primary-color, #fff);
    }
    .who {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      min-height: 44px;
      max-width: 50%;
      padding: 0 12px;
      border: 1px solid var(--divider-color);
      border-radius: 22px;
    }
    .who span {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .scope {
      margin: 0 0 8px;
    }
    .scope span {
      display: inline-block;
      max-width: 100%;
      padding: 2px 10px;
      font-size: 0.85rem;
      color: var(--secondary-text-color);
      border: 1px solid var(--divider-color);
      border-radius: 12px;
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
      box-sizing: border-box;
    }
    .search {
      width: 100%;
      box-sizing: border-box;
      min-height: 44px;
      padding: 0 12px;
      margin-bottom: 8px;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    .note {
      margin: 12px 0;
      color: var(--secondary-text-color);
    }
    .err {
      color: var(--error-color, #db4437);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(104px, 1fr));
      gap: 12px;
    }
    .tile {
      display: flex;
      flex-direction: column;
      gap: 4px;
      width: 100%;
    }
    .tile .title {
      font-size: 0.9rem;
    }
    .cover {
      display: block;
      width: 100%;
      aspect-ratio: 1;
      object-fit: cover;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .ph {
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.6rem;
      color: var(--secondary-text-color);
      box-sizing: border-box;
      border: 1px solid var(--divider-color);
    }
    .book,
    .player {
      display: flex;
      align-items: center;
      gap: 12px;
      width: 100%;
      min-height: 56px;
      padding: 8px 0;
      border-bottom: 1px solid var(--divider-color);
    }
    .book .cover,
    .now .cover {
      width: 64px;
      flex: none;
    }
    .now .cover {
      width: 48px;
    }
    .text {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    .title {
      font-weight: 500;
      overflow-wrap: anywhere;
    }
    .now .title {
      overflow: hidden;
      text-overflow: ellipsis;
      white-space: nowrap;
    }
    .idx {
      color: var(--secondary-text-color);
    }
    .sub {
      font-size: 0.85rem;
      color: var(--secondary-text-color);
    }
    .bar {
      height: 4px;
      margin-top: 4px;
      background: var(--divider-color);
      border-radius: 2px;
      overflow: hidden;
    }
    .bar span {
      display: block;
      height: 100%;
      background: var(--primary-color);
    }
    .pager {
      display: flex;
      align-items: center;
      gap: 8px;
      margin-top: 12px;
    }
    .pages {
      flex: 1;
      min-width: 0;
      display: flex;
      flex-direction: column;
      align-items: center;
      text-align: center;
    }
    .page-btn {
      min-width: 88px;
      min-height: 44px;
      padding: 0 16px;
      text-align: center;
      border: 1px solid var(--divider-color);
      border-radius: 22px;
    }
    .player[aria-pressed="true"] {
      color: var(--primary-color);
    }
    .toast {
      min-height: 0;
      margin-top: 8px;
      font-size: 0.9rem;
      color: var(--secondary-text-color);
    }
    .toast:not(:empty) {
      padding: 8px 12px;
      border-radius: 8px;
      background: var(--secondary-background-color);
    }
    .toast.err {
      color: var(--error-color, #db4437);
    }
    .now {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 8px 12px;
      margin-top: 12px;
      padding-top: 12px;
      border-top: 1px solid var(--divider-color);
    }
    .ctl {
      display: flex;
      gap: 4px;
    }
    .vol {
      flex: 1 1 100%;
      width: 100%;
      height: 32px;
      margin: 0;
      accent-color: var(--primary-color);
    }
    @media (min-width: 600px) {
      ha-card {
        padding: 16px;
      }
      .grid {
        grid-template-columns: repeat(auto-fill, minmax(140px, 1fr));
      }
      .vol {
        flex: 0 1 160px;
      }
    }
  `;
}

window.customCards = window.customCards ?? [];
window.customCards.push({
  type: "bookorbit-card",
  name: "BookOrbit",
  description: "Browse BookOrbit audiobooks by series and play them on a Music Assistant player.",
});
