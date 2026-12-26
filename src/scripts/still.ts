import { remember } from "./memory";

const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)");

export const still = () => reduced.matches || root.dataset.still !== undefined;

function apply() {
  const stopped = root.dataset.still !== undefined;
  document.querySelector("[data-pause]")?.setAttribute("aria-pressed", String(stopped));
  for (const drawing of document.querySelectorAll<SVGSVGElement>(".scheme > svg"))
    stopped ? drawing.pauseAnimations() : drawing.unpauseAnimations();
  dispatchEvent(new Event("stillness"));
}

export function watchPause() {
  document.querySelector("[data-pause]")?.addEventListener("click", () => {
    if (root.dataset.still === undefined) {
      root.dataset.still = "";
      remember("still", "1");
    } else {
      delete root.dataset.still;
      remember("still", null);
    }
    apply();
  });
  if (root.dataset.still !== undefined) apply();
}
