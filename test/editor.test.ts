import { beforeEach, describe, expect, it } from "vitest";
import "../src/bookorbit-card";
import type { BookOrbitCardEditor } from "../src/editor";
import { mockHass } from "./fixtures";

async function settle(el: BookOrbitCardEditor) {
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    await el.updateComplete;
  }
}

async function mount(config: Record<string, unknown> = {}, hass = mockHass()) {
  const el = document.createElement("bookorbit-card-editor");
  el.setConfig(config);
  el.hass = hass;
  document.body.append(el);
  await settle(el);
  const events: Array<Record<string, unknown>> = [];
  el.addEventListener("config-changed", (e) => events.push((e as CustomEvent).detail.config));
  return { el, hass, events };
}

const $ = (el: BookOrbitCardEditor, sel: string) => el.shadowRoot!.querySelector<HTMLSelectElement & HTMLInputElement>(sel)!;
const labels = (select: HTMLSelectElement) => [...select.options].map((o) => o.textContent);
function change(field: HTMLSelectElement | HTMLInputElement, value: string, type = "change") {
  field.value = value;
  field.dispatchEvent(new Event(type));
}

beforeEach(() => document.body.replaceChildren());

describe("bookorbit-card-editor", () => {
  it("lists only Music Assistant players and the scopes from the service", async () => {
    const { el, hass } = await mount();
    const [player, scope] = el.shadowRoot!.querySelectorAll("select");
    expect(labels(player)).toEqual(["No default player", "Bedroom HomePod", "Kitchen HomePod"]);
    expect(labels(scope)).toEqual(["All books", "Favorites", "Unfinished"]);
    expect(hass.callWS).toHaveBeenCalledWith({
      type: "call_service",
      domain: "bookorbit",
      service: "get_smart_scopes",
      service_data: {},
      return_response: true,
    });
  });

  it("selects the values in the config, by scope id or by scope name", async () => {
    const byId = await mount({ default_player: "media_player.kitchen", smart_scope: 5 });
    const [player, scope] = byId.el.shadowRoot!.querySelectorAll("select");
    expect(player.value).toBe("media_player.kitchen");
    expect(scope.value).toBe("5");
    document.body.replaceChildren();
    const byName = await mount({ smart_scope: "Favorites" });
    expect(byName.el.shadowRoot!.querySelectorAll("select")[1].value).toBe("3");
  });

  it("keeps a configured value that is not in the list", async () => {
    const { el } = await mount({ default_player: "media_player.gone", smart_scope: "Old" });
    const [player, scope] = el.shadowRoot!.querySelectorAll("select");
    expect(player.value).toBe("media_player.gone");
    expect(scope.value).toBe("Old");
  });

  it("fires config-changed when the player changes, and removes the key for no player", async () => {
    const { el, events } = await mount({ type: "custom:bookorbit-card" });
    const player = el.shadowRoot!.querySelector("select")!;
    change(player, "media_player.bedroom");
    expect(events[events.length - 1]).toEqual({ type: "custom:bookorbit-card", default_player: "media_player.bedroom" });
    change(player, "");
    expect(events[events.length - 1]).toEqual({ type: "custom:bookorbit-card" });
  });

  it("fires config-changed with the scope id, and removes the key for all books", async () => {
    const { el, events } = await mount();
    const scope = el.shadowRoot!.querySelectorAll("select")[1];
    change(scope, "5");
    expect(events[events.length - 1]).toEqual({ smart_scope: 5 });
    change(scope, "");
    expect(events[events.length - 1]).toEqual({});
  });

  it("lets config-changed bubble out of the shadow root", async () => {
    const { el } = await mount();
    let seen = false;
    document.addEventListener("config-changed", () => (seen = true), { once: true });
    change(el.shadowRoot!.querySelector("select")!, "media_player.kitchen");
    expect(seen).toBe(true);
  });

  it("uses a text field when the scope list does not load", async () => {
    const hass = mockHass();
    const ok = hass.callWS.getMockImplementation()!;
    hass.callWS.mockImplementation(async (msg) => {
      if (msg.service === "get_smart_scopes") throw new Error("unknown service");
      return ok(msg);
    });
    const { el, events } = await mount({ smart_scope: "Favorites" }, hass);
    expect(el.shadowRoot!.querySelectorAll("select")).toHaveLength(1);
    const text = $(el, 'input[type="text"]');
    expect(text.value).toBe("Favorites");
    change(text, " Unfinished ", "input");
    expect(events[events.length - 1]).toEqual({ smart_scope: "Unfinished" });
    change(text, "", "input");
    expect(events[events.length - 1]).toEqual({});
  });

  it("uses a text field when the service answer has no list", async () => {
    const hass = mockHass();
    hass.callWS.mockImplementation((async () => ({ response: {} })) as never);
    const { el } = await mount({}, hass);
    expect($(el, 'input[type="text"]')).not.toBeNull();
  });

  it("stores the page sizes as integers and drops invalid values", async () => {
    const { el, events } = await mount({ page_size: 20 });
    const [books, series] = el.shadowRoot!.querySelectorAll<HTMLInputElement>('input[type="number"]');
    expect(books.value).toBe("20");
    expect(series.value).toBe("");
    change(books, "25", "input");
    expect(events[events.length - 1]).toEqual({ page_size: 25 });
    change(series, "30", "input");
    expect(events[events.length - 1]).toEqual({ page_size: 25, series_page_size: 30 });
    change(series, "61", "input");
    expect(events[events.length - 1]).toEqual({ page_size: 25 });
    change(books, "2.5", "input");
    expect(events[events.length - 1]).toEqual({});
  });
});
