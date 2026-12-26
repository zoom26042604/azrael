export interface Box {
  left: number;
  top: number;
  right: number;
  bottom: number;
}
export interface Ledge {
  id: string;
  room: string;
  kind: "ground" | "top" | "floor" | "wall" | "rails" | "year";
  left: number;
  right: number;
  y: number;
  size: number;
  friend?: number;
}
export interface Hop {
  from: number;
  to: number;
  x: number;
  land: number;
  cost: number;
}

const words =
  "main :is(p, h1, h2, h3, dt, dd, label, input, textarea, .button, .plate, .plank a, .bar a), .controls, .hello .actions";

export const onPage = (element: Element | Range): Box => {
  const { left, top, right, bottom } = element.getBoundingClientRect();
  return { left: left + scrollX, top: top + scrollY, right: right + scrollX, bottom: bottom + scrollY };
};

export function texts(): Box[] {
  const probe = document.createRange();
  return [...document.querySelectorAll<HTMLElement>(words)].flatMap((element) => {
    if (element.closest(".honey, [hidden], .roaming, .flight")) return [];
    if (element.matches("p, h1, h2, h3, dt, dd, label")) probe.selectNodeContents(element);
    const box = onPage(element.matches("p, h1, h2, h3, dt, dd, label") ? probe : element);
    return box.right > box.left ? [box] : [];
  });
}

function capTop(heading: HTMLElement): Box | undefined {
  const pen = document.createElement("canvas").getContext("2d");
  if (!pen) return undefined;
  const style = getComputedStyle(heading);
  pen.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
  const text = pen.measureText(heading.textContent ?? "");
  const box = onPage(heading);
  const middle = (box.top + box.bottom) / 2;
  const baseline = middle + (text.fontBoundingBoxAscent - text.fontBoundingBoxDescent) / 2;
  return {
    left: box.left,
    right: box.left + text.width,
    top: baseline - text.actualBoundingBoxAscent,
    bottom: baseline,
  };
}

export function survey(): Ledge[] {
  const blocks = texts();
  const small = innerWidth < 900;
  const width = document.documentElement.clientWidth;
  const ledges: Ledge[] = [];
  const add = (ledge: Ledge, own?: Box) => {
    const { size, y } = ledge;
    const [half, tall] = [54 * size, 118 * size];
    const near = blocks.filter(
      (word) =>
        word !== own &&
        word.top < y - 5 &&
        word.bottom > y - tall &&
        word.right > ledge.left - half &&
        word.left < ledge.right + half,
    );
    let start: number | undefined;
    let part = 0;
    const close = (end: number) => {
      if (start !== undefined && end - start >= (ledge.kind === "floor" ? 26 : 70) * size)
        ledges.push({ ...ledge, id: `${ledge.id}/${part}`, left: start, right: end });
      if (start !== undefined) part++;
      start = undefined;
    };
    for (let x = ledge.left; x <= ledge.right; x += 6) {
      const free = !near.some((word) => word.left < x + half && word.right > x - half);
      if (free) start ??= x;
      else close(x - 6);
    }
    close(ledge.right);
  };

  const turf = document.querySelector(".turf");
  if (turf) {
    const { top, bottom } = onPage(turf);
    add({
      id: "ground",
      room: "",
      kind: "ground",
      left: 0,
      right: width,
      y: top + Math.min(20, (bottom - top) * 0.5),
      size: small ? 0.5 : 0.66,
    });
  }
  const den = document.querySelector(".den");
  if (den) {
    const box = onPage(den);
    const wide = box.right - box.left;
    const high = box.bottom - box.top;
    add({
      id: "den/top",
      room: "",
      kind: "top",
      left: box.left + wide * 0.12,
      right: box.right - wide * 0.14,
      y: box.top + high * 0.022,
      size: small ? 0.42 : 0.56,
    });
    ledges.push({
      id: "den/wall",
      room: "",
      kind: "wall",
      left: box.left + wide * 0.8,
      right: box.left + wide * 0.82,
      y: box.top + high * 0.703,
      size: (wide / 600) * 0.98,
      friend: box.left + wide * 0.5,
    });
  }
  const train = document.querySelector<HTMLElement>(".train");
  if (train && getComputedStyle(train, "::before").display !== "none") {
    const rem = parseFloat(getComputedStyle(document.documentElement).fontSize);
    const shaft = document.querySelector(".shaft");
    add({
      id: "rails",
      room: "",
      kind: "rails",
      left: (shaft ? onPage(shaft).right : 0) + 40,
      right: width - 60,
      y: onPage(train).top + 11.45 * rem,
      size: 0.52,
    });
  }
  for (const heading of document.querySelectorAll<HTMLElement>(".landing h2")) {
    if (!/^\d{4}$/.test(heading.textContent ?? "")) continue;
    const cap = capTop(heading);
    if (cap)
      ledges.push({
        id: `year/${heading.textContent}`,
        room: "",
        kind: "year",
        left: cap.left + 26,
        right: cap.right - 26,
        y: cap.top + 2,
        size: small ? 0.4 : 0.56,
      });
  }
  for (const cave of document.querySelectorAll<HTMLElement>(
    ".room > .cave, .homelab > .cave, .opening .cave",
  )) {
    const room = cave.closest<HTMLElement>("[data-room]")?.dataset.room ?? openRoom() ?? "";
    const box = onPage(cave);
    const [wide, high] = [box.right - box.left, box.bottom - box.top];
    if (wide < 90) continue;
    const size = Math.min(0.66, Math.max(0.24, high * 0.0021));
    add({
      id: `${room}/top`,
      room,
      kind: "top",
      left: box.left + wide * 0.1,
      right: box.right - wide * 0.12,
      y: box.top + high * 0.026,
      size: Math.max(0.4, size * 0.92),
    });
    add({
      id: `${room}/floor`,
      room,
      kind: "floor",
      left: box.left + Math.min(wide * 0.28, 74 * size + wide * 0.04),
      right: box.right - Math.min(wide * 0.28, 74 * size + wide * 0.04),
      y: box.top + high * (cave.querySelector(".workshop") ? 0.925 : 0.888),
      size,
    });
  }
  let frames = 0;
  for (const frame of document.querySelectorAll(".niche > svg, .scheme > svg, .screen, .contact .card")) {
    const box = onPage(frame);
    const [wide, high] = [box.right - box.left, box.bottom - box.top];
    if (wide < 90) continue;
    add({
      id: `frame/${frames++}`,
      room: "",
      kind: "top",
      left: box.left + wide * 0.08,
      right: box.right - wide * 0.1,
      y: box.top + Math.min(8, high * 0.02) + 1,
      size: small ? 0.42 : 0.54,
    });
  }
  return ledges;
}

