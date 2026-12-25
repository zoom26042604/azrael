import { blend, poses, strideLength, walk, type Pose, type PoseName } from "../lib/cat";
import { animate, Rig } from "./rig";
import { still } from "./still";

interface Spot { perch: HTMLElement; x: number; y: number }

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];
const between = (low: number, high: number) => low + Math.random() * (high - low);

export function wakeHiddenCats() {
  const cats = [...document.querySelectorAll<HTMLElement>(".cat")].flatMap((cat) => {
    const svg = cat.querySelector<SVGSVGElement>("[data-rig]");
    return svg ? [{ cat, rig: new Rig(svg), seen: false, home: svg.dataset.rig as PoseName }] : [];
  });
  if (cats.length === 0) return;
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) for (const cat of cats) if (cat.cat === target) cat.seen = isIntersecting;
  });
  for (const { cat, rig, home } of cats) {
    watcher.observe(cat);
    cat.addEventListener("click", async () => {
      if (still()) return;
      await rig.go({ ...poses[home], eyes: 1, yaw: 74, pitch: 0, ears: 0 }, 420);
      await rig.go({ ...poses[home], eyes: 1, yaw: 74, pitch: 0, ears: 0 }, 2600);
      await rig.go(home, 1100);
    });
  }
  animate((step) => { for (const { rig, seen } of cats) if (seen) rig.tick(step); }, () => cats.some(({ seen }) => seen));
}

