import { describe, expect, it } from "vitest";
import { SERIES_PAGE_LIMITS, buildPlayCall, filterPlayers, formatDuration, indexValue, paginate, progressPercent, sortBySeriesIndex } from "../src/logic";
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

describe("paginate", () => {
  const nums = (n: number) => Array.from({ length: n }, (_, i) => i + 1);

  it("handles an empty list", () => {
    expect(paginate([], 1, 10)).toEqual({ items: [], page: 1, pageCount: 1, start: 0, end: 0, total: 0 });
  });

  it("splits an exact multiple", () => {
    const p = paginate(nums(20), 2, 10);
    expect(p).toEqual({ items: nums(20).slice(10), page: 2, pageCount: 2, start: 11, end: 20, total: 20 });
  });

  it("returns a partial last page", () => {
    const p = paginate(nums(37), 4, 10);
    expect(p).toEqual({ items: [31, 32, 33, 34, 35, 36, 37], page: 4, pageCount: 4, start: 31, end: 37, total: 37 });
  });

  it("clamps a page that is too high", () => {
    expect(paginate(nums(25), 99, 10)).toMatchObject({ page: 3, start: 21, end: 25 });
  });

  it("clamps a page that is too low or not a number", () => {
    expect(paginate(nums(25), 0, 10)).toMatchObject({ page: 1, start: 1, end: 10 });
    expect(paginate(nums(25), -4, 10)).toMatchObject({ page: 1 });
    expect(paginate(nums(25), NaN, 10)).toMatchObject({ page: 1 });
  });

  it("falls back to 10 for an invalid page size", () => {
    for (const bad of [undefined, 0, -1, 51, 2.5, NaN, "5", null]) {
      expect(paginate(nums(25), 1, bad), String(bad)).toMatchObject({ pageCount: 3, end: 10 });
    }
  });

  it("accepts the limits 1 and 50", () => {
    expect(paginate(nums(25), 1, 1).pageCount).toBe(25);
    expect(paginate(nums(120), 1, 50).pageCount).toBe(3);
  });

  it("uses the limits it is given", () => {
    expect(paginate(nums(130), 1, 60, SERIES_PAGE_LIMITS).pageCount).toBe(3);
    expect(paginate(nums(130), 1, undefined, SERIES_PAGE_LIMITS)).toMatchObject({ pageCount: 11, end: 12 });
    for (const bad of [0, 61, 2.5, NaN, "5", null]) {
      expect(paginate(nums(25), 1, bad, SERIES_PAGE_LIMITS), String(bad)).toMatchObject({ pageCount: 3, end: 12 });
    }
  });

  it("keeps the book limit of 50 when no limits are given", () => {
    expect(paginate(nums(130), 1, 60)).toMatchObject({ pageCount: 13, end: 10 });
  });

  it("does not change the input", () => {
    const items = nums(5);
    paginate(items, 1, 2);
    expect(items).toEqual([1, 2, 3, 4, 5]);
  });
});
