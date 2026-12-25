import { random } from "./rough";

type Point = [number, number];
type Next = () => number;
const f = (value: number) => String(Math.round(value * 10) / 10);
const line = (points: Point[]) => points.map(([x, y]) => `${f(x)} ${f(y)}`).join("L");
const poly = (points: Point[]) => `M${line(points)}Z`;
const mix = (a: Point, b: Point, t: number): Point => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
const path = (name: string, d: string) => `<path class="${name}" d="${d}"/>`;

export function smooth(points: Point[]) {
  const middle = (i: number) => mix(points[i % points.length], points[(i + 1) % points.length], 0.5);
  return `M${line([middle(points.length - 1)])}${points.map((point, i) => `Q${line([point])} ${line([middle(i)])}`).join("")}Z`;
}
export function blot(next: Next, x: number, y: number, wide: number, tall: number, rough = 0.2, count = 11) {
  return smooth(Array.from({ length: count }, (_, i) => {
    const angle = (i / count) * Math.PI * 2;
    const reach = 1 - rough + next() * rough * 2;
    return [x + Math.cos(angle) * wide * reach, y + Math.sin(angle) * tall * reach] as Point;
  }));
}
export function puff(next: Next, x: number, y: number, wide: number, tall: number, count = 10) {
  const points = Array.from({ length: count }, (_, i) => {
    const angle = ((i + next() * 0.35) / count) * Math.PI * 2;
    const reach = 0.92 + next() * 0.16;
    return [x + Math.cos(angle) * wide * reach, y + Math.sin(angle) * tall * reach] as Point;
  });
  return `M${line([points[0]])}${points.map((from, i) => {
    const to = points[(i + 1) % count];
    const bow = Math.hypot(to[0] - from[0], to[1] - from[1]) * 0.56;
    return `A${f(bow)} ${f(bow)} 0 0 1 ${line([to])}`;
  }).join("")}Z`;
}

export interface Peak { x: number; y: number; left: number; right: number }
export function massif(seed: string, base: number, peaks: Peak[]) {
  const next = random(seed);
  return peaks.map(({ x, y, left, right }) => {
    const steps = 9;
    const tall = base - y;
    const slope = (reach: number): Point[] => Array.from({ length: steps + 1 }, (_, i) => {
      const t = i / steps;
      const shake = i === 0 || i === steps ? 0 : (next() - 0.5) * tall * 0.055;
      return [x + reach * (t ** 1.12) + shake, y + tall * t + (i % 2 && i < steps ? -tall * 0.018 : 0)];
    });
    const [shade, light] = [slope(-left), slope(right)];
    const lean = (next() - 0.35) * right * 0.45;
    const spine: Point[] = shade.map((_, i) => {
      const t = i / steps;
      return [x + lean * t + (i === 0 ? 0 : (i % 2 ? 1 : -1) * tall * (0.02 + next() * 0.045)), y + tall * t];
    });
    const facets = (edge: Point[], depth: number, odd: number) => spine.slice(1, -1).map((at, i) => {
      if (i % 2 !== odd) return "";
      return poly([at, mix(at, edge[Math.min(steps, i + 2)], depth * (0.6 + next() * 0.4)), mix(spine[i + 2], edge[Math.min(steps, i + 3)], 0.12 + next() * 0.1), spine[i + 2]]);
    }).join("");
    const cap = (edge: Point[], from: number) => {
      const deep = 3;
      const low = [mix(spine[deep], edge[deep], 0), mix(spine[deep - 1], edge[deep], 0.24), mix(spine[deep], edge[deep + 1], 0.42), mix(spine[deep - 1], edge[deep - 1], 0.62), mix(spine[deep], edge[deep], 0.82), edge[deep - 1]];
      return poly([spine[0], ...(from ? spine.slice(1, deep) : spine.slice(1, deep)), ...low, ...edge.slice(1, deep - 1).reverse()]);
    };
    return path("stone", poly([...shade.slice().reverse(), ...light])) + path("gully", facets(shade, 0.62, 0)) + path("glint", poly([...spine, ...light.slice().reverse()])) + path("glint-2", facets(light, 0.7, 1))
      + path("snowcap low", cap(shade, 1)) + path("snowcap", cap(light, 0));
  }).join("");
}

