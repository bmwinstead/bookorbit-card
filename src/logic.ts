export interface SeriesSummary {
  id: number | string;
  name: string | null;
  book_count: number;
  cover_url: string | null;
}

export interface SeriesRef {
  id: number | string;
  name: string | null;
  index: string | number | null;
}

export interface Progress {
  position_seconds: number | null;
  percent: number | null;
}

export interface Audiobook {
  book_id: number | string;
  title: string | null;
  authors: string[];
  narrators: string[];
  series: SeriesRef[];
  duration_seconds: number | null;
  progress: Progress | number | null;
  ma_media_id: string;
  cover_url: string | null;
}

export interface Player {
  id: string;
  name: string;
  state: string;
}

export interface HassLike {
  states: Record<string, { state: string; attributes: Record<string, unknown> } | undefined>;
  entities?: Record<string, { platform?: string } | undefined>;
  callWS<T>(msg: Record<string, unknown>): Promise<T>;
}

export interface SmartScope {
  id: number;
  name: string;
}

export interface CardConfig {
  type?: string;
  default_player?: string;
  /** A BookOrbit smart scope, by id or by name. Empty means all books. */
  smart_scope?: string | number;
  page_size?: number;
  series_page_size?: number;
}

export const PLAYER_PLATFORM = "music_assistant";

/** Parse a series index. Rows carry strings such as "2.1", so a string sort would put "10" before "2". */
export function indexValue(index: string | number | null | undefined): number {
  const n = typeof index === "number" ? index : parseFloat(index ?? "");
  return Number.isNaN(n) ? Infinity : n;
}

export function seriesIndexOf(book: Audiobook, seriesId: number | string): string | number | null {
  return book.series.find((s) => String(s.id) === String(seriesId))?.index ?? null;
}

/** Sort by the index in the viewed series. Books without an index go last, then by title. */
export function sortBySeriesIndex(books: Audiobook[], seriesId: number | string): Audiobook[] {
  const key = (b: Audiobook) => indexValue(seriesIndexOf(b, seriesId));
  return [...books].sort((a, b) => {
    const ka = key(a);
    const kb = key(b);
    if (ka !== kb) return ka < kb ? -1 : 1;
    return (a.title ?? "").localeCompare(b.title ?? "");
  });
}

export function formatDuration(seconds: number | null | undefined): string {
  if (seconds == null || !Number.isFinite(seconds) || seconds < 0) return "";
  const minutes = Math.round(seconds / 60);
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  if (h === 0) return `${m}m`;
  return m === 0 ? `${h}h` : `${h}h ${m}m`;
}

/** Percent done, 0 to 100, or null if the book is unstarted. Uses the position when both it and the duration are known; otherwise `percent`, which the integration documents as 0 to 100. */
export function progressPercent(book: Pick<Audiobook, "progress" | "duration_seconds">): number | null {
  const p = book.progress;
  if (p == null) return null;
  let value: number | null;
  if (typeof p === "number") value = p;
  else if (p.position_seconds != null && book.duration_seconds) value = (p.position_seconds / book.duration_seconds) * 100;
  else value = p.percent;
  if (value == null || !Number.isFinite(value)) return null;
  return Math.min(100, Math.max(0, Math.round(value)));
}

export function filterPlayers(hass: Pick<HassLike, "states" | "entities">): Player[] {
  return Object.entries(hass.entities ?? {})
    .filter(([id, e]) => id.startsWith("media_player.") && e?.platform === PLAYER_PLATFORM)
    .map(([id]) => {
      const s = hass.states[id];
      return { id, name: String(s?.attributes.friendly_name ?? id), state: s?.state ?? "unavailable" };
    })
    .sort((a, b) => a.name.localeCompare(b.name));
}

export function findScope(scopes: SmartScope[], value: string | number | undefined): SmartScope | undefined {
  return scopes.find((s) => String(s.id) === String(value) || s.name === value);
}

export function buildPlayCall(entityId: string, book: Pick<Audiobook, "ma_media_id">) {
  return {
    type: "call_service",
    domain: "media_player",
    service: "play_media",
    target: { entity_id: entityId },
    service_data: { media_content_id: book.ma_media_id, media_content_type: "audiobook" },
  };
}

export function matchesQuery(text: Array<string | null | undefined>, query: string): boolean {
  const q = query.trim().toLowerCase();
  return !q || text.some((t) => (t ?? "").toLowerCase().includes(q));
}

export function errorMessage(err: unknown): string {
  if (err instanceof Error) return err.message;
  if (typeof err === "object" && err !== null && "message" in err) return String((err as { message: unknown }).message);
  return String(err);
}

export interface PageLimits {
  /** Used when the requested page size is not an integer from 1 to `max`. */
  fallback: number;
  max: number;
}

export const BOOK_PAGE_LIMITS: PageLimits = { fallback: 10, max: 50 };
export const SERIES_PAGE_LIMITS: PageLimits = { fallback: 12, max: 60 };

export interface Page<T> {
  items: T[];
  page: number;
  pageCount: number;
  /** 1-based position of the first item on the page, 0 when the list is empty. */
  start: number;
  /** 1-based position of the last item on the page, 0 when the list is empty. */
  end: number;
  total: number;
}

/** One page of a list. The page number is 1-based and is clamped to the pages that exist. A `pageSize` that is not an integer from 1 to `limits.max` becomes `limits.fallback`. */
export function paginate<T>(items: T[], page: number, pageSize?: unknown, limits: PageLimits = BOOK_PAGE_LIMITS): Page<T> {
  const size =
    typeof pageSize === "number" && Number.isInteger(pageSize) && pageSize >= 1 && pageSize <= limits.max ? pageSize : limits.fallback;
  const total = items.length;
  const pageCount = Math.max(1, Math.ceil(total / size));
  const current = Math.min(pageCount, Math.max(1, Number.isFinite(page) ? Math.trunc(page) : 1));
  const from = (current - 1) * size;
  const slice = items.slice(from, from + size);
  return { items: slice, page: current, pageCount, start: total ? from + 1 : 0, end: from + slice.length, total };
}
