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
        location: { hash: "" },
        addEventListener: () => undefined,
        Date: Clock,
        Math,
      });
      expect(documentElement.dataset.light).toBe(isDay(moment) ? "day" : "night");
    }
  });

  it("brings the season and the light from the other site, and nothing else", () => {
    const code = readFileSync(new URL("../public/saison.js", import.meta.url), "utf8");
    const arrive = (hash: string) => {
      const documentElement = { dataset: {} as Record<string, string> };
      const kept = new Map<string, string>();
      runInNewContext(code, {
        document: { documentElement },
        localStorage: {
          getItem: (key: string) => kept.get(key) ?? null,
          setItem: (key: string, value: string) => kept.set(key, value),
        },
        location: { hash, pathname: "/", search: "" },
        history: { state: null, replaceState: () => undefined },
        addEventListener: () => undefined,
        Date,
        Math,
      });
      return { ...documentElement.dataset, kept: kept.size };
    };
    expect(arrive("#decor=spring-day")).toMatchObject({ season: "spring", light: "day", kept: 2 });
    expect(arrive("#decor=-night")).toMatchObject({ light: "night", kept: 1 });
    expect(arrive("#decor=lava-noon")).toMatchObject({ kept: 0 });
    expect(arrive("#contact")).toMatchObject({ kept: 0 });
  });

  it("lights the right side while the moon grows", () => {
    expect(moonPath(45, 100)).toBe("M0 -100A100 100 0 0 1 0 100A70.7 100 0 0 0 0 -100Z");
    expect(moonPath(135, 100)).toBe("M0 -100A100 100 0 0 1 0 100A70.7 100 0 0 1 0 -100Z");
    expect(moonPath(315, 100)).toBe("M0 -100A100 100 0 0 0 0 100A70.7 100 0 0 1 0 -100Z");
  });
});