export function hopsFrom(ledges: Ledge[], from: number): Hop[] {
  const a = ledges[from];
  return ledges.flatMap((b, to) => {
    if (to === from) return [];
    const drop = b.y - a.y;
    if (drop > 980 || drop < -460) return [];
    let best: Hop | undefined;
    const middle = Math.min(a.right, Math.max(a.left, (b.left + b.right) / 2));
    for (const x of [a.left, a.right, middle]) {
      for (const want of [x - 84, x + 84, b.left, b.right]) {
        const land = Math.min(b.right, Math.max(b.left, want));
        const far = Math.abs(land - x);
        if (far < 34 || far > 620) continue;
        const cost =
          60 +
          far * (far > 340 ? 2.4 : 1) +
          (drop > 0 ? drop * (drop > 520 ? 1.5 : 0.7) : -drop * (drop < -260 ? 4 : 2)) +
          (x === middle && x !== a.left && x !== a.right ? 90 : 0);
        if (!best || cost < best.cost) best = { from, to, x, land, cost };
      }
    }
    return best ? [best] : [];
  });
}

export function route(ledges: Ledge[], from: number, to: number, cache: Map<number, Hop[]>): Hop[] {
  const cost = new Map<number, number>([[from, 0]]);
  const by = new Map<number, Hop>();
  const open = new Set([from]);
  while (open.size) {
    const here = [...open].reduce((best, item) =>
      (cost.get(item) ?? 0) < (cost.get(best) ?? 0) ? item : best,
    );
    if (here === to) break;
    open.delete(here);
    if (!cache.has(here)) cache.set(here, hopsFrom(ledges, here));
    for (const hop of cache.get(here) ?? []) {
      const total = (cost.get(here) ?? 0) + hop.cost;
      if (total < (cost.get(hop.to) ?? Infinity)) {
        cost.set(hop.to, total);
        by.set(hop.to, hop);
        open.add(hop.to);
      }
    }
  }
  const path: Hop[] = [];
  for (let at = to; at !== from;) {
    const hop = by.get(at);
    if (!hop) return [];
    path.unshift(hop);
    at = hop.from;
  }
  return path;
}

export const openRoom = () => document.querySelector<HTMLElement>("[data-open]")?.dataset.open;
