export const themeNames = ["infra", "dev", "games", "tools"] as const;
export type Theme = (typeof themeNames)[number];
