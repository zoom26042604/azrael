import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { dictionary } from "../src/lib/i18n";
import { cave, ridge } from "../src/lib/rough";
import { relicNames } from "../src/lib/relics";
import { layout } from "../src/lib/scheme";

const root = join(import.meta.dirname, "../src/content/projects");
const projects = readdirSync(root);

describe("projects", () => {
  it.each(projects)("%s has its facts and both languages", (slug) => {
    for (const file of ["project.yaml", "fr.md", "en.md"])
      expect(existsSync(join(root, slug, file))).toBe(true);
  });

  it.each(projects)("%s shows no address, port or secret", (slug) => {
    const text = ["project.yaml", "fr.md", "en.md"]
      .map((file) => readFileSync(join(root, slug, file), "utf8"))
      .join("\n");
    expect(text).not.toMatch(/\b\d{1,3}(\.\d{1,3}){3}\b/);
    expect(text).not.toMatch(/(password|mot de passe|token)\s*[:=]/i);
  });

  it.each(["homelab", "brain", "portfolio", "asteria", "cv"])("%s keeps the live setup vague", (slug) => {
    const text = ["project.yaml", "fr.md", "en.md"]
      .map((file) => readFileSync(join(root, slug, file), "utf8"))
      .join("\n");
    expect(text).not.toMatch(
      /tailscale|wireguard|traefik|\bredis\b|uptime kuma|réseau privé|private network|hostNetwork|\bv?\d+\.\d+\.\d+\b|\bssh\b/i,
    );
  });

  it("keeps one single cat on a page", () => {
    expect(
      projects.filter((slug) => /^cat:/m.test(readFileSync(join(root, slug, "project.yaml"), "utf8"))),
    ).toHaveLength(0);
    const parts = ["HomePage", "ProjectPage", "Room", "Bottom", "Surface", "Me"]
      .map((name) => readFileSync(join(root, `../../components/${name}.astro`), "utf8"))
      .join("\n");
    expect(parts).not.toMatch(/<Cat|<Azrael/);
    expect(parts.match(/<Roamer/g)).toHaveLength(2);
  });
});

describe("drawings", () => {
  it("draws the same room for the same name", () => {
    expect(cave("homelab", 400, 300, 13)).toBe(cave("homelab", 400, 300, 13));
    expect(cave("homelab", 400, 300, 13)).not.toBe(cave("exulux", 400, 300, 13));
  });

  it("closes every ridge on both sides", () => {
    expect(ridge("b2", 2400, 90, 74)).toMatch(/^M0\.0 90\.0L.*L2400\.0 90\.0Z$/);
  });
});

describe("diagrams", () => {
  const nodes = [
    { id: "a", figure: "rack", tone: "lamp", x: 0, y: 0, fr: "Un|deux", en: "One" },
    { id: "b", figure: "rack", tone: "lamp", x: 1, y: 1, fr: "Trois", en: "Three" },
  ] as const;
  const link = { from: "a", to: "b", step: 1, planned: false };

  it("turns the drawing for narrow screens", () => {
    const wide = layout({ nodes: [nodes[0], { ...nodes[1], y: 0 }], links: [link], zones: [] }, "fr", false);
    const tall = layout({ nodes: [nodes[0], { ...nodes[1], y: 0 }], links: [link], zones: [] }, "fr", true);
    expect(wide.width).toBeGreaterThan(wide.height);
    expect(tall.height).toBeGreaterThan(tall.width);
    expect(wide.nodes[0].lines).toEqual(["Un", "deux"]);
  });

  it("refuses an arrow to nowhere", () => {
    expect(() =>
      layout({ nodes: [...nodes], links: [{ ...link, to: "z" }], zones: [] }, "fr", false),
    ).toThrow("z");
  });
});

describe("nods", () => {
  it.each(relicNames)("%s has its words in both languages", (name) => {
    for (const lang of ["fr", "en"] as const)
      expect(dictionary[lang].winks[name].text.length).toBeGreaterThan(20);
  });
});
