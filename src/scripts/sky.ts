import { plume } from "../lib/scenery";
import { animate } from "./rig";
import { still } from "./still";

const root = document.documentElement;
const wave = (x: number, seed: number) => Math.sin(x + seed) * 0.5 + Math.sin(x * 2.17 + seed * 1.9) * 0.3 + Math.sin(x * 4.61 + seed * 3.1) * 0.2;

interface Veil { seed: number; low: number; swing: number; tall: number; fold: number; force: number; hue: [string, string, string] }
const veils: Veil[] = [
  { seed: 4.2, low: 0.5, swing: 0.12, tall: 0.56, fold: 0.045, force: 0.5, hue: ["#4fd8a4", "#2b9f93", "#4b49a8"] },
  { seed: 1.1, low: 0.74, swing: 0.17, tall: 0.72, fold: 0.085, force: 0.95, hue: ["#a9ffcf", "#35d58d", "#6a45b4"] },
];

function ray([foot, middle, crown]: Veil["hue"]) {
  const strip = document.createElement("canvas");
  strip.width = 1;
  strip.height = 128;
  const pen = strip.getContext("2d")!;
  const light = pen.createLinearGradient(0, 128, 0, 0);
  light.addColorStop(0, `${foot}00`);
  light.addColorStop(0.035, foot);
  light.addColorStop(0.11, `${middle}e6`);
  light.addColorStop(0.34, `${middle}80`);
  light.addColorStop(0.62, `${crown}4d`);
  light.addColorStop(1, `${crown}00`);
  pen.fillStyle = light;
  pen.fillRect(0, 0, 1, 128);
  return strip;
}

export function lightAurora() {
  const canvas = document.querySelector<HTMLCanvasElement>("[data-aurora]");
  const pen = canvas?.getContext("2d");
  const scene = document.querySelector<HTMLElement>("[data-surface]");
  if (!canvas || !pen || !scene) return;
  const rays = veils.map(({ hue }) => ray(hue));
  let visible = true;
  let clock = 40;
  let due = 0;
  const shown = () => root.dataset.season === "winter" && root.dataset.light === "night";
  const paint = () => {
    const [w, h] = [Math.min(720, Math.max(240, Math.round(canvas.clientWidth / 2.4))), Math.max(120, Math.round(canvas.clientHeight / 2.4))];
    if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
    pen.globalCompositeOperation = "source-over";
    pen.clearRect(0, 0, w, h);
    pen.globalCompositeOperation = "lighter";
    veils.forEach((veil, i) => {
      const count = Math.round(w * 0.85);
      for (let n = 0; n <= count; n++) {
        const u = n / count;
        const along = u * 5.2;
        const x = (u * 1.24 - 0.12 + wave(along * 1.5 + clock * 0.045, veil.seed) * veil.fold) * w;
        const low = (veil.low + wave(along * 0.8 - clock * 0.03, veil.seed * 2.3) * veil.swing + Math.sin(along * 3.1 + clock * 0.07 + veil.seed) * 0.022) * h;
        const comb = 0.5 + 0.5 * wave(along * 17 - clock * 0.5, veil.seed * 5.7);
        const patch = Math.max(0, 0.52 + 0.62 * wave(along * 1.25 + clock * 0.09, veil.seed * 7.3));
        const tall = veil.tall * h * (0.45 + 0.4 * comb + 0.3 * patch);
        pen.globalAlpha = Math.min(1, veil.force * patch * (0.24 + 0.5 * comb));
        pen.drawImage(rays[i], x, low - tall, 2.1, tall);
      }
    });
    pen.globalAlpha = 1;
  };
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(scene);
  const once = () => { if (shown()) paint(); };
  new MutationObserver(once).observe(root, { attributes: true, attributeFilter: ["data-season", "data-light"] });
  addEventListener("resize", once);
  once();
  animate((step) => {
    clock += step;
    due += step;
    if (due < 0.045) return;
    due = 0;
    paint();
  }, () => visible && shown() && !still());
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
