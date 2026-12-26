import { Body } from "../lib/body";
import { poses, type PoseName } from "../lib/cat";
import { animate, Rig } from "./rig";
import { snitch } from "./snitch";
import { still } from "./still";
import { hopsFrom, openRoom, route, survey, type Hop, type Ledge } from "./world";

const between = (low: number, high: number) => low + Math.random() * (high - low);
const pick = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
const petted = Symbol("petted");
const moved = Symbol("moved");
const missed = Symbol("missed");
const patience = 0.9;
const night = () => document.documentElement.dataset.light === "night";

function draw<T>(list: readonly (readonly [T, number])[]): T {
  let luck = Math.random() * list.reduce((sum, [, weight]) => sum + Math.max(0, weight), 0);
  for (const [item, weight] of list) {
    luck -= Math.max(0, weight);
    if (luck <= 0) return item;
  }
  return list[0][0];
}

export function wakeLostCat() {
  const svg = document.querySelector<SVGSVGElement>(".cat [data-rig]");
  if (!svg) return;
  const [rig, body] = [new Rig(svg), new Body(svg.dataset.rig as PoseName)];
  animate((step) => {
    body.tick(step);
    rig.paint(body.drawing());
  });
}

interface Memory {
  id: string;
  room: string;
  part: number;
  rest: PoseName;
  sleep: number;
  at: number;
}
interface Air {
  fromX: number;
  fromY: number;
  toX: number;
  toY: number;
  fromSize: number;
  toSize: number;
  rise: number;
  span: number;
  apex: number;
}

const gravity = 1750;

