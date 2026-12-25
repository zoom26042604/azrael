import { animate } from "./rig";
import { still } from "./still";

export const snitch = { x: 0, y: 0, seen: false };

type Point = { x: number; y: number };
const between = (low: number, high: number) => low + Math.random() * (high - low);

export function releaseSnitch() {
  const ball = document.querySelector<HTMLButtonElement>(".wink.snitch");
  const layer = document.querySelector<HTMLElement>("[data-flight]");
  const trail = layer?.querySelector<SVGPathElement>("path");
  if (!ball || !layer || !trail) return;
  let free = false;
  let clock = 0;
  let at: Point = { x: 0, y: 0 };
  let speed: Point = { x: 0, y: 0 };
  let route: { from: Point; one: Point; two: Point; to: Point; time: number; span: number } | undefined;
  let rest = 1.4;
  let hops = 0;
  let nerve = 3;
  let away = false;
  let held = false;
  let caught = 0;
  let alarm = 0;
  let past: (Point & { t: number })[] = [];

  const view = () => ({ left: scrollX, top: scrollY, width: document.documentElement.clientWidth, height: innerHeight });
  const inside = ({ x, y }: Point, margin = 0) => { const { left, top, width, height } = view(); return x > left - margin && x < left + width + margin && y > top - margin && y < top + height + margin; };
  const goal = (): Point => {
    const { left, top, width, height } = view();
    const words = [...document.querySelectorAll<HTMLElement>("main :is(p, h1, h2, h3, dt, dd, label, input, textarea, .button, .bar a), .controls, .panel")].map((element) => element.getBoundingClientRect()).filter(({ bottom, top: high, width: wide }) => wide > 0 && bottom > 0 && high < innerHeight);
    for (let i = 0; i < 24; i++) {
      const x = width * between(0.06, 0.94);
      const y = height * between(0.1, 0.86);
      if (Math.hypot(left + x - at.x, top + y - at.y) < 220 && i < 16) continue;
      if (!words.some((word) => word.left < x + 48 && word.right > x - 48 && word.top < y + 34 && word.bottom > y - 34)) return { x: left + x, y: top + y };
    }
    return { x: left + width * 0.94, y: top + height * 0.9 };
  };
  const outside = (): Point => {
    const { left, top, width, height } = view();
    return Math.random() < 0.7 ? { x: left + (Math.random() < 0.5 ? -120 : width + 120), y: top + height * between(0.05, 0.8) } : { x: left + width * between(0.1, 0.9), y: top - 120 };
  };
  const dash = (to: Point) => {
    const far = Math.hypot(to.x - at.x, to.y - at.y);
    const bend = () => between(-0.42, 0.42) * far;
    const [nx, ny] = [-(to.y - at.y) / (far || 1), (to.x - at.x) / (far || 1)];
    const [a, b] = [bend(), bend()];
    route = {
      from: at, to, time: 0, span: Math.max(0.17, far / between(1900, 3300)),
      one: { x: at.x + (to.x - at.x) * 0.3 + nx * a, y: at.y + (to.y - at.y) * 0.3 + ny * a },
      two: { x: at.x + (to.x - at.x) * 0.72 + nx * b, y: at.y + (to.y - at.y) * 0.72 + ny * b },
    };
  };
  const decide = () => {
    if (away) {
      at = outside();
      past = [];
      away = false;
      hops = Math.round(between(1, 3));
      dash(goal());
    } else if (hops > 0) { hops--; dash(goal()); }
    else if (Math.random() < 0.16) { away = true; dash(outside()); }
    else { hops = Math.random() < 0.55 ? Math.round(between(1, 3)) : 0; nerve = Math.min(3, nerve + 1); dash(goal()); }
  };
  const land = () => {
    rest = away ? between(4, 11) : hops > 0 ? between(0.04, 0.22) : between(0.9, 3);
    route = undefined;
  };

  const leaveHome = () => {
    if (free || still()) return;
    const { left, top, width, height } = ball.getBoundingClientRect();
    at = { x: left + scrollX + width / 2, y: top + scrollY + height * 0.68 };
    layer.append(ball);
    ball.classList.add("free");
    free = true;
  };

  addEventListener("pointermove", ({ clientX, clientY, pointerType }) => {
    if (pointerType !== "mouse" || route || held || caught || alarm || nerve <= 0 || !free) return;
    if (Math.hypot(clientX + scrollX - at.x, clientY + scrollY - at.y) < 105) { alarm = clock + 0.17; nerve--; }
  }, { passive: true });
  ball.addEventListener("focus", () => { if (ball.matches(":focus-visible")) { held = true; route = undefined; } });
  ball.addEventListener("blur", () => { held = false; rest = 0.3; });
  ball.addEventListener("click", () => {
    if (!free) return;
    caught = clock + 1.7;
    route = undefined;
    alarm = 0;
    past = [];
    ball.classList.add("caught");
  });
  addEventListener("stillness", leaveHome);

  animate((step) => {
    clock += step;
    if (!free) { if (clock > 2.2) leaveHome(); return; }
    const before = at;
    if (caught) {
      if (clock > caught) { caught = 0; ball.classList.remove("caught"); nerve = 3; hops = 0; away = true; dash(outside()); }
    } else if (!held) {
      if (alarm && clock > alarm) { alarm = 0; hops = Math.max(hops, 1); dash(goal()); }
      if (route) {
        route.time += step;
        const t = Math.min(1, route.time / route.span);
        const k = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
        const { from, one, two, to } = route;
        const along = (axis: "x" | "y") => (1 - k) ** 3 * from[axis] + 3 * (1 - k) ** 2 * k * one[axis] + 3 * (1 - k) * k * k * two[axis] + k ** 3 * to[axis];
        at = { x: along("x"), y: along("y") };
        if (t === 1) land();
      } else {
        rest -= step;
        if (!away && !inside(at, 60)) { away = true; rest = Math.min(rest, between(0.6, 2.4)); }
        if (rest <= 0) decide();
      }
    }
    speed = { x: (at.x - before.x) / Math.max(step, 0.001), y: (at.y - before.y) / Math.max(step, 0.001) };
    const fast = Math.min(1, Math.hypot(speed.x, speed.y) / 2600);
    const calm = route || caught ? 0 : 1;
    const hoverX = calm * (Math.sin(clock * 5.3) * 5 + Math.sin(clock * 11.7) * 2.5);
    const hoverY = calm * (Math.cos(clock * 6.9) * 6 + Math.sin(clock * 13.1) * 2);
    const turn = Math.max(-26, Math.min(26, speed.x * 0.013));
    const visible = !away || Boolean(route);
    ball.style.visibility = visible ? "visible" : "hidden";
    ball.style.transform = `translate(${(at.x + hoverX).toFixed(1)}px, ${(at.y + hoverY).toFixed(1)}px) translate(-50%, -68%) rotate(${turn.toFixed(1)}deg) scale(${(1 + fast * 0.35).toFixed(2)}, ${(1 - fast * 0.22).toFixed(2)})`;
    Object.assign(snitch, { x: at.x, y: at.y, seen: visible && inside(at) });

    if (route) past.push({ ...at, t: clock });
    past = past.filter(({ t }) => clock - t < 0.13);
    if (past.length > 2) {
      const sides = past.map((point, i) => {
        const next = past[Math.min(past.length - 1, i + 1)];
        const last = past[Math.max(0, i - 1)];
        const long = Math.hypot(next.x - last.x, next.y - last.y) || 1;
        const wide = (i / (past.length - 1)) * 7;
        const [nx, ny] = [(-(next.y - last.y) / long) * wide, ((next.x - last.x) / long) * wide];
        return [`${(point.x + nx).toFixed(1)} ${(point.y + ny).toFixed(1)}`, `${(point.x - nx).toFixed(1)} ${(point.y - ny).toFixed(1)}`];
      });
      trail.setAttribute("d", `M${sides.map(([one]) => one).join("L")}L${sides.map(([, two]) => two).reverse().join("L")}Z`);
    } else trail.setAttribute("d", "");
  });
}
