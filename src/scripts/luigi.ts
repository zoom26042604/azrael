import { still } from "./still";

type Pose = "sit" | "back" | "belly" | "leap" | "loaf" | "sleep" | "stretch" | "walk-1" | "walk-2";
interface Spot { perch: HTMLElement; x: number; y: number }

const sizes: Record<Pose, number> = { sit: 264, back: 266, belly: 132, leap: 190, loaf: 164, sleep: 142, stretch: 192, "walk-1": 200, "walk-2": 200 };
const zoom: Record<Pose, number> = { sit: 0.3, back: 0.3, belly: 0.44, leap: 0.45, loaf: 0.4, sleep: 0.44, stretch: 0.45, "walk-1": 0.45, "walk-2": 0.45 };
const rests: Pose[] = ["sit", "loaf", "sleep", "belly", "back", "stretch"];
const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function releaseLuigi() {
  const cat = document.querySelector<HTMLElement>("[data-roamer]");
  const body = cat?.querySelector<HTMLElement>("span");
  if (!cat || !body) return;
  const images = new Map([...cat.querySelectorAll("img")].map((image) => [image.dataset.pose as Pose, image]));
  const perches = [...document.querySelectorAll<HTMLElement>("[data-perch], .room > .cave, .homelab > .cave, .card, .scheme > svg, .screen")];
  if (perches.length === 0) return;
  const small = () => (innerWidth < 900 ? 0.72 : 1);
  let here: Spot | undefined;
  let busy = false;
  let timer = 0;

  const show = (pose: Pose, left = false) => {
    for (const [name, image] of images) image.classList.toggle("now", name === pose);
    body.style.transform = left ? "scaleX(-1)" : "";
  };
  const size = () => {
    for (const [pose, image] of images) image.style.height = `${sizes[pose] * zoom[pose] * small()}px`;
  };
  const top = (perch: HTMLElement) => perch.getBoundingClientRect();
  const words = () => [...document.querySelectorAll<HTMLElement>("main :is(p, h1, h2, h3, dt, dd, label, figcaption, .plate, .button, .wink, .cat, .bar a), .controls, .panel")]
    .map((element) => element.getBoundingClientRect()).filter(({ bottom, top: edge, width }) => width > 0 && bottom > -100 && edge < innerHeight + 100);

  const spots = () => {
    const taken = words();
    const half = 62 * small();
    const tall = 92 * small();
    return perches.flatMap((perch) => {
      const box = top(perch);
      if (box.width < half || box.top < tall + 8 || box.top > innerHeight * 0.9) return [];
      const y = box.top + (perch.matches(".cave, .card, .screen, svg") ? box.height * 0.012 + 3 : 0);
      return [0.5, 0.24, 0.38, 0.62, 0.76].map((part) => box.left + box.width * part)
        .filter((x) => x > half && x < innerWidth - half && !taken.some((word) => word.left < x + half && word.right > x - half && word.top < y - 4 && word.bottom > y - tall))
        .map((x) => ({ perch, x: x + scrollX, y: y + scrollY }));
    });
  };
  const put = ({ x, y }: Spot) => { cat.style.left = `${x}px`; cat.style.top = `${y}px`; };
  const later = (delay: number) => { clearTimeout(timer); timer = window.setTimeout(live, delay); };
  const rest = () => { show(pick(rests), Math.random() < 0.5); later(3500 + Math.random() * 4500); };

  const leap = async (spot: Spot) => {
    busy = true;
    const from = here ?? { ...spot, x: spot.x < innerWidth / 2 ? -120 : innerWidth + 120, y: spot.y - 60 };
    const edge = Math.max(scrollY - 80, Math.min(scrollY + innerHeight + 80, from.y));
    const dx = from.x - spot.x;
    const dy = edge - spot.y;
    const far = Math.hypot(dx, dy);
    const height = 50 + far * 0.18;
    cat.hidden = false;
    put(spot);
    show("leap", dx > 0);
    const frames = Array.from({ length: 17 }, (_, i) => {
      const t = i / 16;
      return { transform: `translate(${dx * (1 - t)}px, ${dy * (1 - t) - Math.sin(t * Math.PI) * height}px)` };
    });
    await cat.animate(frames, { duration: Math.min(1100, 380 + far * 0.75), easing: "cubic-bezier(0.35, 0, 0.6, 1)" }).finished;
    here = spot;
    busy = false;
    show("sit", dx > 0);
    later(1600);
  };
  const walk = async (spot: Spot) => {
    if (!here) return;
    busy = true;
    const dx = here.x - spot.x;
    let foot = false;
    const steps = setInterval(() => { foot = !foot; show(foot ? "walk-1" : "walk-2", dx > 0); }, 190);
    show("walk-1", dx > 0);
    put(spot);
    await cat.animate([{ transform: `translateX(${dx}px)` }, { transform: "none" }], { duration: Math.abs(dx) * 11 }).finished;
    clearInterval(steps);
    here = spot;
    busy = false;
    rest();
  };

  function live(chased = false) {
    if (busy || document.hidden || still()) return;
    const free = spots();
    const same = free.filter(({ perch }) => perch === here?.perch);
    const others = free.filter(({ perch }) => perch !== here?.perch);
    const middle = scrollY + innerHeight * 0.45;
    if (same.length === 0 || (chased && others.length > 0)) {
      if (others.length === 0) return;
      void leap(chased ? pick(others) : others.reduce((best, spot) => (Math.abs(spot.y - middle) < Math.abs(best.y - middle) ? spot : best)));
      return;
    }
    const luck = Math.random();
    const elsewhere = same.filter(({ x }) => Math.abs(x - (here?.x ?? 0)) > 40);
    if (luck < 0.3 && others.length > 0) void leap(pick(others));
    else if (luck < 0.62 && elsewhere.length > 0) void walk(pick(elsewhere));
    else rest();
  }

  size();
  cat.addEventListener("click", () => live(true));
  addEventListener("scroll", () => later(170), { passive: true });
  addEventListener("resize", () => { size(); here = undefined; cat.hidden = true; later(400); });
  addEventListener("stillness", () => { clearTimeout(timer); if (!still()) later(300); });
  document.addEventListener("visibilitychange", () => { if (!document.hidden) later(800); });
  if (!still()) later(1900);
}