export function fir(seed: string) {
  const next = random(seed);
  const tiers = 8;
  const parts = [path("bark", "M-2.6 0L-1.6 -26H1.8L3 0Z")];
  for (let i = tiers - 1; i >= 0; i--) {
    const t = i / (tiers - 1);
    const top = -100 + t * 66;
    const low = top + 15 + t * 9;
    const half = 4.5 + t * 16.5;
    const edge = (side: 1 | -1): Point[] => {
      const reach = half * (0.88 + next() * 0.24);
      const drop = low + next() * 2.4;
      const teeth = 4;
      const points: Point[] = [[0, top], [side * reach * 0.3, top + (drop - top) * 0.44], [side * reach * 0.66, top + (drop - top) * 0.78], [side * reach, drop]];
      for (let k = 1; k <= teeth; k++) {
        const at = reach * (1 - k / (teeth + 0.6));
        points.push([side * (at + reach * 0.09), drop - 4.6 - next() * 1.6], [side * at, drop - 0.6 + next() * 2]);
      }
      return points;
    };
    const [left, right] = [edge(-1), edge(1)];
    parts.push(path("needle", poly([...left, ...right.slice(1).reverse()])));
    parts.push(path("needle-2", poly([[0, top], ...right.slice(1), [half * 0.12, low - 5]])));
    const snow = (points: Point[], side: 1 | -1) => {
      const [, a, b, c] = points;
      return poly([[0, top - 0.4], a, b, c, [c[0] - side * half * 0.16, c[1] - 0.2], [b[0] - side * half * 0.04, b[1] + 2.4], [b[0] - side * half * 0.2, b[1] + 0.6], [a[0], a[1] + 3.2], [side * 0.6, top + 6]]);
    };
    parts.push(path("snow low", snow(left, -1)), path("snow", snow(right, 1)));
  }
  return parts.join("");
}
export function wood(seed: string, width: number, rows: { count: number; low: number; high: number; foot: number; name: string }[], kinds: number) {
  const next = random(seed);
  return rows.map(({ count, low, high, foot, name }) => `<g class="${name}">${Array.from({ length: count }, (_, i) => {
    const x = ((i + next() * 0.85) / count) * width;
    const size = (low + next() * (high - low)) / 100;
    return `<use href="#fir-${Math.floor(next() * kinds)}" transform="translate(${f(x)} ${f(foot + next() * 6)}) scale(${f(size * 10) as unknown as number / 10 * (next() < 0.5 ? 1 : 0.86)} ${Math.round(size * 100) / 100})"/>`;
  }).join("")}</g>`).join("");
}

