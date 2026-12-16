import { vi } from "vitest";
import type { Audiobook, HassLike } from "../src/logic";

const book = (id: number, title: string, index: string | null, extra: Partial<Audiobook> = {}): Audiobook => ({
  book_id: id,
  title,
  authors: ["A. Author"],
  narrators: ["N. Narrator"],
  series: [{ id: 7, name: "Saga", index }],
  duration_seconds: 3600 * 10 + 60 * 5,
  progress: null,
  ma_media_id: `bookorbit://audiobook/${id}`,
  cover_url: `/api/bookorbit/cover/${id}?authSig=x`,
  ...extra,
});

// Rows come back sorted by title, not by index. The index is a string.
export const SAGA_BOOKS: Audiobook[] = [
  book(1, "Alpha Three", "3"),
  book(2, "Bravo Ten", "10"),
  book(3, "Charlie Two", "2"),
  book(4, "Delta Two Three", "2.3"),
  book(5, "Echo Two One", "2.1", { progress: { position_seconds: 3600, percent: 10 } }),
  book(6, "Foxtrot No Index", null),
  book(7, "Golf Other Series", "1", { series: [{ id: 9, name: "Other", index: "5" }, { id: 7, name: "Saga", index: "1" }] }),
];

export const SERIES = [
  { id: 7, name: "Saga", book_count: 7, cover_url: "/api/bookorbit/cover/1?authSig=x" },
  { id: 9, name: "Other", book_count: 1, cover_url: null },
];

export const SCOPES = [
  { id: 3, name: "Favorites" },
  { id: 5, name: "Unfinished" },
];

/** `count` books titled "Book 01", "Book 02" and so on, all in series `seriesId`. */
export function manyBooks(count: number, seriesId = 7): Audiobook[] {
  return Array.from({ length: count }, (_, i) =>
    book(100 * seriesId + i + 1, `Book ${String(i + 1).padStart(2, "0")}`, String(i + 1), { series: [{ id: seriesId, name: `Series ${seriesId}`, index: String(i + 1) }] }),
  );
}

/** `count` series named "Series 01", "Series 02" and so on. */
export const manySeries = (count: number) =>
  Array.from({ length: count }, (_, i) => ({ id: i + 1, name: `Series ${String(i + 1).padStart(2, "0")}`, book_count: 3, cover_url: null }));

export function mockHass(overrides: Partial<HassLike> = {}, library: () => Audiobook[] = () => SAGA_BOOKS, series: typeof SERIES = SERIES) {
  const callWS = vi.fn(async (msg: Record<string, unknown>) => {
    if (msg.domain === "bookorbit" && msg.service === "get_series") return { response: { series } };
    if (msg.domain === "bookorbit" && msg.service === "get_smart_scopes") return { response: { smart_scopes: SCOPES } };
    if (msg.domain === "bookorbit" && msg.service === "get_library") {
      const data = msg.service_data as { series?: string; search?: string };
      const rows = library().filter((b) =>
        data.series ? b.series.some((s) => String(s.id) === data.series) : b.title!.toLowerCase().includes(data.search ?? ""),
      );
      return { response: { audiobooks: rows } };
    }
    return {};
  });
  const hass = {
    callWS,
    states: {
      "media_player.kitchen": { state: "idle", attributes: { friendly_name: "Kitchen HomePod", volume_level: 0.4 } },
      "media_player.bedroom": {
        state: "playing",
        attributes: { friendly_name: "Bedroom HomePod", media_title: "Some Chapter", entity_picture: "/api/media_player_proxy/x", volume_level: 0.5 },
      },
      "media_player.tv": { state: "off", attributes: { friendly_name: "TV" } },
    },
    entities: {
      "media_player.kitchen": { platform: "music_assistant" },
      "media_player.bedroom": { platform: "music_assistant" },
      "media_player.tv": { platform: "cast" },
      "sensor.music_assistant_thing": { platform: "music_assistant" },
    },
    ...overrides,
  } as unknown as HassLike & { callWS: typeof callWS };
  return hass;
}
