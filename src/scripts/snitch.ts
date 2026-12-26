import { recall, recallObject, remember } from "./memory";
import { animate } from "./rig";
import { still } from "./still";
import { onPage, openRoom, texts, type Box } from "./world";

export const snitch = { x: 0, y: 0, seen: false };

type Point = { x: number; y: number };
const between = (low: number, high: number) => low + Math.random() * (high - low);

export function releaseSnitch() {
  const ball = document.querySelector<HTMLButtonElement>(".wink.snitch");
  const layer = document.querySelector<HTMLElement>("[data-flight]");
  const trail = layer?.querySelector<SVGPathElement>("path");
  if (!ball || !layer || !trail) return;
  let loose = false;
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
  const casket = document.querySelector<HTMLButtonElement>("[data-casket]");
  let state = recall("casket");
  let homing = false;
  let shut = 0;

  const page = () => ({
    width: document.documentElement.clientWidth,
    height: document.documentElement.scrollHeight,
  });
  const inView = ({ x, y }: Point) =>
    x > scrollX && x < scrollX + innerWidth && y > scrollY && y < scrollY + innerHeight;
  let words: Box[] = [];
  let rooms: (Box & { id: string })[] = [];
  const learn = () => {
    words = texts();
    rooms = [
      ...document.querySelectorAll<HTMLElement>(".room > .cave, .homelab > .cave, .opening .cave, .notice"),
    ]
      .map((frame) => ({
        ...onPage(frame),
        id: frame.closest<HTMLElement>("[data-room]")?.dataset.room ?? openRoom() ?? "",
      }))
      .filter(({ left, right }) => right - left > 100);
  };
  const free = ({ x, y }: Point) =>
    !words.some(
      (word) => word.left < x + 46 && word.right > x - 46 && word.top < y + 30 && word.bottom > y - 34,
    );
  let room = "";
  const goal = (): Point => {
    const { width, height } = page();
    const reach = Math.random() < 0.08 ? 1800 : 520;
    const near = rooms.filter(({ top, id }) => Math.abs(top - at.y) < reach && (id !== room || id === ""));
    if (near.length && Math.random() < 0.42) {
      const frame = near[Math.floor(Math.random() * near.length)];
      room = frame.id;
      return {
        x: frame.left + (frame.right - frame.left) * between(0.24, 0.76),
        y: frame.top + (frame.bottom - frame.top) * between(0.3, 0.62),
      };
    }
    room = "";
    for (let i = 0; i < 30; i++) {
      const spot = {
        x: width * between(0.05, 0.95),
        y: Math.min(height - 80, Math.max(70, at.y + between(-1, 1) * reach)),
      };
      if (Math.hypot(spot.x - at.x, spot.y - at.y) < 240 && i < 16) continue;
      if (free(spot)) return spot;
    }
    return { x: width * 0.95, y: at.y };
  };
  const outside = (): Point => ({
    x: at.x < page().width / 2 ? -140 : page().width + 140,
    y: Math.max(60, at.y + between(-500, 500)),
  });
  const dash = (to: Point) => {
    const far = Math.hypot(to.x - at.x, to.y - at.y);
    const bend = () => between(-0.42, 0.42) * far;
    const [nx, ny] = [-(to.y - at.y) / (far || 1), (to.x - at.x) / (far || 1)];
    const [a, b] = [bend(), bend()];
    route = {
      from: at,
      to,
      time: 0,
      span: Math.max(0.8, far / between(380, 620)),
      one: { x: at.x + (to.x - at.x) * 0.3 + nx * a, y: at.y + (to.y - at.y) * 0.3 + ny * a },
      two: { x: at.x + (to.x - at.x) * 0.72 + nx * b, y: at.y + (to.y - at.y) * 0.72 + ny * b },
    };
  };
  const decide = () => {
    if (away) {
      at = {
        x: Math.random() < 0.5 ? -140 : page().width + 140,
        y: scrollY + innerHeight * between(0.15, 0.7),
      };
      past = [];
      away = false;
      hops = Math.round(between(1, 3));
    } else if (!inView(at) && Math.random() < 0.7) {
      at = {
        x: Math.random() < 0.5 ? -120 : page().width + 120,
        y: scrollY + innerHeight * between(0.15, 0.7),
      };
      past = [];
      hops = Math.round(between(1, 3));
    } else if (hops > 0) hops--;
    else if (Math.random() < 0.08) {
      away = true;
      room = "";
      dash(outside());
      return;
    } else {
      hops = Math.random() < 0.6 ? Math.round(between(1, 4)) : 0;
      nerve = Math.min(3, nerve + 1);
    }
    dash(goal());
  };
  const mouth = (): Point => {
    const { left, top, width, height } = casket!.getBoundingClientRect();
    return { x: left + scrollX + width / 2, y: top + scrollY + height * 0.42 };
  };
  const mark = (next: "full" | "empty") => {
    state = next;
    remember("casket", next);
    if (!casket) return;
    casket.hidden = false;
    casket.classList.toggle("full", next === "full");
    casket.setAttribute("aria-label", casket.dataset[next] ?? "");
  };
  const lift = (time: number) => {
    casket?.classList.add("open");
    clearTimeout(shut);
    shut = window.setTimeout(() => casket?.classList.remove("open"), time);
  };
  const keep = () => {
    homing = false;
    route = undefined;
    past = [];
    ball.style.visibility = "hidden";
    casket?.classList.remove("open");
    casket?.classList.add("full");
  };
  const comeHome = () => {
    mark("full");
    casket?.classList.remove("full");
    if (!loose || still()) {
      keep();
      return;
    }
    if (away || !inView(at))
      at = { x: at.x < page().width / 2 ? -60 : page().width + 60, y: scrollY + innerHeight * 0.35 };
    away = false;
    homing = true;
    clearTimeout(shut);
    casket?.classList.add("open");
    dash(mouth());
  };
  const letGo = () => {
    mark("empty");
    lift(900);
    if (still()) {
      if (!loose) ball.style.visibility = "";
      return;
    }
    if (!loose) leaveHome();
    at = mouth();
    away = false;
    room = "";
    nerve = 3;
    hops = 2;
    const { width } = page();
    dash({ x: width * between(0.35, 0.65), y: scrollY + innerHeight * between(0.25, 0.45) });
  };
  const land = () => {
    if (homing) {
      keep();
      return;
    }
    rest = away ? between(3, 9) : hops > 0 ? between(0.3, 0.9) : room ? between(3, 7) : between(2, 4.5);
    route = undefined;
  };

  const leaveHome = () => {
    if (loose || still()) return;
    learn();
    const saved = recallObject<{
      path: string;
      room: string;
      x: number;
      y: number;
    }>("snitch");
    const { left, top, width, height } = ball.getBoundingClientRect();
    at = { x: left + scrollX + width / 2, y: top + scrollY + height * 0.68 };
    const frame = saved?.room ? rooms.find(({ id }) => id === saved.room) : undefined;
    if (frame) {
      at = { x: (frame.left + frame.right) / 2, y: frame.top + (frame.bottom - frame.top) * 0.42 };
      room = frame.id;
      rest = 2.4;
    } else if (saved?.path === location.pathname) at = { x: saved.x, y: saved.y };
    else if (openRoom()) {
      away = true;
      rest = between(8, 22);
      at = { x: -140, y: innerHeight * 0.4 };
    }
    layer.append(ball);
    ball.classList.add("free");
    loose = true;
  };
  addEventListener("pagehide", () => {
    if (loose)
      remember(
        "snitch",
        JSON.stringify({ path: location.pathname, room: route ? "" : room, ...at }),
        "sessionStorage",
      );
  });
  let settled = 0;
  new ResizeObserver(() => {
    clearTimeout(settled);
    settled = window.setTimeout(learn, 200);
  }).observe(document.body);

  addEventListener(
    "pointermove",
    ({ clientX, clientY, pointerType }) => {
      if (pointerType !== "mouse" || route || held || caught || alarm || nerve <= 0 || !loose) return;
      if (Math.hypot(clientX + scrollX - at.x, clientY + scrollY - at.y) < 105) {
        alarm = clock + 0.4;
        nerve--;
      }
    },
    { passive: true },
  );
  ball.addEventListener("focus", () => {
    if (ball.matches(":focus-visible")) {
      held = true;
      route = undefined;
    }
  });
  ball.addEventListener("blur", () => {
    held = false;
    rest = 0.3;
  });
  ball.addEventListener("click", () => {
    if (homing || caught) return;
    if (!loose) {
      if (casket && still()) comeHome();
      return;
    }
    caught = clock + 0.8;
    route = undefined;
    alarm = 0;
    past = [];
    ball.classList.add("caught");
  });
  casket?.addEventListener("click", () => {
    if (homing || caught) return;
    if (state === "full") letGo();
    else comeHome();
  });
  if (casket && (state === "full" || state === "empty")) mark(state);
  if (casket && state === "full") ball.style.visibility = "hidden";
  const end = document.querySelector("#contact");
  if (casket && end)
    new IntersectionObserver(([{ isIntersecting }]) =>
      casket.classList.toggle("ajar", isIntersecting),
    ).observe(end);
  addEventListener("stillness", () => {
    if (homing) keep();
    if (state !== "full") leaveHome();
  });

  animate((step) => {
    clock += step;
    if (state === "full" && !homing) {
      snitch.seen = false;
      trail.setAttribute("d", "");
      return;
    }
    if (!loose) {
      if (clock > 2.2 || openRoom() || recall("snitch", "sessionStorage")) leaveHome();
      return;
    }
    const before = at;
    if (caught) {
      if (clock > caught) {
        caught = 0;
        ball.classList.remove("caught");
        if (casket) comeHome();
        else {
          away = true;
          dash(outside());
        }
      }
    } else if (!held) {
      if (alarm && clock > alarm) {
        alarm = 0;
        hops = Math.max(hops, 1);
        dash(goal());
      }
      if (route) {
        route.time += step;
        if (homing) route.to = mouth();
        const t = Math.min(1, route.time / route.span);
        const k = t < 0.5 ? 2 * t * t : 1 - 2 * (1 - t) ** 2;
        const { from, one, two, to } = route;
        const along = (axis: "x" | "y") =>
          (1 - k) ** 3 * from[axis] +
          3 * (1 - k) ** 2 * k * one[axis] +
          3 * (1 - k) * k * k * two[axis] +
          k ** 3 * to[axis];
        at = { x: along("x"), y: along("y") };
        if (t === 1) land();
      } else {
        rest -= step;
        if (rest <= 0) decide();
      }
    }
    speed = { x: (at.x - before.x) / Math.max(step, 0.001), y: (at.y - before.y) / Math.max(step, 0.001) };
    const fast = Math.min(1, Math.hypot(speed.x, speed.y) / 2200);
    const calm = route || caught ? 0 : 1;
    const hoverX = calm * (Math.sin(clock * 2.6) * 6 + Math.sin(clock * 5.3) * 2);
    const hoverY = calm * (Math.cos(clock * 3.2) * 7 + Math.sin(clock * 6.1) * 2);
    const turn = Math.max(-26, Math.min(26, speed.x * 0.02));
    const small = homing && route ? 1 - 0.5 * Math.min(1, route.time / route.span) : 1;
    if (state === "full" && !homing) return;
    const visible = !away || Boolean(route);
    ball.style.visibility = visible ? "visible" : "hidden";
    ball.style.transform = `translate(${(at.x + hoverX).toFixed(1)}px, ${(at.y + hoverY).toFixed(1)}px) translate(-50%, -68%) rotate(${turn.toFixed(1)}deg) scale(${(small * (1 + fast * 0.35)).toFixed(2)}, ${(small * (1 - fast * 0.22)).toFixed(2)})`;
    Object.assign(snitch, { x: at.x, y: at.y, seen: visible && inView(at) });

    if (route) past.push({ ...at, t: clock });
    past = past.filter(({ t }) => clock - t < 0.2);
    if (past.length > 2) {
      const sides = past.map((point, i) => {
        const next = past[Math.min(past.length - 1, i + 1)];
        const last = past[Math.max(0, i - 1)];
        const long = Math.hypot(next.x - last.x, next.y - last.y) || 1;
        const wide = (i / (past.length - 1)) * 7;
        const [nx, ny] = [(-(next.y - last.y) / long) * wide, ((next.x - last.x) / long) * wide];
        return [
          `${(point.x + nx).toFixed(1)} ${(point.y + ny).toFixed(1)}`,
          `${(point.x - nx).toFixed(1)} ${(point.y - ny).toFixed(1)}`,
        ];
      });
      trail.setAttribute(
        "d",
        `M${sides.map(([one]) => one).join("L")}L${sides
          .map(([, two]) => two)
          .reverse()
          .join("L")}Z`,
      );
    } else trail.setAttribute("d", "");
  });
}