export function releaseAzrael() {
  const cat = document.querySelector<HTMLElement>("[data-roamer]");
  const body = cat?.querySelector<HTMLElement>("span");
  const svg = cat?.querySelector<SVGSVGElement>("[data-rig]");
  if (!cat || !body || !svg) return;
  const perches = [...document.querySelectorAll<HTMLElement>("[data-perch], .room > .cave, .homelab > .cave, .card, .scheme > svg, .screen")];
  if (perches.length === 0) return;
  const rig = new Rig(svg);
  const scale = () => (innerWidth < 900 ? 0.5 : 0.68);
  let here: Spot | undefined;
  let busy = false;
  let facing: 1 | -1 = 1;
  let timer = 0;
  let fly: ((step: number) => void) | undefined;

  const face = (side: 1 | -1) => { facing = side; body.style.transform = side < 0 ? "scaleX(-1)" : ""; };
  const turn = async (side: 1 | -1) => {
    if (side === facing) return;
    await rig.go("front", 230);
    face(side);
  };
  const words = () => [...document.querySelectorAll<HTMLElement>("main :is(p, h1, h2, h3, dt, dd, label, figcaption, .plate, .button, .wink, .cat, .bar a), .controls, .panel")]
    .map((element) => element.getBoundingClientRect()).filter(({ bottom, top, width }) => width > 0 && bottom > -100 && top < innerHeight + 100);

  const spots = () => {
    const taken = words();
    const half = 92 * scale();
    const tall = 128 * scale();
    return perches.flatMap((perch) => {
      const box = perch.getBoundingClientRect();
      if (box.width < half || box.top < tall + 8 || box.top > innerHeight * 0.9) return [];
      const y = box.top + (perch.matches(".cave, .card, .screen, svg") ? box.height * 0.012 + 3 : 0);
      return [0.5, 0.2, 0.32, 0.42, 0.58, 0.68, 0.8].map((part) => box.left + box.width * part)
        .filter((x) => x > half && x < innerWidth - half && !taken.some((word) => word.left < x + half && word.right > x - half && word.top < y - 4 && word.bottom > y - tall))
        .map((x) => ({ perch, x: x + scrollX, y: y + scrollY }));
    });
  };
  const put = (x: number, y: number) => { cat.style.left = `${x.toFixed(1)}px`; cat.style.top = `${y.toFixed(1)}px`; };
  const hold = (time: number) => rig.go({ ...rig.pose }, time);

  const leap = async (spot: Spot) => {
    busy = true;
    const from = here ?? { ...spot, x: spot.x < innerWidth / 2 ? -140 : innerWidth + 140, y: spot.y };
    const side = spot.x >= from.x ? 1 : -1;
    const startY = Math.max(scrollY - 160, Math.min(scrollY + innerHeight + 160, from.y));
    const far = Math.hypot(spot.x - from.x, spot.y - startY);
    put(from.x, startY);
    cat.hidden = false;
    if (here) {
      await turn(side);
      await rig.go("crouch", 300);
      await hold(between(160, 420));
      await rig.go("push", 120);
    } else { face(side); rig.set(poses.push); }
    here = undefined;
    const span = Math.min(980, 330 + far * 0.72);
    const height = 34 + far * 0.13 + Math.max(0, startY - spot.y) * 0.1;
    await new Promise<void>((resolve) => {
      let time = 0;
      const arc = (t: number) => startY + (spot.y - startY) * t - Math.sin(t * Math.PI) * height;
      rig.source = () => {
        const t = Math.min(1, time / span);
        return t < 0.42 ? blend(poses.push, poses.fly, t / 0.42) : blend(poses.fly, poses.reach, Math.min(1, (t - 0.42) / 0.5));
      };
      fly = (step) => {
        time += step;
        const t = Math.min(1, time / span);
        put(from.x + (spot.x - from.x) * t, arc(t));
        const slope = Math.atan2(arc(Math.min(1, t + 0.02)) - arc(t), Math.max(2, Math.abs(spot.x - from.x) * 0.02));
        body.style.transform = `scaleX(${side}) rotate(${(slope * 0.34 * Math.sin(t * Math.PI)).toFixed(3)}rad)`;
        if (t === 1) { fly = undefined; face(side); resolve(); }
      };
    });
    here = spot;
    put(spot.x, spot.y);
    await rig.go("land", 85);
    await rig.go("stand", 330);
    busy = false;
  };

  const stroll = async (spot: Spot) => {
    if (!here) return;
    busy = true;
    const start = here.x;
    const side = spot.x > start ? 1 : -1;
    const length = Math.abs(spot.x - start);
    await turn(side);
    await rig.go(walk(0), 200);
    const pace = 88 * scale();
    const proud = Math.random() < 0.5 ? 1 : 0;
    await new Promise<void>((resolve) => {
      let gone = 0;
      let speed = 0;
      rig.source = () => {
        const step: Pose = walk(gone / (strideLength * scale()));
        const lift = proud * Math.min(1, gone / 60);
        return { ...step, tail: [step.tail[0] + 74 * lift, step.tail[1] + 16 * lift, step.tail[2] + 6 * lift, step.tail[3] - 62 * lift] };
      };
      fly = (step) => {
        const left = length - gone;
        speed += (Math.min(pace, 14 + left * 2.2) - speed) * 0.08;
        gone = Math.min(length, gone + speed * step / 1000);
        put(start + side * gone, spot.y);
        if (gone >= length - 0.4) { fly = undefined; resolve(); }
      };
    });
    here = spot;
    await rig.go("stand", 260);
    busy = false;
  };

  const groom = async () => {
    await rig.go("sit", 620);
    for (let i = 0; i < 4; i++) { await rig.go("lick", 260); await rig.go({ ...poses.lick, pitch: -12, head: [27, -96], mouth: 0 }, 220); }
    for (let i = 0; i < 3; i++) { await rig.go("rub", 280); await rig.go({ ...poses.rub, foreNear: [44, -84, 150], pitch: -30 }, 260); }
    await rig.go("sit", 480);
  };
  const nap = async () => {
    await rig.go("lie", 900);
    await hold(between(900, 1800));
    await rig.go("sleep", 1500);
    await hold(between(6000, 11000));
    await rig.go("lie", 900);
    await rig.go("stand", 700);
    await rig.go("bow", 800);
    await hold(900);
    await rig.go("stand", 700);
  };
  const settle = (pose: PoseName, low: number, high: number) => async () => { await rig.go(pose, 720); await hold(between(low, high)); };
  const habits = [settle("sit", 2600, 5200), settle("watch", 2200, 4200), settle("lie", 3500, 7000), settle("loaf", 4000, 8000), groom, groom, nap];

  let turnOf = 0;
  async function live(chased = false) {
    clearTimeout(timer);
    if (busy || document.hidden || still()) return;
    const mine = ++turnOf;
    const free = spots();
    const same = free.filter(({ perch }) => perch === here?.perch);
    const others = free.filter(({ perch }) => perch !== here?.perch);
    const middle = scrollY + innerHeight * 0.45;
    if (same.length === 0 || (chased && others.length > 0)) {
      if (others.length === 0) return;
      await leap(chased ? pick(others) : others.reduce((best, spot) => (Math.abs(spot.y - middle) < Math.abs(best.y - middle) ? spot : best)));
    } else {
      const luck = Math.random();
      const elsewhere = same.filter(({ x }) => Math.abs(x - (here?.x ?? 0)) > 50);
      if (luck < 0.24 && others.length > 0) await leap(pick(others));
      else if (luck < 0.6 && elsewhere.length > 0) await stroll(pick(elsewhere));
      else { await pick(habits)(); }
    }
    if (mine === turnOf) timer = window.setTimeout(() => void live(), between(200, 900));
  }

  cat.addEventListener("click", () => void live(true));
  let scrolled = 0;
  addEventListener("scroll", () => {
    clearTimeout(scrolled);
    scrolled = window.setTimeout(() => {
      if (busy || !here) { if (!busy) void live(); return; }
      const box = here.perch.getBoundingClientRect();
      if (box.top < 60 || box.top > innerHeight * 0.95) void live();
    }, 170);
  }, { passive: true });
  addEventListener("resize", () => {
    svg.style.width = `${320 * scale()}px`;
    if (busy) return;
    here = undefined;
    cat.hidden = true;
    turnOf++;
    clearTimeout(timer);
    timer = window.setTimeout(() => void live(), 400);
  });
  addEventListener("stillness", () => { if (!still() && !busy) { clearTimeout(timer); timer = window.setTimeout(() => void live(), 300); } });
  document.addEventListener("visibilitychange", () => { if (!document.hidden && !busy) { clearTimeout(timer); timer = window.setTimeout(() => void live(), 800); } });
  svg.style.width = `${320 * scale()}px`;
  animate((step) => { fly?.(step); rig.tick(step); }, () => !cat.hidden);
  if (!still()) timer = window.setTimeout(() => void live(), 1500);
}
