import { plume } from "../lib/scenery";
import { animate } from "./rig";

export function riseSmoke() {
  const smoke = document.querySelector<SVGPathElement>("[data-smoke]");
  const scene = document.querySelector<HTMLElement>("[data-surface]");
  if (!smoke || !scene) return;
  const [x, y] = (smoke.dataset.smoke ?? "0 0").split(" ").map(Number);
  let clock = 0;
  let visible = true;
  new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
  }).observe(scene);
  animate(
    (step) => {
      clock += step;
      smoke.setAttribute("d", plume(x, y, clock));
    },
    () => visible,
  );
}
