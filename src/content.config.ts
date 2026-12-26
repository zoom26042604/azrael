import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { sceneNames } from "./lib/backdrops";
import { figureNames } from "./lib/figures";
import { themeNames } from "./lib/themes";

const month = z.string().regex(/^20\d\d-(0[1-9]|1[0-2])$/);

const text = { fr: z.string(), en: z.string() };
const tone = z.enum(["ember", "lamp", "celadon", "ivory"]);
const span = z.tuple([z.number(), z.number()]);
const scheme = z.strictObject({
  title: z.strictObject(text),
  nodes: z
    .array(
      z.strictObject({
        id: z.string(),
        figure: z.enum(figureNames),
        tone,
        x: z.number(),
        y: z.number(),
        ...text,
      }),
    )
    .min(2),
  links: z.array(
    z.strictObject({
      from: z.string(),
      to: z.string(),
      step: z.number().int().min(1),
      planned: z.boolean().default(false),
      bend: z.enum(["down", "right"]).optional(),
      fr: z.string().optional(),
      en: z.string().optional(),
    }),
  ),
  after: z.number().int().min(1).optional(),
  zones: z.array(z.strictObject({ x: span, y: span, ...text })).default([]),
});

const projects = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "*/project.yaml",
    generateId: ({ entry }) => entry.split("/")[0],
  }),
  schema: ({ image }) =>
    z.strictObject({
      bedrock: z.boolean().default(false),
      start: month,
      end: month.optional(),
      status: z.enum(["ongoing", "done", "stopped"]),
      featured: z.boolean().default(false),
      team: z.enum(["solo", "duo", "team"]),
      context: z.enum(["personal", "school", "work"]),
      themes: z.array(z.enum(themeNames)).min(1),
      figure: z.enum(figureNames),
      scene: z.enum(sceneNames),
      tone,
      company: z.string().optional(),
      stack: z.array(z.string()).min(1),
      code: z.array(z.url()).default([]),
      site: z.url().optional(),
      schemes: z.array(scheme).optional(),
      shots: z.array(z.strictObject({ src: image(), ...text })).optional(),
    }),
});

const stories = defineCollection({
  loader: glob({
    base: "./src/content/projects",
    pattern: "*/{fr,en}.md",
    generateId: ({ entry }) => entry.replace(".md", ""),
  }),
  schema: z.strictObject({
    title: z.string(),
    summary: z.string().max(130),
    lead: z.string().optional(),
    role: z.string(),
  }),
});

export const collections = { projects, stories };
