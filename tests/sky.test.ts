import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { describe, expect, it } from "vitest";
import { isDay, moon, moonPath } from "../src/lib/sky";

describe("sky", () => {
  it.each([
    ["2026-08-12T17:46Z", 0],
    ["2026-08-28T04:13Z", 180],
    ["2024-04-08T18:18Z", 0],
    ["2025-03-14T06:59Z", 180],
  ])("knows the eclipse of %s", (date, angle) => {
    const gap = Math.abs(((moon(new Date(date)).angle - angle + 540) % 360) - 180);
    expect(gap).toBeLessThan(2.5);
  });

  it("knows when the sun is up in Toulouse", () => {
    expect(isDay(new Date("2026-06-21T04:05Z"))).toBe(false);
    expect(isDay(new Date("2026-06-21T04:25Z"))).toBe(true);
    expect(isDay(new Date("2026-12-25T16:10Z"))).toBe(true);
    expect(isDay(new Date("2026-12-25T16:40Z"))).toBe(false);
  });

  it("gives the same answer before the page is drawn", () => {
    const code = readFileSync(new URL("../public/saison.js", import.meta.url), "utf8");
    for (let hour = 0; hour < 24 * 40; hour += 7) {
      const moment = new Date(Date.UTC(2026, 0, 1) + hour * 9 * 3600000);
      const documentElement = { dataset: {} as Record<string, string> };
      class Clock extends Date {
        constructor() {
          super(moment);
        }
      }
      runInNewContext(code, {
        document: { documentElement },
        localStorage: { getItem: () => null },
        Date: Clock,
        Math,
      });
      expect(documentElement.dataset.light).toBe(isDay(moment) ? "day" : "night");
    }
  });

  it("lights the right side while the moon grows", () => {
    expect(moonPath(45, 100)).toBe("M0 -100A100 100 0 0 1 0 100A70.7 100 0 0 0 0 -100Z");
    expect(moonPath(135, 100)).toBe("M0 -100A100 100 0 0 1 0 100A70.7 100 0 0 1 0 -100Z");
    expect(moonPath(315, 100)).toBe("M0 -100A100 100 0 0 0 0 100A70.7 100 0 0 1 0 -100Z");
  });
});
