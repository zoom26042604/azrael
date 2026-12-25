import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { Lang } from "./i18n";

export type LayerId = CollectionEntry<"projects">["data"]["layer"];
export const layerOrder: LayerId[] = ["b3", "b2", "b1", "base"];

export interface Project {
  slug: string;
  data: CollectionEntry<"projects">["data"];
  story: CollectionEntry<"stories">;
}

export async function loadProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection("projects");
  const projects = await Promise.all(entries.map(async ({ id, data }) => {
    const story = await getEntry("stories", `${id}/${lang}`);
    if (!story) throw new Error(`Missing ${lang}.md for ${id}`);
    return { slug: id, data, story };
  }));
  return projects.sort((a, b) =>
    layerOrder.indexOf(a.data.layer) - layerOrder.indexOf(b.data.layer) ||
    b.data.start.localeCompare(a.data.start) ||
    a.slug.localeCompare(b.slug));
}

export const inLayer = (projects: Project[], layer: LayerId) => projects.filter(({ data }) => data.layer === layer);

export interface Placed { project: Project; side?: "left" | "right" }

export function arrange(projects: Project[]): Placed[] {
  const large = projects.filter(({ data }) => data.featured);
  const small = projects.filter(({ data }) => !data.featured);
  const placed: Placed[] = [];
  let side: "left" | "right" = "left";
  while (large.length > 0) {
    if (small.length >= 4) {
      placed.push({ project: large.shift()!, side }, ...small.splice(0, 4).map((project) => ({ project })));
      side = side === "left" ? "right" : "left";
    } else {
      placed.push(...large.splice(0, 2).map((project, i) => ({ project, side: i ? "right" as const : "left" as const })));
    }
  }
  return [...placed, ...small.map((project) => ({ project }))];
}
