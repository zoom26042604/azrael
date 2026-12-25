import type { Drawing } from "../lib/cat";
import { still } from "./still";

export class Rig {
  private parts: [keyof Drawing, SVGPathElement][];
  private tuck: SVGPathElement | null;
  private last = new Map<string, string>();

  constructor(svg: SVGSVGElement) {
    this.parts = [...svg.querySelectorAll<SVGPathElement>("[data-part]")].map((path) => [path.dataset.part as keyof Drawing, path]);
    this.tuck = svg.querySelector("[data-tuck]");
  }

  paint(drawing: Drawing) {
    const fresh = new Set<string>();
    for (const [name] of this.parts) if (this.last.get(name) !== String(drawing[name])) fresh.add(name);
    for (const [name, path] of this.parts) if (fresh.has(name)) path.setAttribute("d", String(drawing[name]));
    for (const name of fresh) this.last.set(name, String(drawing[name as keyof Drawing]));
    this.tuck?.setAttribute("opacity", String(drawing.tuck));
  }
}

export function animate(paint: (step: number, now: number) => void, seen: () => boolean = () => true) {
  let frame = 0;
  let last = 0;
  const loop = (now: number) => {
    if (seen()) paint(Math.min(0.05, Math.max(0, now - last) / 1000), now);
    last = now;
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (still()) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  addEventListener("stillness", update);
  update();
}
