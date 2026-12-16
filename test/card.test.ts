import { beforeEach, describe, expect, it, vi } from "vitest";
import "../src/bookorbit-card";
import { BookOrbitCard } from "../src/bookorbit-card";
import { manyBooks, manySeries, mockHass } from "./fixtures";

async function settle(el: BookOrbitCard) {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    await el.updateComplete;
  }
}

async function mount(config: Record<string, unknown> = {}, hass = mockHass()) {
  const el = document.createElement("bookorbit-card") as BookOrbitCard;
  el.setConfig(config);
  el.hass = hass;
  document.body.append(el);
  await settle(el);
  return { el, hass };
}

const $ = (el: BookOrbitCard, sel: string) => el.shadowRoot!.querySelector<HTMLElement>(sel)!;
const $$ = (el: BookOrbitCard, sel: string) => [...el.shadowRoot!.querySelectorAll<HTMLElement>(sel)];

async function openSaga(el: BookOrbitCard) {
  $(el, ".tile").click();
  await settle(el);
}

beforeEach(() => {
  document.body.replaceChildren();
  localStorage.clear();
});

describe("bookorbit-card", () => {
  it("shows the series with book counts", async () => {
    const { el } = await mount();
    const tiles = $$(el, ".tile");
    expect(tiles.map((t) => t.querySelector(".title")!.textContent)).toEqual(["Saga", "Other"]);
    expect(tiles[0].querySelector(".sub")!.textContent).toBe("7 books");
    expect(tiles[1].querySelector(".sub")!.textContent).toBe("1 book");
    expect(tiles[0].querySelector("img")!.alt).toBe("Cover of Saga");
  });

  it("filters series with the search box", async () => {
    const { el } = await mount();
    const input = $(el, ".search") as HTMLInputElement;
    input.value = "oth";
    input.dispatchEvent(new Event("input"));
    await settle(el);
    expect($$(el, ".tile").map((t) => t.querySelector(".title")!.textContent)).toEqual(["Other"]);
  });

  it("shows books in numeric series order", async () => {
    const { el, hass } = await mount();
    await openSaga(el);
    expect(hass.callWS).toHaveBeenCalledWith({
      type: "call_service",
      domain: "bookorbit",
      service: "get_library",
      service_data: { series: "7" },
      return_response: true,
    });
    const titles = $$(el, ".book .title").map((t) => t.textContent!.replace(/\s+/g, " ").trim());
    expect(titles).toEqual([
      "1. Golf Other Series",
      "2. Charlie Two",
      "2.1. Echo Two One",
      "2.3. Delta Two Three",
      "3. Alpha Three",
      "10. Bravo Ten",
      "Foxtrot No Index",
    ]);
    expect($$(el, ".book")[2].textContent).toContain("10% done");
    expect($$(el, ".book")[0].textContent).toContain("10h 5m");
  });

  it("goes back to the series grid", async () => {
    const { el } = await mount();
    await openSaga(el);
    $(el, 'button[aria-label="Back to all series"]').click();
    await settle(el);
    expect($$(el, ".tile")).toHaveLength(2);
  });

  it("plays a tapped book on the chosen player", async () => {
    localStorage.setItem("bookorbit-card:player", "media_player.kitchen");
    const { el, hass } = await mount();
    await openSaga(el);
    $$(el, ".book")[1].click();
    await settle(el);
    expect(hass.callWS).toHaveBeenLastCalledWith({
      type: "call_service",
      domain: "media_player",
      service: "play_media",
      target: { entity_id: "media_player.kitchen" },
      service_data: { media_content_id: "bookorbit://audiobook/3", media_content_type: "audiobook" },
    });
    expect($(el, ".toast").textContent).toContain("Playing Charlie Two on Kitchen HomePod");
  });

  it("opens the picker when no player is chosen, then plays and remembers the choice", async () => {
    const { el, hass } = await mount();
    await openSaga(el);
    $$(el, ".book")[0].click();
    await settle(el);
    expect($$(el, ".player").map((p) => p.querySelector(".title")!.textContent)).toEqual(["Bedroom HomePod", "Kitchen HomePod"]);
    $$(el, ".player")[1].click();
    await settle(el);
    expect(localStorage.getItem("bookorbit-card:player")).toBe("media_player.kitchen");
    expect(hass.callWS).toHaveBeenLastCalledWith(
      expect.objectContaining({
        service: "play_media",
        target: { entity_id: "media_player.kitchen" },
        service_data: { media_content_id: "bookorbit://audiobook/7", media_content_type: "audiobook" },
      }),
    );
  });

  it("uses default_player when nothing is stored", async () => {
    const { el } = await mount({ default_player: "media_player.bedroom" });
    expect($(el, ".who").textContent).toContain("Bedroom HomePod");
  });

  it("shows the error when play fails", async () => {
    localStorage.setItem("bookorbit-card:player", "media_player.kitchen");
    const hass = mockHass();
    const original = hass.callWS.getMockImplementation()!;
    hass.callWS.mockImplementation(async (msg: Record<string, unknown>) => {
      if (msg.service === "play_media") throw { code: "service_error", message: "Player unavailable" };
      return original(msg);
    });
    const { el } = await mount({}, hass);
    await openSaga(el);
    $$(el, ".book")[0].click();
    await settle(el);
    const toast = $(el, ".toast");
    expect(toast.textContent).toContain("Player unavailable");
    expect(toast.getAttribute("role")).toBe("alert");
  });

  it("controls the chosen player from the now-playing bar", async () => {
    localStorage.setItem("bookorbit-card:player", "media_player.bedroom");
    const { el, hass } = await mount();
    expect($(el, ".now .title").textContent).toBe("Some Chapter");
    expect($(el, ".now img").getAttribute("src")).toBe("/api/media_player_proxy/x");
    const call = (service: string, data = {}) => ({
      type: "call_service",
      domain: "media_player",
      service,
      target: { entity_id: "media_player.bedroom" },
      service_data: data,
    });
    $(el, 'button[aria-label="Pause"]').click();
    $(el, 'button[aria-label="Previous"]').click();
    $(el, 'button[aria-label="Next"]').click();
    const vol = $(el, ".vol") as HTMLInputElement;
    expect(vol.value).toBe("50");
    vol.value = "30";
    vol.dispatchEvent(new Event("change"));
    expect(hass.callWS).toHaveBeenCalledWith(call("media_play_pause"));
    expect(hass.callWS).toHaveBeenCalledWith(call("media_previous_track"));
    expect(hass.callWS).toHaveBeenCalledWith(call("media_next_track"));
    expect(hass.callWS).toHaveBeenCalledWith(call("volume_set", { volume_level: 0.3 }));
  });

  it("shows an error when the library call fails", async () => {
    const hass = mockHass();
    hass.callWS.mockRejectedValue(new Error("BookOrbit is not set up."));
    const { el } = await mount({}, hass);
    expect($(el, ".err").textContent).toContain("BookOrbit is not set up.");
  });

  it("falls back to a placeholder when a cover fails", async () => {
    const { el } = await mount();
    $(el, ".tile img").dispatchEvent(new Event("error"));
    await settle(el);
    expect($(el, ".tile .ph")).toBeTruthy();
  });

  describe("pagination", () => {
    const library = () => [...manyBooks(25, 7), ...manyBooks(15, 9)];
    const titles = (el: BookOrbitCard) => $$(el, ".book .title").map((t) => t.textContent!.replace(/\s+/g, " ").trim());
    const label = (el: BookOrbitCard) => $(el, ".pages .title").textContent;
    const next = (el: BookOrbitCard) => $(el, 'button[aria-label="Next page"]') as HTMLButtonElement;
    const prev = (el: BookOrbitCard) => $(el, 'button[aria-label="Previous page"]') as HTMLButtonElement;

    it("shows 10 of 25 books on page 1 with the page label", async () => {
      const { el } = await mount({}, mockHass({}, library));
      await openSaga(el);
      expect($$(el, ".book")).toHaveLength(10);
      expect(titles(el)[0]).toBe("1. Book 01");
      expect(label(el)).toBe("Page 1 of 3");
      expect($(el, ".pages .sub").textContent).toBe("1 to 10 of 25");
      expect(prev(el).disabled).toBe(true);
      expect(next(el).disabled).toBe(false);
    });

    it("shows books 11 to 20 after Next and disables Next on the last page", async () => {
      const { el } = await mount({}, mockHass({}, library));
      await openSaga(el);
      next(el).click();
      await settle(el);
      expect(titles(el)).toHaveLength(10);
      expect(titles(el)[0]).toBe("11. Book 11");
      expect(titles(el)[9]).toBe("20. Book 20");
      expect(label(el)).toBe("Page 2 of 3");
      expect(prev(el).disabled).toBe(false);
      next(el).click();
      await settle(el);
      expect($$(el, ".book")).toHaveLength(5);
      expect(next(el).disabled).toBe(true);
      prev(el).click();
      await settle(el);
      expect(label(el)).toBe("Page 2 of 3");
    });

    it("hides the controls when all books fit on one page", async () => {
      const { el } = await mount();
      await openSaga(el);
      expect($$(el, ".book")).toHaveLength(7);
      expect($$(el, ".pager")).toHaveLength(0);
    });

    it("uses page_size from the config and ignores an invalid one", async () => {
      const small = await mount({ page_size: 5 }, mockHass({}, library));
      await openSaga(small.el);
      expect($$(small.el, ".book")).toHaveLength(5);
      expect(label(small.el)).toBe("Page 1 of 5");
      document.body.replaceChildren();
      const bad = await mount({ page_size: 99 }, mockHass({}, library));
      await openSaga(bad.el);
      expect(label(bad.el)).toBe("Page 1 of 3");
    });

    it("resets to page 1 when another series is opened", async () => {
      const { el } = await mount({}, mockHass({}, library));
      await openSaga(el);
      next(el).click();
      await settle(el);
      $(el, 'button[aria-label="Back to all series"]').click();
      await settle(el);
      $$(el, ".tile")[1].click();
      await settle(el);
      expect(label(el)).toBe("Page 1 of 2");
      expect(titles(el)[0]).toBe("1. Book 01");
    });

    it("keeps the page on a reload and moves to the last page when it no longer exists", async () => {
      let rows = library();
      const { el } = await mount({}, mockHass({}, () => rows));
      await openSaga(el);
      next(el).click();
      await settle(el);
      next(el).click();
      await settle(el);
      expect(label(el)).toBe("Page 3 of 3");
      el.remove();
      document.body.append(el);
      await settle(el);
      expect(label(el)).toBe("Page 3 of 3");
      rows = [...manyBooks(12, 7), ...manyBooks(15, 9)];
      el.remove();
      document.body.append(el);
      await settle(el);
      expect(label(el)).toBe("Page 2 of 2");
      expect($$(el, ".book")).toHaveLength(2);
    });

    it("plays a book from page 2 and keeps the chosen player and now-playing bar", async () => {
      localStorage.setItem("bookorbit-card:player", "media_player.bedroom");
      const { el, hass } = await mount({}, mockHass({}, library));
      await openSaga(el);
      next(el).click();
      await settle(el);
      $$(el, ".book")[0].click();
      await settle(el);
      expect(hass.callWS).toHaveBeenLastCalledWith({
        type: "call_service",
        domain: "media_player",
        service: "play_media",
        target: { entity_id: "media_player.bedroom" },
        service_data: { media_content_id: "bookorbit://audiobook/711", media_content_type: "audiobook" },
      });
      expect($(el, ".who").textContent).toContain("Bedroom HomePod");
      expect($(el, ".now .title").textContent).toBe("Some Chapter");
    });

    it("scrolls the top of the list into view when the page changes", async () => {
      const { el } = await mount({}, mockHass({}, library));
      await openSaga(el);
      const scroll = vi.fn();
      $(el, ".books").scrollIntoView = scroll;
      next(el).click();
      await settle(el);
      expect(scroll).toHaveBeenCalledTimes(1);
    });

    it("pages search results and goes back to page 1 when the search text changes", async () => {
      const { el } = await mount({}, mockHass({}, () => manyBooks(25, 7)));
      const search = async (text: string) => {
        const input = $(el, ".search") as HTMLInputElement;
        input.value = text;
        input.dispatchEvent(new Event("input"));
        await new Promise((r) => setTimeout(r, 350));
        await settle(el);
      };
      await search("book");
      expect(label(el)).toBe("Page 1 of 3");
      next(el).click();
      await settle(el);
      expect(label(el)).toBe("Page 2 of 3");
      await search("boo");
      expect(label(el)).toBe("Page 1 of 3");
      expect($(el, ".pages .sub").textContent).toBe("1 to 10 of 25");
    });
  });

  describe("series grid pagination", () => {
    const grid = (config: Record<string, unknown> = {}, list = manySeries(25)) =>
      mount(config, mockHass({}, () => manyBooks(5, 1), list));
    const names = (el: BookOrbitCard) => $$(el, ".tile .title").map((t) => t.textContent);
    const label = (el: BookOrbitCard) => $(el, ".pages .title").textContent;
    const click = async (el: BookOrbitCard, name: string) => {
      ($(el, `button[aria-label="${name}"]`) as HTMLButtonElement).click();
      await settle(el);
    };

    it("shows 12 of 25 series on page 1 with the page label", async () => {
      const { el } = await grid();
      expect($$(el, ".tile")).toHaveLength(12);
      expect(names(el)[0]).toBe("Series 01");
      expect(label(el)).toBe("Page 1 of 3");
      expect($(el, ".pages .sub").textContent).toBe("1 to 12 of 25");
      expect(($(el, 'button[aria-label="Previous page"]') as HTMLButtonElement).disabled).toBe(true);
    });

    it("shows series 13 to 24 after Next", async () => {
      const { el } = await grid();
      await click(el, "Next page");
      expect(names(el)[0]).toBe("Series 13");
      expect(names(el)[11]).toBe("Series 24");
      expect(label(el)).toBe("Page 2 of 3");
      expect($(el, ".pages .sub").textContent).toBe("13 to 24 of 25");
    });

    it("returns to the same grid page after opening a series and going back", async () => {
      const { el } = await grid();
      await click(el, "Next page");
      $$(el, ".tile")[0].click();
      await settle(el);
      await click(el, "Back to all series");
      expect(label(el)).toBe("Page 2 of 3");
      expect(names(el)[0]).toBe("Series 13");
    });

    it("goes back to page 1 when the search text changes", async () => {
      const { el } = await grid();
      await click(el, "Next page");
      const input = $(el, ".search") as HTMLInputElement;
      input.value = "series";
      input.dispatchEvent(new Event("input"));
      await settle(el);
      expect(label(el)).toBe("Page 1 of 3");
      expect(names(el)[0]).toBe("Series 01");
    });

    it("uses series_page_size and ignores an invalid one", async () => {
      const small = await grid({ series_page_size: 5 });
      expect($$(small.el, ".tile")).toHaveLength(5);
      expect(label(small.el)).toBe("Page 1 of 5");
      const big = await grid({ series_page_size: 60 }, manySeries(130));
      expect(label(big.el)).toBe("Page 1 of 3");
      for (const bad of [0, 61, 2.5, "5"]) {
        const { el } = await grid({ series_page_size: bad });
        expect(label(el), String(bad)).toBe("Page 1 of 3");
      }
    });

    it("leaves the book page_size alone", async () => {
      const { el } = await grid({ page_size: 5 });
      expect($$(el, ".tile")).toHaveLength(12);
    });

    it("hides the controls when the series fit on one page", async () => {
      const { el } = await grid({}, manySeries(5));
      expect($$(el, ".tile")).toHaveLength(5);
      expect($$(el, ".pager")).toHaveLength(0);
    });

    it("keeps the page on a reload, clamps it when it is gone, and keeps the player bar", async () => {
      localStorage.setItem("bookorbit-card:player", "media_player.bedroom");
      const list = manySeries(25);
      const { el } = await grid({}, list);
      await click(el, "Next page");
      await click(el, "Next page");
      expect(label(el)).toBe("Page 3 of 3");
      el.remove();
      document.body.append(el);
      await settle(el);
      expect(label(el)).toBe("Page 3 of 3");
      list.length = 14;
      el.remove();
      document.body.append(el);
      await settle(el);
      expect(label(el)).toBe("Page 2 of 2");
      expect($(el, ".who").textContent).toContain("Bedroom HomePod");
      expect($(el, ".now .title").textContent).toBe("Some Chapter");
    });

    it("scrolls the card into view when the page changes", async () => {
      const { el } = await grid();
      const scroll = vi.fn();
      el.scrollIntoView = scroll;
      await click(el, "Next page");
      expect(scroll).toHaveBeenCalledTimes(1);
    });
  });

  describe("smart scope", () => {
    const calls = (hass: ReturnType<typeof mockHass>, service: string) =>
      hass.callWS.mock.calls.map((c) => c[0] as { service: string; service_data: Record<string, unknown> }).filter((m) => m.service === service);

    it("sends no smart_scope when the option is not set", async () => {
      const { el, hass } = await mount();
      await openSaga(el);
      expect(calls(hass, "get_series")[0].service_data).toEqual({});
      expect(calls(hass, "get_library")[0].service_data).toEqual({ series: "7" });
      expect(calls(hass, "get_smart_scopes")).toHaveLength(0);
      expect($(el, ".scope")).toBeNull();
    });

    it("sends the scope with the series grid, the series view and the search", async () => {
      const { el, hass } = await mount({ smart_scope: 3 });
      expect(calls(hass, "get_series")[0].service_data).toEqual({ smart_scope: 3 });
      const input = $(el, ".search") as HTMLInputElement;
      input.value = "alp";
      input.dispatchEvent(new Event("input"));
      await new Promise((r) => setTimeout(r, 350));
      await settle(el);
      expect(calls(hass, "get_library")[0].service_data).toEqual({ search: "alp", smart_scope: 3 });
      input.value = "";
      input.dispatchEvent(new Event("input"));
      await settle(el);
      await openSaga(el);
      expect(calls(hass, "get_library")[1].service_data).toEqual({ series: "7", smart_scope: 3 });
      $(el, 'button[aria-label="Back to all series"]').click();
      await settle(el);
      expect(calls(hass, "get_series")[1].service_data).toEqual({ smart_scope: 3 });
    });

    it("sends a scope name as it is", async () => {
      const { hass } = await mount({ smart_scope: "Favorites" });
      expect(calls(hass, "get_series")[0].service_data).toEqual({ smart_scope: "Favorites" });
    });

    it("shows the scope name in a chip", async () => {
      const { el } = await mount({ smart_scope: "3" });
      expect($(el, ".scope").textContent).toBe("Scope: Favorites");
    });

    it("shows the configured value when the scope list does not load", async () => {
      const hass = mockHass();
      const ok = hass.callWS.getMockImplementation()!;
      hass.callWS.mockImplementation(async (msg) => {
        if (msg.service === "get_smart_scopes") throw new Error("unknown service");
        return ok(msg);
      });
      const { el } = await mount({ smart_scope: 3 }, hass);
      expect($(el, ".scope").textContent).toBe("Scope: 3");
      expect($$(el, ".tile")).toHaveLength(2);
    });

    it("loads the series again when the scope changes", async () => {
      const { el, hass } = await mount({ smart_scope: 3 });
      await openSaga(el);
      el.setConfig({ smart_scope: 5 });
      await settle(el);
      expect($(el, ".tile")).not.toBeNull();
      expect(calls(hass, "get_series").slice(-1)[0].service_data).toEqual({ smart_scope: 5 });
      expect($(el, ".scope").textContent).toBe("Scope: Unfinished");
    });

    it("keeps the stored player and falls back to default_player", async () => {
      localStorage.setItem("bookorbit-card:player", "media_player.bedroom");
      const config = { smart_scope: 3, default_player: "media_player.kitchen" };
      const stored = await mount(config);
      expect($(stored.el, ".who").textContent).toContain("Bedroom HomePod");
      localStorage.clear();
      const fallback = await mount(config);
      expect($(fallback.el, ".who").textContent).toContain("Kitchen HomePod");
    });
  });

  it("returns the editor element", () => {
    expect(BookOrbitCard.getConfigElement().localName).toBe("bookorbit-card-editor");
  });
});
