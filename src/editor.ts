import { LitElement, TemplateResult, css, html, nothing } from "lit";
import { customElement, property, state } from "lit/decorators.js";
import { BOOK_PAGE_LIMITS, CardConfig, HassLike, PageLimits, SERIES_PAGE_LIMITS, SmartScope, filterPlayers, findScope } from "./logic";

@customElement("bookorbit-card-editor")
export class BookOrbitCardEditor extends LitElement {
  @property({ attribute: false }) hass?: HassLike;

  @state() private _config: CardConfig = {};
  /** `null` while loading. `"failed"` when the service call failed, so the field becomes a text box. */
  @state() private _scopes: SmartScope[] | "failed" | null = null;

  private _scopesRequested = false;

  setConfig(config: CardConfig): void {
    this._config = config;
  }

  protected willUpdate(): void {
    if (this.hass && !this._scopesRequested) {
      this._scopesRequested = true;
      void this._loadScopes();
    }
  }

  private async _loadScopes(): Promise<void> {
    try {
      const res = await this.hass!.callWS<{ response: { smart_scopes: SmartScope[] } }>({
        type: "call_service",
        domain: "bookorbit",
        service: "get_smart_scopes",
        service_data: {},
        return_response: true,
      });
      const list = res.response.smart_scopes;
      this._scopes = Array.isArray(list) ? list : "failed";
    } catch {
      this._scopes = "failed";
    }
  }

  /** An empty value removes the key, so the YAML stays short. */
  private _set(key: keyof CardConfig, value: CardConfig[keyof CardConfig]): void {
    const config = { ...this._config, [key]: value };
    if (value === undefined || value === "") delete config[key];
    this._config = config;
    this.dispatchEvent(new CustomEvent("config-changed", { detail: { config }, bubbles: true, composed: true }));
  }

  private _setSize(key: "page_size" | "series_page_size", limits: PageLimits, raw: string): void {
    const n = Number(raw);
    this._set(key, raw.trim() !== "" && Number.isInteger(n) && n >= 1 && n <= limits.max ? n : undefined);
  }

  private _onScope(e: Event): void {
    const value = (e.target as HTMLSelectElement).value;
    const scopes = Array.isArray(this._scopes) ? this._scopes : [];
    this._set("smart_scope", scopes.find((s) => String(s.id) === value)?.id ?? value);
  }

  private _renderPlayer(): TemplateResult {
    const players = this.hass ? filterPlayers(this.hass) : [];
    const current = this._config.default_player ?? "";
    return html`<label>
      <span>Default player</span>
      <select @change=${(e: Event) => this._set("default_player", (e.target as HTMLSelectElement).value)}>
        <option value="" ?selected=${!current}>No default player</option>
        ${players.map((p) => html`<option value=${p.id} ?selected=${p.id === current}>${p.name}</option>`)}
        ${current && !players.some((p) => p.id === current)
          ? html`<option value=${current} selected>${current} (not found)</option>`
          : nothing}
      </select>
      <small>The card uses this player until you choose one in the card.</small>
    </label>`;
  }

  private _renderScope(): TemplateResult {
    const scopes = this._scopes;
    const raw = String(this._config.smart_scope ?? "");
    if (scopes === "failed") {
      return html`<label>
        <span>Smart scope</span>
        <input
          type="text"
          .value=${raw}
          placeholder="Scope id or name"
          @input=${(e: Event) => this._set("smart_scope", (e.target as HTMLInputElement).value.trim())}
        />
        <small>The card could not load the list of scopes. Type the scope id or name.</small>
      </label>`;
    }
    const list = scopes ?? [];
    const match = findScope(list, this._config.smart_scope);
    return html`<label>
      <span>Smart scope</span>
      <select ?disabled=${scopes === null} @change=${this._onScope}>
        <option value="" ?selected=${!raw}>All books</option>
        ${list.map((s) => html`<option value=${String(s.id)} ?selected=${s === match}>${s.name}</option>`)}
        ${raw && scopes && !match ? html`<option value=${raw} selected>${raw} (not found)</option>` : nothing}
      </select>
      <small>Show only the books in one BookOrbit smart scope.</small>
    </label>`;
  }

  private _renderSize(key: "page_size" | "series_page_size", label: string, limits: PageLimits): TemplateResult {
    return html`<label>
      <span>${label}</span>
      <input
        type="number"
        min="1"
        max=${limits.max}
        step="1"
        placeholder=${limits.fallback}
        .value=${String(this._config[key] ?? "")}
        @input=${(e: Event) => this._setSize(key, limits, (e.target as HTMLInputElement).value)}
      />
      <small>From 1 to ${limits.max}. The default is ${limits.fallback}.</small>
    </label>`;
  }

  protected render(): TemplateResult {
    return html`<div class="form">
      ${this._renderPlayer()} ${this._renderScope()} ${this._renderSize("page_size", "Books on one page", BOOK_PAGE_LIMITS)}
      ${this._renderSize("series_page_size", "Series on one page", SERIES_PAGE_LIMITS)}
    </div>`;
  }

  static styles = css`
    .form {
      display: flex;
      flex-direction: column;
      gap: 16px;
    }
    label {
      display: flex;
      flex-direction: column;
      gap: 4px;
    }
    label > span {
      font-weight: 500;
    }
    select,
    input {
      box-sizing: border-box;
      width: 100%;
      min-height: 44px;
      padding: 0 12px;
      font: inherit;
      color: var(--primary-text-color);
      background: var(--secondary-background-color);
      border: 1px solid var(--divider-color);
      border-radius: 8px;
    }
    select:focus-visible,
    input:focus-visible {
      outline: 2px solid var(--primary-color);
      outline-offset: 2px;
    }
    small {
      color: var(--secondary-text-color);
    }
  `;
}

declare global {
  interface HTMLElementTagNameMap {
    "bookorbit-card-editor": BookOrbitCardEditor;
  }
}
