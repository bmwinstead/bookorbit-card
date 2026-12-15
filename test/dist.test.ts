import { expect, it } from "vitest";
import { mockHass } from "./fixtures";

// Runs the built file that HACS serves, not the TypeScript source. Run `npm run build` first.
it("the built bundle registers the card and renders the series", async () => {
  const bundle = "../dist/bookorbit-card.js";
  await import(/* @vite-ignore */ bundle);
  expect(customElements.get("bookorbit-card")).toBeDefined();
  expect(window.customCards?.some((c) => c.type === "bookorbit-card")).toBe(true);

  const el = document.createElement("bookorbit-card") as HTMLElement & { setConfig(c: object): void; hass: unknown; updateComplete: Promise<boolean> };
  el.setConfig({ type: "custom:bookorbit-card" });
  el.hass = mockHass();
  document.body.append(el);
  for (let i = 0; i < 4; i++) {
    await Promise.resolve();
    await el.updateComplete;
  }
  expect([...el.shadowRoot!.querySelectorAll(".tile .title")].map((t) => t.textContent)).toEqual(["Saga", "Other"]);
});
