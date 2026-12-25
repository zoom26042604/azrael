import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import original from "./originals/atelier-de-camille.json";

describe.each(["fr", "en"] as const)("atelier-de-camille in %s", (lang) => {
  const page = readFileSync(`src/content/projects/atelier-de-camille/${lang}.md`, "utf8");
  const { title, description, journey, technical, features, reality } = original[lang];

  it("keeps the internship text word for word", () => {
    expect(page).toContain(`title: ${JSON.stringify(title)}`);
    expect(page).toContain(`lead: ${JSON.stringify(description)}`);
    expect(page).toContain(`\n\n${journey}\n\n`);
    expect(page).toContain(`\n\n${reality}\n`);
    for (const line of [...technical, ...features]) expect(page).toContain(`\n- ${line}\n`);
  });
});
