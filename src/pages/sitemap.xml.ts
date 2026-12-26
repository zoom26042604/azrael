import type { APIRoute } from "astro";
import { projectPath, routes, type Lang } from "../lib/i18n";
import { loadProjects } from "../lib/projects";

const languages: Lang[] = ["fr", "en"];

export const GET: APIRoute = async ({ site }) => {
  const projects = await loadProjects("fr");
  const pages = languages.flatMap((lang) => [
    routes.home[lang],
    routes.list[lang],
    routes.legal[lang],
    ...projects.map(({ slug }) => projectPath(lang, slug)),
  ]);
  const urls = pages.map((page) => `<url><loc>${new URL(page, site).href}</loc></url>`).join("");
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${urls}</urlset>`,
    { headers: { "Content-Type": "application/xml" } },
  );
};