export function broad(seed: string, x: number, y: number, tall: number, wide: number) {
  const next = random(seed);
  const limbs: { from: Point; to: Point; thick: number }[] = [];
  const grow = (from: Point, angle: number, long: number, thick: number, depth: number) => {
    const to: Point = [from[0] + Math.cos(angle) * long, from[1] + Math.sin(angle) * long];
    limbs.push({ from, to, thick });
    if (depth === 0) return;
    const split = depth === 3 ? 3 : 2;
    for (let i = 0; i < split; i++) grow(to, angle + (i - (split - 1) / 2) * (depth === 3 ? 0.62 : 0.72) + (next() - 0.5) * 0.25, long * (0.6 + next() * 0.16), thick * 0.56, depth - 1);
  };
  const trunk = tall * 0.4;
  grow([x, y - trunk * 0.5], -Math.PI / 2 + (next() - 0.5) * 0.12, trunk * 0.5, tall * 0.058, 3);
  const limb = ({ from, to, thick }: (typeof limbs)[number]) => {
    const angle = Math.atan2(to[1] - from[1], to[0] - from[0]) + Math.PI / 2;
    const [a, b] = [thick, thick * 0.6];
    const [cx, cy] = [Math.cos(angle), Math.sin(angle)];
    return poly([[from[0] - cx * a, from[1] - cy * a], [to[0] - cx * b, to[1] - cy * b], [to[0] + cx * b, to[1] + cy * b], [from[0] + cx * a, from[1] + cy * a]]);
  };
  const w = tall * 0.058;
  const foot = poly([[x - w * 2.3, y + 3], [x - w * 1.35, y - trunk * 0.18], [x - w, y - trunk * 0.55], [x + w, y - trunk * 0.55], [x + w * 1.25, y - trunk * 0.2], [x + w * 2.5, y + 3]]);
  const lit = poly([[x + w * 0.1, y + 2], [x + w * 0.3, y - trunk * 0.5], [x + w, y - trunk * 0.55], [x + w * 1.25, y - trunk * 0.2], [x + w * 2.5, y + 3]]);
  const heart: Point = [x, y - tall * 0.68];
  const [rx, ry] = [wide / 2, tall * 0.31];
  const balls = Array.from({ length: 9 }, (_, i) => {
    const angle = (i / 9) * Math.PI * 2 + 0.2;
    return [heart[0] + Math.cos(angle) * rx * 0.62, heart[1] + Math.sin(angle) * ry * 0.6, rx * (0.36 + next() * 0.1), ry * (0.42 + next() * 0.1)] as const;
  });
  const crown = [...balls, [heart[0], heart[1], rx * 0.62, ry * 0.7] as const];
  const shell = crown.map(([cx, cy, a, b]) => puff(next, cx, cy, a, b, 9)).join("");
  const tufts = (dx: number, dy: number, size: number, take: (i: number) => boolean) => crown.filter((_, i) => take(i)).map(([cx, cy, a, b]) => puff(next, cx + a * dx, cy + b * dy, a * size, b * size, 8)).join("");
  const specks = Array.from({ length: 26 }, () => { const a = next() * Math.PI * 2; const r = Math.sqrt(next()) * 0.86; const [sx, sy] = [heart[0] + Math.cos(a) * rx * r, heart[1] + Math.sin(a) * ry * r]; return `M${f(sx - 3)} ${f(sy)}Q${f(sx)} ${f(sy - 4)} ${f(sx + 3)} ${f(sy)}`; }).join("");
  const twigs = limbs.slice(1);
  const drift = twigs.filter(({ from, to }) => Math.abs(to[0] - from[0]) > Math.abs(to[1] - from[1]) * 0.35).map(({ from, to, thick }) => poly([[from[0], from[1] - thick], [to[0], to[1] - thick * 0.6], [to[0], to[1] - thick * 0.6 - 2.6], [(from[0] + to[0]) / 2, (from[1] + to[1]) / 2 - thick - 3.6], [from[0], from[1] - thick - 1]])).join("");
  return `<g class="broad">${path("bark inked", foot + limbs.map(limb).join(""))}${path("bark-2", lit)}<g class="bare">${path("snow", drift)}</g><g class="crown">${path("leaf inked", shell)}${path("leaf-low", tufts(0.1, 0.34, 0.74, (i) => i < 9 && i > 0))}${path("leaf", tufts(0, 0.02, 0.86, () => true))}${path("leaf-lit", tufts(0.16, -0.3, 0.5, (i) => i > 3))}${path("speck", specks)}<g class="bloom">${Array.from({ length: 22 }, () => { const a = next() * 6.28; const r = Math.sqrt(next()) * 0.84; return `<circle cx="${f(heart[0] + Math.cos(a) * rx * r)}" cy="${f(heart[1] + Math.sin(a) * ry * r)}" r="${f(2 + next() * 2.6)}"/>`; }).join("")}</g></g></g>`;
}

