import { beforeEach, describe, expect, it } from "vitest";
import "../src/bookorbit-card";
import type { BookOrbitCard } from "../src/bookorbit-card";
import { mockHass } from "./fixtures";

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
});
