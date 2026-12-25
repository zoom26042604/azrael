import { veil, veils } from "../lib/land";
import { plume } from "../lib/scenery";
import { animate } from "./rig";
import { still } from "./still";

const root = document.documentElement;
export function lightAurora() {
  const svg = document.querySelector<SVGSVGElement>("[data-aurora]");
  const scene = document.querySelector<HTMLElement>("[data-surface]");
  if (!svg || !scene) return;
  const paths = [...svg.querySelectorAll("path")];
  let visible = true;
  let clock = 40;
  let due = 0;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(scene);
  animate((step) => {
    clock += step;
    due += step;
    if (due < 0.04) return;
    due = 0;
    veils.flatMap((item) => veil(item, clock)).forEach((d, i) => paths[i].setAttribute("d", d));
  }, () => visible && root.dataset.season === "winter" && root.dataset.light === "night" && !still());
}

export function riseSmoke() {
  const smoke = document.querySelector<SVGPathElement>("[data-smoke]");
  const scene = document.querySelector<HTMLElement>("[data-surface]");
  if (!smoke || !scene) return;
  const [x, y] = (smoke.dataset.smoke ?? "0 0").split(" ").map(Number);
  let clock = 0;
  let visible = true;
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(scene);
  animate((step) => { clock += step; smoke.setAttribute("d", plume(x, y, clock)); }, () => visible);
}