export function cloud(seed: string, x: number, y: number, wide: number) {
  const next = random(seed);
  const bumps = 7;
  const heap = (lift: number, inset: number) => {
    const from = x - wide / 2 + inset;
    const step = (wide - inset * 2) / bumps;
    let d = `M${f(from)} ${f(y)}`;
    for (let i = 0; i < bumps; i++) {
      const rise = Math.sin(((i + 0.5) / bumps) * Math.PI) * wide * lift;
      const end = i === bumps - 1 ? y : y - Math.sin(((i + 1) / bumps) * Math.PI) * wide * lift * (0.86 + next() * 0.2);
      const r = step * (0.56 + rise / wide * 0.5);
      d += `A${f(r)} ${f(r)} 0 0 1 ${f(from + step * (i + 1))} ${f(end)}`;
    }
    return `${d}Z`;
  };
  return path("c1", heap(0.2, 0)) + path("c2", heap(0.12, wide * 0.13)) + path("c3", `M${f(x - wide * 0.38)} ${f(y + 9)}h${f(wide * 0.5)}v5h${f(-wide * 0.5)}ZM${f(x - wide * 0.1)} ${f(y + 20)}h${f(wide * 0.36)}v4h${f(-wide * 0.36)}Z`);
}

export function sunArt() {
  const beams = Array.from({ length: 32 }, (_, i) => `<path class="ray" transform="rotate(${f(i * 11.25 + 5.6)})" d="M-9 -392L0 ${[-486, -440][i % 2]}L9 -392Z"/>`).join("");
  const straight = (turn: number, reach: number) => `<g transform="rotate(${f(turn)})"><path class="blade" d="M-23 -246L0 ${-reach}V-246Z"/><path class="blade-2" d="M0 -246V${-reach}L23 -246Z"/></g>`;
  const wavy = (turn: number) => `<g transform="rotate(${f(turn)})"><path class="tongue" d="M-15 -246C-32 -278 2 -290 -7 -318C-13 -338 6 -346 5 -368C14 -340 -1 -334 6 -314C15 -288 -14 -278 1 -246Z"/><path class="tongue-2" d="M1 -246C-14 -278 15 -288 6 -314C-1 -334 14 -340 5 -368C20 -344 12 -330 17 -310C24 -284 2 -276 15 -246Z"/></g>`;
  const crown = Array.from({ length: 16 }, (_, i) => straight(i * 22.5, i % 2 ? 352 : 384) + wavy(i * 22.5 + 11.25)).join("");
  const next = random("gravure");
  const engraving = Array.from({ length: 9 }, (_, i) => {
    const r = 218 - i * 15;
    const [from, to] = [Math.PI * (0.02 + i * 0.035 + next() * 0.03), Math.PI * (0.92 - i * 0.05 - next() * 0.05)];
    return `M${line([[Math.cos(from) * r, Math.sin(from) * r]])}A${r} ${r} 0 0 1 ${line([[Math.cos(to) * r, Math.sin(to) * r]])}`;
  }).join("");
  const beads = Array.from({ length: 64 }, (_, i) => { const a = (i / 64) * Math.PI * 2; return `<circle cx="${f(Math.cos(a) * 247)}" cy="${f(Math.sin(a) * 247)}" r="${i % 2 ? 2.6 : 4.2}"/>`; }).join("");
  return `<g class="rays">${beams}</g><g class="corona">${crown}</g><circle class="halo-2" r="262"/><g class="beads">${beads}</g><circle class="halo-1" r="236"/><circle class="disc" r="228"/>${path("disc-2", "M-228 0A228 228 0 0 0 228 0A300 300 0 0 1 -228 0Z")}${path("engraving", engraving)}${path("shine", "M-186 -92A207 207 0 0 1 30 -205A226 226 0 0 0 -186 -92ZM54 -200A207 207 0 0 1 98 -182A222 222 0 0 0 54 -200Z")}`;
}