export function releaseAzrael(announce: (text: string) => void) {
  const cat = document.querySelector<HTMLElement>("[data-roamer]");
  const svg = cat?.querySelector<SVGSVGElement>("[data-rig]");
  if (!cat || !svg) return;
  let ledges = survey();
  if (ledges.length === 0) return;

  const rig = new Rig(svg);
  const body = new Body("stand");
  const need = { sleep: between(0.1, 0.5), wash: between(0.2, 0.6) };
  const pointer = { x: 0, y: 0, at: -9 };
  let roads = new Map<number, Hop[]>();
  let here = ledges[0];
  let origin = here.left;
  let size = here.size;
  let air: Air | undefined;
  let away = true;
  let stareUntil = 0;
  let wasSeen = false;
  let downward = true;
  let told = false;
  let alone = 0;
  let coming = false;
  let lastScroll = scrollY;

  const at = () => {
    if (!air) return { x: origin + body.x * size, y: here.y, size };
    const time = body.flown * air.span;
    return {
      x: air.fromX + (air.toX - air.fromX) * body.flown,
      y: air.apex + (gravity * (time - air.rise) ** 2) / 2,
      size: air.fromSize + (air.toSize - air.fromSize) * body.flown,
    };
  };
  const show = () => {
    const spot = at();
    const middle = 46 * spot.size;
    svg.style.width = `${(320 * spot.size).toFixed(1)}px`;
    cat.style.transform = `translate(${spot.x.toFixed(2)}px, ${(spot.y - middle).toFixed(2)}px) rotate(${(body.tilt * (body.facing === 0 ? 1 : -1)).toFixed(2)}deg) translate(0, ${middle.toFixed(2)}px)`;
    cat.hidden = false;
    if (!visible()) return;
    body.dark = night() ? 1 : 0.15;
    rig.paint(body.drawing());
  };
  const visible = () => {
    const { x, y } = at();
    return (
      y > scrollY - 60 &&
      y - 160 < scrollY + innerHeight &&
      x > scrollX - 160 &&
      x < scrollX + innerWidth + 160
    );
  };
  const stand = (ledge: Ledge, x: number) => {
    here = ledge;
    size = ledge.size;
    origin = ledge.left;
    return (x - ledge.left) / size;
  };
  const range = () => ({ from: 0, to: (here.right - here.left) / size });

  const leap = async (x: number, ledge: Ledge) => {
    const start = at();
    const far = Math.abs(x - start.x);
    const apex = Math.min(start.y, ledge.y) - (16 + far * 0.1);
    const rise = Math.sqrt((2 * (start.y - apex)) / gravity);
    const span = rise + Math.sqrt((2 * (ledge.y - apex)) / gravity);
    air = {
      fromX: start.x,
      fromY: start.y,
      toX: x,
      toY: ledge.y,
      fromSize: start.size,
      toSize: ledge.size,
      rise,
      span,
      apex,
    };
    const across = Math.max(far / span, 60);
    await body.fly(
      span,
      (part) =>
        Math.max(
          -50,
          Math.min(52, ((Math.atan2(gravity * (part * span - rise), across) * 180) / Math.PI) * 0.75),
        ) * (part > 0.82 ? 0.4 + (1 - part) * 3.3 : 1),
    );
    const spot = stand(ledge, x);
    air = undefined;
    await body.touch(spot);
  };
  const hop = async ({ to, x, land }: Hop) => {
    const target = ledges[to];
    if (Math.abs(x - at().x) > 12 * size) {
      const jog = Math.abs(x - at().x) > 340;
      await body.walk(
        (x - origin) / size,
        pick(["stroll", "stroll", "proud"]),
        jog ? between(92, 112) : between(62, 82),
      );
    }
    if (Math.random() < 0.3) await body.wait(between(0.3, 1.3));
    await body.gather(land > at().x ? 0 : 180, target.y > here.y + 60);
    await leap(land, target);
  };

  const glance = () => {
    if (body.walking || air) return undefined;
    const local = (x: number, y: number) => ({ x: (x - origin) / size, y: (y - here.y) / size });
    if (snitch.seen) {
      const spot = local(snitch.x, snitch.y);
      if (Math.hypot(spot.x - body.x, spot.y) < 700) return spot;
    }
    if (body.clock - pointer.at < 1.8) {
      const spot = local(pointer.x + scrollX, pointer.y + scrollY);
      if (Math.hypot(spot.x - body.x, spot.y) < 480) return spot;
    }
    return body.clock < stareUntil ? { x: body.x, y: -110 } : undefined;
  };

  const forward = () => body.face(body.facing, 0);
  const swat = async () => {
    await body.settle("sit");
    for (let i = 0; i < 3; i++) {
      body.show("paw");
      await body.wait(0.26);
      body.show("paw", { foreNear: [50, -40, 62], pitch: 0 });
      await body.wait(0.2);
    }
    body.show("sit");
    await body.wait(between(0.8, 1.8));
  };
  const yawn = async () => {
    const { goal } = body;
    body.show(goal, { mouth: 1.7, eyes: 0, pitch: 20, ears: 0.4, yaw: 40 });
    await body.wait(1.1);
    body.show(goal);
    await body.wait(0.5);
  };
  const stretch = async () => {
    await body.settle("stand", 1.1);
    body.show("bow");
    await body.wait(1.7);
    body.show("extend");
    await body.wait(1.2);
    body.show("stand");
    await body.wait(0.6);
  };
  const actions = {
    async wander() {
      const { from, to } = range();
      const manner = pick(["stroll", "stroll", "proud"] as const);
      const pace = between(58, 84);
      const target = between(from, to);
      if (Math.abs(target - body.x) > 260 && Math.random() < 0.6) {
        await body.walk(body.x + (target - body.x) * between(0.35, 0.65), manner, pace);
        await body.wait(between(0.9, 2.4));
      }
      await body.walk(target, manner, pace);
      await body.wait(between(0.4, 1.4));
    },
    async sniff() {
      const { from, to } = range();
      await body.settle("stand");
      body.show("sniff");
      await body.wait(between(0.9, 1.6));
      const ahead = body.x + (body.facing === 0 ? 1 : -1) * between(30, 90);
      if (ahead > from && ahead < to) {
        await body.walk(ahead, "sniff", 30);
        body.show("sniff");
        await body.wait(between(0.6, 1.2));
      }
      body.show("stand", { pitch: 6 });
      await body.wait(1);
    },
    async sit() {
      await body.settle("sit");
      body.face(body.facing, pick([0, 0, 18, 34, 58]));
      await body.wait(between(3, 6.5));
      if (Math.random() < 0.2) await yawn();
      forward();
      await body.wait(0.5);
    },
    async wash() {
      await body.settle("sit");
      body.face(body.facing, 14);
      for (let round = 0; round < pick([1, 2]); round++) {
        for (let i = 0; i < 5; i++) {
          body.show("lick");
          await body.wait(0.27);
          body.show("lick", { pitch: -12, mouth: 0, head: [28, -95] });
          await body.wait(0.23);
        }
        for (let i = 0; i < 4; i++) {
          body.show("rub", { foreNear: [38, -106, 168], pitch: -8 });
          await body.wait(0.3);
          body.show("rub", { foreNear: [43, -84, 150], pitch: -28 });
          await body.wait(0.27);
        }
      }
      if (Math.random() < 0.5)
        for (let i = 0; i < 5; i++) {
          body.show("bib");
          await body.wait(0.26);
          body.show("bib", { head: [28, -91], pitch: -46 });
          await body.wait(0.26);
        }
      body.show("sit");
      forward();
      need.wash = 0;
      await body.wait(between(0.8, 2));
    },
    async scratch() {
      await body.settle("sit");
      body.show("scratch");
      await body.wait(0.45);
      for (let i = 0; i < 9; i++) {
        body.show("scratch", { hindNear: [48, i % 2 ? -84 : -62, i % 2 ? -18 : 26] });
        await body.wait(0.085);
      }
      body.show("sit");
      await body.wait(between(1, 2));
    },
    async rest() {
      forward();
      await body.settle(pick(["lie", "loaf"]), 1.25);
      await body.wait(between(5, 10));
    },
    async sleep() {
      forward();
      if (body.rest !== "lie" && body.rest !== "loaf") {
        await body.settle("lie", 1.3);
        await body.wait(between(1, 2.5));
      }
      if (Math.random() < 0.6) await yawn();
      const bed = pick(["flop", "sleep", "flop"] as const);
      await body.settle(bed, 1.6);
      await body.wait(between(14, 30));
      need.sleep = 0;
      need.wash += 0.3;
      body.show(bed === "flop" ? "lie" : "loaf", { eyes: 0.35 });
      body.rest = bed === "flop" ? "lie" : "loaf";
      await body.wait(1.6);
      await yawn();
      await stretch();
    },
    stretch,
    swat,
  };

  const chooseAction = () => {
    const standing = body.rest === "stand" ? 1 : 0;
    const playful = snitch.seen && glance() ? 1.6 : 0;
    const snow =
      here.kind === "ground" && ["winter", "autumn"].includes(document.documentElement.dataset.season ?? "")
        ? 0.4
        : 0;
    const { to } = range();
    const roomy = to > 70 ? 1 : 0;
    const cosy = here.kind === "floor" || here.kind === "wall" ? 1.6 : 1;
    return draw([
      [actions.wander, roomy * 1.4],
      [actions.sniff, roomy * 0.8 * standing],
      [actions.sit, 1.5],
      [actions.wash, 0.2 + need.wash * 2],
      [actions.scratch, 0.35],
      [actions.rest, (0.4 + need.sleep * 1.3) * cosy],
      [actions.sleep, Math.max(0, need.sleep - 0.45) * (night() ? 6 : 4) * cosy],
      [actions.stretch, 0.2],
      [actions.swat, playful + snow],
    ]);
  };
  const appeal = { ground: 1.6, top: 0.5, floor: 3, wall: 7, rails: 2.2, year: 1.6 } as const;
  const chooseGoal = () => {
    const y = here.y;
    const whole = document.documentElement.scrollHeight;
    if (y > whole - 1500) downward = false;
    if (y < 1200) downward = true;
    const others = ledges.map((ledge, i) => [i, ledge] as const).filter(([, ledge]) => ledge !== here);
    return draw(
      others.map(
        ([i, ledge]) =>
          [
            i,
            appeal[ledge.kind] *
              Math.exp(-Math.abs(ledge.y - y) / 900) *
              (ledge.y > y === downward ? 1.7 : 0.7) *
              (ledge.room && ledge.room === here.room ? 0.25 : 1),
          ] as const,
      ),
    );
  };
  const travel = async () => {
    const path = route(ledges, ledges.indexOf(here), chooseGoal(), roads);
    for (const step of path) {
      const next = ledges[step.to];
      if (step.from !== ledges.indexOf(here) || !next) return;
      await hop(step);
      if (Math.random() < 0.22) await body.wait(between(0.6, 2.2));
      need.sleep = Math.min(1, need.sleep + 0.02);
    }
    if (here.friend !== undefined) {
      if (body.facing !== 180) {
        body.face(180);
        await body.wait(0.6);
      }
      await body.settle("sit");
      body.show("sit", { yaw: 4, pitch: 8 });
      await body.wait(3);
    }
  };
  const stay = async () => {
    const times = Math.round(here.kind === "top" || here.kind === "year" ? between(0, 2) : between(2, 5));
    for (let i = 0; i < times; i++) {
      await chooseAction()();
      need.sleep = Math.min(1, need.sleep + between(0.03, 0.08));
      need.wash = Math.min(1, need.wash + between(0.03, 0.09));
    }
  };

  const beingPetted = async () => {
    body.stop();
    if (body.rest === "sleep" || body.rest === "flop") {
      const bed = body.rest;
      body.show(bed, {
        eyes: 0.4,
        yaw: 72,
        pitch: 0,
        tuck: 0,
        head: [poses[bed].head[0], poses[bed].head[1] - 10],
      });
      await body.wait(1.8);
      body.show(bed);
      await body.wait(between(5, 9));
      return;
    }
    if (body.rest === "stand") await body.settle("sit");
    const { rest } = body;
    body.face(body.facing, 40);
    body.show(rest, { yaw: 46, pitch: 14 });
    await body.wait(0.55);
    body.show(rest, { yaw: 46, pitch: 18, mouth: 1.2, eyes: 0.6 });
    await body.wait(0.4);
    body.show(rest, { yaw: 46, pitch: 16, roll: 9, eyes: 0 });
    await body.wait(2.2);
    body.show(rest, { yaw: 46, pitch: 4 });
    await body.wait(0.9);
    forward();
  };

  const enter = async (choices: Ledge[]) => {
    const width = document.documentElement.clientWidth;
    const gaps = choices.flatMap((ledge) => [
      { ledge, side: 0 as const, gap: ledge.left },
      { ledge, side: 180 as const, gap: width - ledge.right },
    ]);
    const { ledge, side } = gaps.reduce((best, item) => (item.gap < best.gap ? item : best));
    const edge = side === 0 ? -110 : width + 110;
    here = { ...ledge, left: edge, right: edge, y: ledge.y + 10 };
    origin = edge;
    size = ledge.size;
    body.place(0, side, "stand");
    away = false;
    body.show("gather");
    await leap(side === 0 ? ledge.left + 20 : ledge.right - 20, ledge);
  };
  const arrive = () => {
    const near = ledges.filter(({ y }) => y <= innerHeight * 1.4);
    return enter(near.length ? near : [ledges[0]]);
  };
  const rejoin = async () => {
    const [top, bottom] = [scrollY, scrollY + innerHeight - (innerWidth < 900 ? 50 : 6)];
    const inside = ledges.filter(
      ({ y, size: tall, left, right }) =>
        y > top + 105 * tall && y < bottom && right > 0 && left < innerWidth,
    );
    if (inside.length === 0) return;
    const doors = ledges.flatMap((ledge, from) => {
      const hidden =
        (ledge.y < top - 4 && ledge.y > top - 900) ||
        (ledge.y - 125 * ledge.size > scrollY + innerHeight && ledge.y < bottom + 460);
      if (!hidden) return [];
      if (!roads.has(from)) roads.set(from, hopsFrom(ledges, from));
      return (roads.get(from) ?? [])
        .filter(({ to }) => inside.includes(ledges[to]))
        .map((hop) => [hop, (0.6 + appeal[ledges[hop.to].kind]) * Math.exp(-hop.cost / 420)] as const);
    });
    coming = true;
    try {
      if (doors.length) {
        const door = draw(doors);
        const start = ledges[door.from];
        const spot = stand(start, door.x);
        body.stop();
        body.place(Math.max(0, spot), door.land > door.x ? 0 : 180, "stand");
        await body.gather(door.land > door.x ? 0 : 180, ledges[door.to].y > start.y + 60);
        await leap(door.land, ledges[door.to]);
      } else await enter(inside);
    } finally {
      coming = false;
    }
    await body.wait(between(0.3, 0.8));
    await chooseAction()();
  };
  const live = async () => {
    if (away) {
      await body.wait(between(12, 26));
      await arrive();
    }
    for (;;) {
      try {
        await stay();
        await travel();
      } catch (reason) {
        if (reason === petted) {
          try {
            await beingPetted();
          } catch (again) {
            if (again !== petted && again !== moved && again !== missed) throw again;
          }
        } else if (reason === missed) {
          try {
            await rejoin();
          } catch (again) {
            if (again !== petted && again !== moved && again !== missed) throw again;
          }
        } else if (reason !== moved) throw reason;
      }
    }
  };

  const begin = () => {
    const saved = JSON.parse(sessionStorage.getItem("azrael") ?? "null") as Memory | null;
    const fresh = saved && Date.now() - saved.at < 1_800_000 ? saved : undefined;
    const known =
      fresh &&
      (ledges.find(({ id }) => id === fresh.id) ??
        ledges.find(({ room, kind }) => room !== "" && room === fresh.room && kind === "floor"));
    if (openRoom() && !known) return;
    const ledge = known ?? ledges[0];
    const wide = (ledge.right - ledge.left) / ledge.size;
    const x = known && fresh ? wide * fresh.part : wide * 0.46;
    if (known && fresh) need.sleep = fresh.sleep;
    stand(ledge, ledge.left);
    body.place(x, ledge.friend === undefined ? pick([0, 180]) : 180, known && fresh ? fresh.rest : "sit");
    away = false;
    show();
  };
  addEventListener("pagehide", () => {
    if (away) return;
    const { to } = range();
    const memory: Memory = {
      id: here.id,
      room: here.room,
      part: air ? 0.5 : Math.min(1, Math.max(0, body.x / Math.max(1, to))),
      rest: body.walking || air ? "stand" : body.rest,
      sleep: need.sleep,
      at: Date.now(),
    };
    sessionStorage.setItem("azrael", JSON.stringify(memory));
  });

  cat.addEventListener("click", () => {
    if (still() || air) return;
    body.interrupt(petted);
    if (!told) {
      told = true;
      announce(cat.dataset.words ?? "");
    }
  });
  addEventListener(
    "pointermove",
    ({ clientX, clientY, pointerType }) => {
      if (pointerType === "mouse") Object.assign(pointer, { x: clientX, y: clientY, at: body.clock });
    },
    { passive: true },
  );
  let resized = 0;
  new ResizeObserver(() => {
    clearTimeout(resized);
    resized = window.setTimeout(() => {
      ledges = survey();
      roads = new Map();
      if (away || ledges.length === 0) return;
      const same =
        ledges.find(({ id }) => id === here.id) ??
        ledges.find(({ room }) => room !== "" && room === here.room) ??
        ledges[0];
      const changed =
        Math.abs(same.left - here.left) + Math.abs(same.right - here.right) + Math.abs(same.y - here.y) > 2;
      const { to } = range();
      const part = Math.min(1, Math.max(0, body.x / Math.max(1, to)));
      if (!changed && !air) {
        here = same;
        return;
      }
      const { rest } = body;
      air = undefined;
      stand(same, same.left);
      body.stop();
      body.place(range().to * part, body.facing, rest);
      body.interrupt(moved);
      show();
    }, 160);
  }).observe(document.body);

  begin();
  animate((step) => {
    const seen = !away && visible();
    if (seen && !wasSeen) stareUntil = body.clock + between(1, 2);
    wasSeen = seen;
    alone = seen || away || air || coming || scrollY !== lastScroll ? 0 : alone + step;
    lastScroll = scrollY;
    if (alone > patience) {
      alone = 0;
      body.interrupt(missed);
    }
    body.glance = seen ? glance() : undefined;
    body.tick(seen || away ? step : step * 4);
    if (!away) show();
  });
  void live();
}
