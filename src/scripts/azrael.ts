import { Body } from "../lib/body";
import { poses, type PoseName } from "../lib/cat";
import { animate, Rig } from "./rig";
import { snitch } from "./snitch";
import { still } from "./still";

interface Place { id: string; box: { left: number; top: number; width: number; height: number }; floor: number; size: number; from: number; to: number; doors: (0 | 180)[]; friend?: number }

const between = (low: number, high: number) => low + Math.random() * (high - low);
const pick = <T>(list: readonly T[]) => list[Math.floor(Math.random() * list.length)];
const petted = Symbol("petted");
const moved = Symbol("moved");
const night = () => document.documentElement.dataset.light === "night";

function draw<T>(list: readonly (readonly [T, number])[]): T {
  let luck = Math.random() * list.reduce((sum, [, weight]) => sum + Math.max(0, weight), 0);
  for (const [item, weight] of list) { luck -= Math.max(0, weight); if (luck <= 0) return item; }
  return list[0][0];
}

export function wakeHiddenCats() {
  const cats = [...document.querySelectorAll<HTMLElement>(".cat")].flatMap((cat) => {
    const svg = cat.querySelector<SVGSVGElement>("[data-rig]");
    if (!svg) return [];
    const home = svg.dataset.rig as PoseName;
    return [{ cat, rig: new Rig(svg), body: new Body(home), seen: false, home }];
  });
  if (cats.length === 0) return;
  const watcher = new IntersectionObserver((entries) => {
    for (const { target, isIntersecting } of entries) for (const cat of cats) if (cat.cat === target) cat.seen = isIntersecting;
  });
  for (const { cat, body, home } of cats) {
    watcher.observe(cat);
    cat.addEventListener("click", async () => {
      body.interrupt(petted);
      try {
        body.show(home, { eyes: 1, yaw: 74, pitch: 2, ears: 0, tuck: 0, head: [poses[home].head[0] + 2, poses[home].head[1] - 9] });
        await body.wait(2.8);
        body.show(home, { eyes: 0.05, yaw: 70 });
        await body.wait(0.7);
        body.show(home);
      } catch (reason) { if (reason !== petted) throw reason; }
    });
  }
  animate((step) => { for (const { rig, body, seen } of cats) if (seen) { body.tick(step); rig.paint(body.drawing()); } }, () => cats.some(({ seen }) => seen));
}

function survey(): Place[] {
  const page = (element: Element) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    return { left: left + scrollX, top: top + scrollY, width, height };
  };
  const whole = document.documentElement.clientWidth;
  const small = innerWidth < 900;
  const places: Place[] = [];
  const add = (id: string, box: Place["box"], floor: number, size: number, rest: Partial<Place> = {}) => {
    const wide = box.width / size;
    places.push({ id, box, floor, size, from: Math.min(80, wide * 0.3), to: Math.max(wide - 80, wide * 0.7), doors: [0, 180], ...rest });
  };
  const turf = document.querySelector(".turf");
  if (turf) {
    const { top, height } = page(turf);
    const floor = top + Math.min(20, height * 0.5);
    add("ground", { left: 0, top: floor - 240, width: whole, height: 260 }, 240, small ? 0.5 : 0.68, { from: small ? 60 : 420, to: whole / (small ? 0.5 : 0.68) - 90 });
  }
  const den = document.querySelector(".den");
  if (den) {
    const box = page(den);
    const size = (box.width / 600) * 1.08;
    add("den", { left: box.left + box.width * 0.03, top: box.top + box.height * 0.04, width: box.width * 0.94, height: box.height * 0.92 }, box.height * 0.669, size, { from: (box.width * 0.79) / size, to: (box.width * 0.82) / size, doors: [180], friend: (box.width * 0.47) / size });
  }
  const train = document.querySelector<HTMLElement>(".train");
  if (train && getComputedStyle(train, "::before").display !== "none") {
    const { top } = page(train);
    const shaft = document.querySelector(".shaft")?.getBoundingClientRect().right ?? 0;
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    add("rails", { left: shaft, top: top + 0.5 * rem, width: whole - shaft, height: 11.6 * rem }, 11 * rem, 0.5);
  }
  for (const cave of document.querySelectorAll<HTMLElement>(".room > .cave, .homelab > .cave, .opening .cave")) {
    if (cave.querySelector(".cat")) continue;
    const box = page(cave);
    if (box.width < 100) continue;
    const id = cave.closest<HTMLElement>("[data-room]")?.dataset.room ?? "cave";
    const [x, y] = [box.width * 0.036, box.height * 0.05];
    add(id, { left: box.left + x, top: box.top + y, width: box.width - 2 * x, height: box.height - 2 * y }, box.height * 0.88, Math.min(0.66, box.height * 0.0021));
  }
  return places;
}