export function moonArt() {
  const next = random("moon");
  const seas: [number, number, number, number][] = [[-58, -92, 50, 42], [30, -84, 30, 27], [64, -42, 38, 30], [118, -78, 16, 21], [102, 4, 22, 31], [62, 22, 20, 18], [-112, -30, 46, 62], [-84, 46, 40, 34], [-122, 60, 19, 18], [-30, 58, 40, 22], [-20, -140, 66, 9]];
  const [big, deep] = [[1, 0.24], [0.6, 0.3]].map(([size, rough]) => seas.map(([x, y, a, b]) => blot(next, x, y, a * size, b * size, rough, 13)).join(""));
  const crater = (x: number, y: number, r: number) => `<g transform="translate(${f(x)} ${f(y)}) scale(${f(r / 10 * 10) as unknown as number / 10})"><circle class="rim-lit" r="12.4"/><circle class="bowl" r="10"/><path class="bowl-2" d="M-8 -6A10 10 0 0 1 9.4 3.4A11.6 11.6 0 0 0 -8 -6Z"/>${r > 8 ? '<circle class="rim-lit" r="2"/>' : ""}</g>`;
  const small = Array.from({ length: 46 }, () => { const a = next() * Math.PI * 2; const r = Math.sqrt(next()) * 180; return [Math.cos(a) * r, Math.sin(a) * r, 1.6 + next() ** 2 * 6] as const; }).filter(([x, y]) => y > 20 || x > 90 || next() < 0.35);
  const streaks = Array.from({ length: 13 }, (_, i) => { const a = (i / 13) * Math.PI * 2 + next() * 0.25; const long = 34 + next() * 74; const [x, y] = [-22, 132]; return `M${f(x + Math.cos(a - 0.09) * 16)} ${f(y + Math.sin(a - 0.09) * 16)}L${f(x + Math.cos(a) * long)} ${f(y + Math.sin(a) * long)}L${f(x + Math.cos(a + 0.09) * 16)} ${f(y + Math.sin(a + 0.09) * 16)}Z`; }).join("");
  return path("seas", big) + path("seas-2", deep) + path("streak", streaks) + small.map(([x, y, r]) => crater(x, y, r)).join("") + ([[-22, 132, 15], [-66, -22, 11], [-120, -24, 8], [-46, -146, 9], [58, 92, 13], [96, 72, 10], [20, 100, 9], [22, 152, 8], [-70, 108, 11], [128, 42, 8], [12, 10, 7]] as const).map(([x, y, r]) => crater(x, y, r)).join("")
    + path("limb", "M0 -200A200 200 0 0 0 0 200A204 204 0 0 1 0 -200Z");
}

const wave = (x: number, seed: number) => Math.sin(x + seed) * 0.5 + Math.sin(x * 2.17 + seed * 1.9) * 0.3 + Math.sin(x * 4.61 + seed * 3.1) * 0.2;
const cuts = [0, 0.05, 0.3, 0.62, 1];
export const veils = [{ seed: 4.2, low: 215, swing: 60, tall: 190, folds: 40 }, { seed: 1.1, low: 372, swing: 80, tall: 300, folds: 52 }];
export function veil({ seed, low, swing, tall, folds }: (typeof veils)[number], time: number) {
  const next = random(`veil-${seed}`);
  const points = Array.from({ length: folds + 1 }, (_, i) => {
    const t = i / folds;
    const along = t * 5.2;
    const odd = i % 2;
    const x = (t * 1.16 - 0.08) * 1900 + wave(along * 1.4 + time * 0.05, seed) * 85 + (odd ? 11 : 0);
    const foot = low + wave(along * 0.8 - time * 0.035, seed * 2.3) * swing + (odd ? 13 : 0);
    const force = Math.max(0.16, 0.62 + 0.55 * wave(along * 1.3 + time * 0.1, seed * 7.3));
    return { x, foot, high: tall * force * (0.82 + next() * 0.36), jag: [0, next() * 0.02, next() * 0.09, next() * 0.13, 0] };
  });
  return Array.from({ length: 8 }, (_, n) => {
    const [band, side] = [n >> 1, n & 1];
    return points.slice(0, -1).map((a, i) => {
      if (i % 2 !== side) return "";
      const b = points[i + 1];
      const y = (at: typeof a, cut: number) => at.foot - at.high * (cuts[cut] + at.jag[cut]);
      return poly([[a.x, y(a, band)], [b.x, y(b, band)], [b.x, y(b, band + 1)], [a.x, y(a, band + 1)]]);
    }).join("");
  });
}
