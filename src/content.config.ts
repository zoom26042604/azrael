import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { figureNames } from "./lib/figures";

const month = z.string().regex(/^20\d\d-(0[1-9]|1[0-2])$/);

const projects = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*/project.yaml", generateId: ({ entry }) => entry.split("/")[0] }),
  schema: z.strictObject({
    bedrock: z.boolean().default(false),
    start: month,
    end: month.optional(),
    status: z.enum(["ongoing", "done", "stopped"]),
    featured: z.boolean().default(false),
    team: z.enum(["solo", "duo", "team"]),
    figure: z.enum(figureNames),
    tone: z.enum(["ember", "lamp", "celadon", "ivory"]),
    cat: z.enum(["sit", "turned", "peek"]).optional(),
    company: z.string().optional(),
    stack: z.array(z.string()).min(1),
    code: z.array(z.url()).default([]),
    site: z.url().optional(),
    path: z.array(z.strictObject({ figure: z.enum(figureNames), fr: z.string(), en: z.string() })).optional(),
  }),
});

const stories = defineCollection({
  loader: glob({ base: "./src/content/projects", pattern: "*/{fr,en}.md", generateId: ({ entry }) => entry.replace(".md", "") }),
  schema: z.strictObject({ title: z.string(), summary: z.string().max(130), lead: z.string().optional(), role: z.string() }),
});

export const collections = { projects, stories };
