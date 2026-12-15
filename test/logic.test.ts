import { describe, expect, it } from "vitest";
import { buildPlayCall, filterPlayers, formatDuration, indexValue, progressPercent, sortBySeriesIndex } from "../src/logic";
import { SAGA_BOOKS, mockHass } from "./fixtures";

describe("sortBySeriesIndex", () => {
  it("sorts numerically, with a missing index last", () => {
    const titles = sortBySeriesIndex(SAGA_BOOKS, 7).map((b) => b.title);
    expect(titles).toEqual([
      "Golf Other Series",
      "Charlie Two",
      "Echo Two One",
      "Delta Two Three",
      "Alpha Three",
      "Bravo Ten",
      "Foxtrot No Index",
    ]);
  });

  it("fails if the index is compared as a string", () => {
    const sorted = sortBySeriesIndex(SAGA_BOOKS, 7).map((b) => b.series.find((s) => s.id === 7)!.index);
    // A string sort puts "10" before "2". A numeric sort puts it after "3".
    expect(sorted.indexOf("10")).toBeGreaterThan(sorted.indexOf("3"));
    expect(sorted.indexOf("2.3")).toBeLessThan(sorted.indexOf("10"));
  });

  it("uses the index of the series being viewed", () => {
    const first = sortBySeriesIndex(SAGA_BOOKS, 9)[0];
    expect(first.title).toBe("Golf Other Series");
  });

  it("does not change the input array", () => {
    const copy = [...SAGA_BOOKS];
    sortBySeriesIndex(SAGA_BOOKS, 7);
    expect(SAGA_BOOKS).toEqual(copy);
  });

  it("parses index values", () => {
    expect(indexValue("2.1")).toBe(2.1);
    expect(indexValue(3)).toBe(3);
    expect(indexValue(null)).toBe(Infinity);
    expect(indexValue("n/a")).toBe(Infinity);
  });
});

describe("formatDuration", () => {
  it("formats hours and minutes", () => {
    expect(formatDuration(36300)).toBe("10h 5m");
    expect(formatDuration(3600)).toBe("1h");
    expect(formatDuration(2700)).toBe("45m");
    expect(formatDuration(null)).toBe("");
    expect(formatDuration(-1)).toBe("");
  });
});

describe("progressPercent", () => {
  it("handles null, an object and a number", () => {
    expect(progressPercent({ progress: null, duration_seconds: 100 })).toBeNull();
    expect(progressPercent({ progress: { position_seconds: 25, percent: 99 }, duration_seconds: 100 })).toBe(25);
    expect(progressPercent({ progress: { position_seconds: null, percent: 42.4 }, duration_seconds: null })).toBe(42);
    expect(progressPercent({ progress: 150, duration_seconds: null })).toBe(100);
    expect(progressPercent({ progress: { position_seconds: null, percent: null }, duration_seconds: null })).toBeNull();
  });
});

describe("filterPlayers", () => {
  it("keeps only music_assistant media players, with friendly names and state", () => {
    expect(filterPlayers(mockHass())).toEqual([
      { id: "media_player.bedroom", name: "Bedroom HomePod", state: "playing" },
      { id: "media_player.kitchen", name: "Kitchen HomePod", state: "idle" },
    ]);
  });
});

describe("buildPlayCall", () => {
  it("builds the media_player.play_media call", () => {
    expect(buildPlayCall("media_player.kitchen", { ma_media_id: "bookorbit://audiobook/127" })).toEqual({
      type: "call_service",
      domain: "media_player",
      service: "play_media",
      target: { entity_id: "media_player.kitchen" },
      service_data: { media_content_id: "bookorbit://audiobook/127", media_content_type: "audiobook" },
    });
  });
});
