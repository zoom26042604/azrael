import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import type { Lang } from "./i18n";

export interface Project {
  slug: string;
  data: CollectionEntry<"projects">["data"];
  story: CollectionEntry<"stories">;
}

export interface Year {
  year: string;
  soil: string;
  projects: Project[];
}

const soils = 4;
const yearOf = ({ data }: Project) => data.start.slice(0, 4);

export async function loadProjects(lang: Lang): Promise<Project[]> {
  const entries = await getCollection("projects");
  const projects = await Promise.all(
    entries.map(async ({ id, data }) => {
      const story = await getEntry("stories", `${id}/${lang}`);
      if (!story) throw new Error(`Missing ${lang}.md for ${id}`);
      return { slug: id, data, story };
    }),
  );
  return projects.sort(
    (a, b) =>
      Number(a.data.bedrock) - Number(b.data.bedrock) ||
      b.data.start.localeCompare(a.data.start) ||
      a.slug.localeCompare(b.slug),
  );
}

export function byYear(projects: Project[]): Year[] {
  const years = new Map<string, Project[]>();
  for (const project of projects) {
    if (project.data.bedrock) continue;
    years.set(yearOf(project), [...(years.get(yearOf(project)) ?? []), project]);
  }
  return [...years].map(([year, members], i) => ({ year, soil: `soil-${i % soils}`, projects: members }));
}

export function placeOf(projects: Project[], project: Project) {
  if (project.data.bedrock) return { soil: "base", floor: "socle" };
  const year = byYear(projects).find((candidate) => candidate.year === yearOf(project))!;
  return { soil: year.soil, floor: `annee-${year.year}` };
}
