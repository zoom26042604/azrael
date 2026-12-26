import { defineConfig, fontProviders } from "astro/config";

const post = { "/api/carte": "http://127.0.0.1:3001" };

export default defineConfig({
  site: "https://nathan-ferre.fr",
  trailingSlash: "always",
  build: { inlineStylesheets: "never" },
  markdown: { syntaxHighlight: false, smartypants: false },
  vite: { server: { proxy: post }, preview: { proxy: post } },
  devToolbar: { enabled: false },
  fonts: [
    {
      name: "Protest Strike",
      cssVariable: "--font-title",
      provider: fontProviders.local(),
      fallbacks: ["Impact", "sans-serif"],
      options: {
        variants: [{ src: ["./src/assets/fonts/protest-strike.woff2"], weight: "400", style: "normal" }],
      },
    },
    {
      name: "Familjen Grotesk",
      cssVariable: "--font-text",
      provider: fontProviders.local(),
      fallbacks: ["sans-serif"],
      options: {
        variants: [
          { src: ["./src/assets/fonts/familjen-grotesk.woff2"], weight: "400 700", style: "normal" },
        ],
      },
    },
  ],
  security: {
    csp: {
      directives: [
        "default-src 'none'",
        "img-src 'self' data:",
        "font-src 'self'",
        "connect-src 'self'",
        "manifest-src 'self'",
        "worker-src 'self'",
        "base-uri 'none'",
        "form-action 'none'",
      ],
    },
  },
});