export function releaseAzrael() {
  const cat = document.querySelector<HTMLElement>("[data-roamer]");
  const svg = cat?.querySelector<SVGSVGElement>("[data-rig]");
  const stage = cat?.parentElement;
  if (!cat || !svg || !stage) return;
  let places = survey();
  if (places.length === 0) return;

  const rig = new Rig(svg);
  const body = new Body("stand");
  const need = { sleep: between(0.1, 0.5), wash: between(0.2, 0.6), roam: 0.3 };
  const pointer = { x: 0, y: 0, at: -9 };
  let here: Place | undefined;
  let stareUntil = 0;
  let wasSeen = false;

  const seen = (place: Place, margin = 0) => {
    const { left, top, width } = place.box;
    const y = top + place.floor;
    return y > scrollY - margin && y - 90 * place.size < scrollY + innerHeight + margin && left + width > scrollX;
  };
  const settleIn = (place: Place) => {
    here = place;
    const { box, size } = place;
    Object.assign(stage.style, { left: `${box.left}px`, top: `${box.top}px`, width: `${box.width}px`, height: `${box.height}px` });
    svg.style.width = `${320 * size}px`;
  };
  const show = () => {
    if (!here) return;
    cat.style.transform = `translate(${(body.x * here.size).toFixed(2)}px, ${here.floor.toFixed(1)}px)`;
    rig.paint(body.drawing());
    cat.hidden = false;
  };
  const glance = () => {
    if (!here || body.walking) return undefined;
    const { box, size, floor } = here;
    const local = (x: number, y: number) => ({ x: (x - box.left) / size, y: (y - box.top - floor) / size });
    if (snitch.seen) {
      const spot = local(snitch.x, snitch.y);
      if (Math.hypot(spot.x - body.x, spot.y) < 760) return spot;
    }
    if (body.clock - pointer.at < 1.8) {
      const spot = local(pointer.x + scrollX, pointer.y + scrollY);
      if (Math.hypot(spot.x - body.x, spot.y) < 520) return spot;
    }
    return body.clock < stareUntil ? { x: body.x, y: -110 } : undefined;
  };

  const spot = (place: Place) => between(place.from, place.to);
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
    body.show("reach");
    await body.wait(1.2);
    body.show("stand");
    await body.wait(0.6);
  };
  const actions = {
    async wander(place: Place) {
      const manner = pick(["stroll", "stroll", "proud"] as const);
      const pace = between(58, 84);
      const target = spot(place);
      if (Math.abs(target - body.x) > 260 && Math.random() < 0.6) {
        await body.walk(body.x + (target - body.x) * between(0.35, 0.65), manner, pace);
        await body.wait(between(0.9, 2.4));
      }
      await body.walk(target, manner, pace);
      await body.wait(between(0.4, 1.4));
    },
    async sniff(place: Place) {
      await body.settle("stand");
      body.show("sniff");
      await body.wait(between(0.9, 1.6));
      const ahead = body.x + (body.facing === 0 ? 1 : -1) * between(30, 90);
      if (ahead > place.from && ahead < place.to) { await body.walk(ahead, "sniff", 30); body.show("sniff"); await body.wait(between(0.6, 1.2)); }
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
        for (let i = 0; i < 5; i++) { body.show("lick"); await body.wait(0.27); body.show("lick", { pitch: -12, mouth: 0, head: [28, -95] }); await body.wait(0.23); }
        for (let i = 0; i < 4; i++) { body.show("rub", { foreNear: [38, -106, 168], pitch: -8 }); await body.wait(0.3); body.show("rub", { foreNear: [43, -84, 150], pitch: -28 }); await body.wait(0.27); }
      }
      if (Math.random() < 0.5) for (let i = 0; i < 5; i++) { body.show("bib"); await body.wait(0.26); body.show("bib", { head: [28, -91], pitch: -46 }); await body.wait(0.26); }
      body.show("sit");
      forward();
      need.wash = 0;
      await body.wait(between(0.8, 2));
    },
    async scratch() {
      await body.settle("sit");
      body.show("scratch");
      await body.wait(0.45);
      for (let i = 0; i < 9; i++) { body.show("scratch", { hindNear: [48, i % 2 ? -84 : -62, i % 2 ? -18 : 26] }); await body.wait(0.085); }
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
      if (body.rest !== "lie" && body.rest !== "loaf") { await body.settle("lie", 1.3); await body.wait(between(1, 2.5)); }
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

  const chooseAction = (place: Place) => {
    const settled = body.rest === "stand" ? 1 : 0;
    const playful = snitch.seen && glance() ? 1.6 : 0;
    const snow = place.id === "ground" && ["winter", "autumn"].includes(document.documentElement.dataset.season ?? "") ? 0.5 : 0;
    const roomy = place.to - place.from > 60 ? 1 : 0;
    return draw([
      [actions.wander, roomy * (1.6 + need.roam)],
      [actions.sniff, roomy * 0.7 * settled],
      [actions.sit, 1.5],
      [actions.wash, 0.2 + need.wash * 2.2],
      [actions.scratch, 0.35],
      [actions.rest, 0.5 + need.sleep * 1.4],
      [actions.sleep, Math.max(0, need.sleep - 0.45) * (night() ? 7 : 4.5)],
      [actions.stretch, 0.2],
      [actions.swat, playful + snow],
    ]);
  };
  const choosePlace = () => {
    const others = places.filter(({ id }) => id !== here?.id);
    if (others.length === 0) return places[0];
    return draw(others.map((place) => [place, seen(place, -40) ? 9 : seen(place, 700) ? 2 : 0.35] as const));
  };

  const arrive = async (place: Place) => {
    settleIn(place);
    const wide = place.box.width / place.size;
    const door = pick(place.doors);
    body.place(door === 0 ? -130 : wide + 130, door, "stand");
    show();
    const target = spot(place);
    await body.walk(target, pick(["stroll", "proud"]), between(64, 86));
    if (place.friend !== undefined) {
      await body.settle("sit");
      body.show("sit", { yaw: 4, pitch: 10 });
      await body.wait(2.6);
    }
  };
  const leave = async (place: Place) => {
    const wide = place.box.width / place.size;
    const door = place.doors.length === 1 ? place.doors[0] : body.x < wide / 2 ? 0 : 180;
    await body.walk(door === 0 ? -140 : wide + 140, "stroll", between(76, 98));
    cat.hidden = true;
  };
  const beingPetted = async () => {
    body.stop();
    if (body.rest === "sleep" || body.rest === "flop") {
      const bed = body.rest;
      body.show(bed, { eyes: 0.4, yaw: 72, pitch: 0, tuck: 0, head: [poses[bed].head[0], poses[bed].head[1] - 10] });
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

  const visit = async (left: number) => {
    for (let i = 0; i < left && here; i++) {
      await chooseAction(here)(here);
      need.sleep = Math.min(1, need.sleep + between(0.03, 0.09));
      need.wash = Math.min(1, need.wash + between(0.03, 0.1));
      need.roam = Math.min(1.5, need.roam + 0.15);
      if (!seen(here) && Math.random() < 0.8) return;
    }
  };
  const live = async (settled: boolean) => {
    let already = settled;
    for (;;) {
      try {
        if (!already) await arrive(choosePlace());
        already = false;
        await visit(Math.round(between(3, 7)));
        if (here && places.length > 1) await leave(here);
        need.roam = 0;
        await body.wait(between(1.2, 5));
      } catch (reason) {
        if (reason === petted) { already = true; try { await beingPetted(); } catch (again) { if (again !== petted && again !== moved) throw again; } }
        else if (reason !== moved) throw reason;
      }
    }
  };

  const begin = () => {
    const saved = JSON.parse(sessionStorage.getItem("azrael") ?? "null") as { page: string; id: string; part: number; rest: PoseName; sleep: number; at: number } | null;
    const back = saved?.page === location.pathname && Date.now() - saved.at < 90_000 ? places.find(({ id }) => id === saved.id) : undefined;
    const place = back ?? places.find((item) => seen(item, -40));
    if (!place) return false;
    settleIn(place);
    const x = back && saved ? place.from + (place.to - place.from) * saved.part : place.from + (place.to - place.from) * (place.id === "ground" ? 0.4 : 0.6);
    if (back && saved) need.sleep = saved.sleep;
    body.place(x, place.doors.length === 1 ? place.doors[0] : pick([0, 180]), back && saved ? saved.rest : "sit");
    show();
    return true;
  };
  addEventListener("pagehide", () => {
    if (!here || cat.hidden) return;
    const part = Math.min(1, Math.max(0, (body.x - here.from) / Math.max(1, here.to - here.from)));
    sessionStorage.setItem("azrael", JSON.stringify({ page: location.pathname, id: here.id, part, rest: body.walking ? "stand" : body.rest, sleep: need.sleep, at: Date.now() }));
  });

  cat.addEventListener("click", () => { if (!still()) body.interrupt(petted); });
  addEventListener("pointermove", ({ clientX, clientY, pointerType }) => { if (pointerType === "mouse") Object.assign(pointer, { x: clientX, y: clientY, at: body.clock }); }, { passive: true });
  new ResizeObserver(() => {
    places = survey();
    if (!here) return;
    const same = places.find(({ id }) => id === here?.id);
    const old = here;
    if (!same) { cat.hidden = true; here = undefined; body.interrupt(moved); return; }
    if (cat.hidden) return;
    const changed = Math.abs(same.size - old.size) > 0.001 || Math.abs(same.box.width - old.box.width) > 1;
    settleIn(same);
    if (changed && !body.walking) body.place(Math.min(same.to, Math.max(same.from, (body.x / old.box.width) * old.size * (same.box.width / same.size))), body.facing, body.rest);
    show();
  }).observe(document.body);

  const settled = begin();
  animate((step) => {
    if (here) {
      const visible = !cat.hidden && seen(here, 80);
      if (visible && !wasSeen) stareUntil = body.clock + between(1, 2);
      wasSeen = visible;
      body.glance = visible ? glance() : undefined;
      body.tick(visible ? step : step * 4);
      if (visible && !cat.hidden) show();
    } else body.tick(step);
  });
  void live(settled);
}
