type Point = [number, number];
type Bead = [number, number, number];
export type Foot = [number, number, number, number?];

export interface Pose {
  pelvis: Point; chest: Point; arch: number; girth: number;
  head: Point; yaw: number; pitch: number; roll: number; ears: number; eyes: number;
  hindNear: Foot; hindFar: Foot; foreNear: Foot; foreFar: Foot;
  tail: [number, number, number, number]; wrap: number; mouth: number; tuck: number;
}
export interface Drawing { far: string; body: string; head: string; strand: string; tuck: number; folds: string; inner: string; eyes: string; pupils: string; lids: string; nose: string; whiskers: string }

const degree = Math.PI / 180;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const fixed = (value: number) => Math.round(value * 10) / 10;

function smooth(beads: Bead[], steps = 5): Bead[] {
  const at = (i: number) => beads[clamp(i, 0, beads.length - 1)];
  const list: Bead[] = [];
  for (let i = 0; i < beads.length - 1; i++) {
    const [p, q, r, s] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    for (let k = 0; k < steps; k++) {
      const t = k / steps;
      list.push([0, 1, 2].map((axis) => {
        const m = (r[axis] - p[axis]) / 2;
        const n = (s[axis] - q[axis]) / 2;
        return (2 * t ** 3 - 3 * t ** 2 + 1) * q[axis] + (t ** 3 - 2 * t ** 2 + t) * m + (3 * t ** 2 - 2 * t ** 3) * r[axis] + (t ** 3 - t ** 2) * n;
      }) as Bead);
    }
  }
  return [...list, beads[beads.length - 1]];
}

function outline(points: Point[]): string {
  const middle = (a: Point, b: Point) => `${fixed((a[0] + b[0]) / 2)} ${fixed((a[1] + b[1]) / 2)}`;
  const last = points[points.length - 1];
  return `M${middle(last, points[0])}${points.map((point, i) => `Q${fixed(point[0])} ${fixed(point[1])} ${middle(point, points[(i + 1) % points.length])}`).join("")}Z`;
}

type Lens = (bead: Bead, aside?: number) => Bead;

function tube(beads: Bead[]): string {
  const line = smooth(beads);
  const left: Point[] = [];
  const right: Point[] = [];
  let first = 0;
  let last = 0;
  line.forEach(([x, y, r], i) => {
    const a = line[Math.max(0, i - 1)];
    const b = line[Math.min(line.length - 1, i + 1)];
    const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
    if (i === 0) first = angle;
    last = angle;
    left.push([x + Math.sin(angle) * r, y - Math.cos(angle) * r]);
    right.unshift([x - Math.sin(angle) * r, y + Math.cos(angle) * r]);
  });
  const cap = ([x, y, r]: Bead, from: number): Point[] => [-60, -30, 0, 30, 60].map((turn) => [x + Math.cos(from + turn * degree) * r, y + Math.sin(from + turn * degree) * r]);
  return outline([...left, ...cap(line[line.length - 1], last), ...right, ...cap(line[0], first + Math.PI)]);
}

function hull(a: Bead, b: Bead): string {
  const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (far <= Math.abs(a[2] - b[2]) + 0.01) return disc(a[2] > b[2] ? a : b);
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const open = Math.acos((a[2] - b[2]) / far);
  const arc = ([x, y, r]: Bead, from: number, to: number): Point[] => Array.from({ length: 9 }, (_, i) => { const t = mix(from, to, i / 8); return [x + Math.cos(t) * r, y + Math.sin(t) * r]; });
  return outline([...arc(a, angle + open, angle + 2 * Math.PI - open), ...arc(b, angle - open, angle + open)]);
}
const disc = ([x, y, r]: Bead) => outline(Array.from({ length: 12 }, (_, i) => [x + Math.cos(i * 30 * degree) * r, y + Math.sin(i * 30 * degree) * r]));

function bend(from: Point, to: Point, upper: number, lower: number, side: 1 | -1): Point {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const far = clamp(Math.hypot(dx, dy), Math.abs(upper - lower) + 0.5, upper + lower - 0.5);
  const angle = Math.atan2(dy, dx) - side * Math.acos(clamp((upper ** 2 + far ** 2 - lower ** 2) / (2 * upper * far), -1, 1));
  return [from[0] + Math.cos(angle) * upper, from[1] + Math.sin(angle) * upper];
}

const above = ([x, y]: Point, r: number): Point => [x, Math.min(y, -r)];
const bones = { thigh: 33, shank: 35, heel: 21, arm: 27, forearm: 31, hand: 10 };

const limb = (beads: Bead[], from: number, to: number, lens: Lens) => beads.map((bead, i) => lens(bead, mix(from, to, i / (beads.length - 1))));

function hind(hip: Point, foot: Foot, wide: number, lens: Lens): { path: string; knee: Point } {
  const [x, y, lean, aside = wide] = foot;
  const ball: Point = [x, y - 4.2];
  const hock: Point = [ball[0] - Math.sin(lean * degree) * bones.heel, ball[1] - Math.cos(lean * degree) * bones.heel];
  const knee = above(bend(hip, hock, bones.thigh, bones.shank, 1), 10);
  const toe = clamp(1 - Math.max(0, -lean - 20) / 60, 0.2, 1) * 6;
  return {
    knee,
    path: tube(limb([[hip[0] - 2, hip[1] - 3, 15.5], [mix(hip[0], knee[0], 0.55) - 1, mix(hip[1], knee[1], 0.55), 14], [knee[0] - 1, knee[1], 9.5], [mix(knee[0], hock[0], 0.55), mix(knee[1], hock[1], 0.55), 6.6], [hock[0], hock[1], 4.3], [mix(hock[0], ball[0], 0.6), mix(hock[1], ball[1], 0.6), 3.9], [ball[0], ball[1], 4.2], [ball[0] + toe, ball[1] + 0.6, 4]], wide, aside, lens)),
  };
}

function fore(shoulder: Point, foot: Foot, wide: number, lens: Lens): { path: string; elbow: Point } {
  const [x, y, lean, aside = wide] = foot;
  const ball: Point = [x, y - 4.2];
  const wrist: Point = [ball[0] - Math.sin(lean * degree) * bones.hand, ball[1] - Math.cos(lean * degree) * bones.hand];
  const elbow = above(bend(shoulder, wrist, bones.arm, bones.forearm, -1), 7.5);
  const toe = clamp(1 - Math.max(0, -lean) / 70, -0.6, 1) * 5;
  return {
    elbow,
    path: tube(limb([[shoulder[0] - 3, shoulder[1] - 6, 13.5], [mix(shoulder[0], elbow[0], 0.6), mix(shoulder[1], elbow[1], 0.6), 10.5], [elbow[0] + 1, elbow[1], 7.4], [mix(elbow[0], wrist[0], 0.5), mix(elbow[1], wrist[1], 0.5), 5.6], [wrist[0], wrist[1], 4.2], [ball[0], ball[1], 4.5], [ball[0] + toe, ball[1] + 0.4, 4.2]], wide, aside, lens)),
  };
}

export function draw(pose: Pose, heading = 0): Drawing {
  const { pelvis, chest, arch, girth } = pose;
  const [cos, sin] = [Math.cos(heading * degree), Math.sin(heading * degree)];
  const lens: Lens = ([x, y, r], aside = 0) => [x * cos - aside * sin, y + (x * sin + aside * cos) * 0.05, r];
  const flat = (points: Point[]): Point[] => points.map(([x, y]) => lens([x, y, 0]).slice(0, 2) as Point);
  const along = Math.atan2(chest[1] - pelvis[1], chest[0] - pelvis[0]);
  const spine = (part: number, up: number): Point => [
    mix(pelvis[0], chest[0], part) + Math.sin(along) * (up + arch * 4 * part * (1 - part)),
    mix(pelvis[1], chest[1], part) - Math.cos(along) * (up + arch * 4 * part * (1 - part)),
  ];
  const nape: Point = [mix(chest[0], pose.head[0], 0.55) - 1.5, mix(chest[1], pose.head[1], 0.5) - 1];
  const back = [
    [...spine(-0.16, -2), 15.5 * girth], [...spine(0.04, 0), 20.5 * girth], [...spine(0.34, 0), 21.5 * girth], [...spine(0.68, -1), 23 * girth],
    [...spine(0.98, 1), 20.5 * girth], [nape[0], nape[1], 14.5], [pose.head[0], pose.head[1], 12.5],
  ].map((bead) => lens(bead as Bead));
  const trunk = tube(back) + back.slice(1).map(([x, y, r]) => disc([x, y, r * 0.97])).join("");

  const hip = spine(0, 1);
  const shoulder = spine(1, -6);
  const legs = {
    near: [hind(hip, pose.hindNear, 8, lens), fore(shoulder, pose.foreNear, 7, lens)] as const,
    far: [hind(hip, pose.hindFar, -8, lens), fore(shoulder, pose.foreFar, -7, lens)] as const,
  };
  const [front, behind] = cos >= 0 ? [legs.near, legs.far] : [legs.far, legs.near];

  const [start, ...turns] = pose.tail;
  let at: Point = spine(-0.2, 4);
  let angle = along + Math.PI + start * degree;
  const tail: Bead[] = [[...spine(0.05, 4), 7], [...at, 6]];
  for (let i = 0; i < 9; i++) {
    angle += turns[Math.min(2, Math.floor(i / 3))] * degree / 3;
    at = [at[0] + Math.cos(angle) * 8.6, Math.min(-3.6, at[1] + Math.sin(angle) * 8.6)];
    tail.push([...at, 5.4 - i * 0.18]);
  }

  const strand = tube(tail.map((bead) => lens(bead)));
  const head = lens([...pose.head, 0]);
  const [yaw, pitch, roll] = [(heading + pose.yaw * cos) * degree, pose.pitch * degree, pose.roll * degree * cos];
  const see = (...axes: [number, number, number]): [number, number, number] => {
    const [f, u, s] = axes.map((value) => value * 1.09);
    const forward = f * Math.cos(pitch) - u * Math.sin(pitch);
    const up = f * Math.sin(pitch) + u * Math.cos(pitch);
    const x = forward * Math.cos(yaw) - s * Math.sin(yaw);
    return [head[0] + x * Math.cos(roll) + up * Math.sin(roll), head[1] - up * Math.cos(roll) + x * Math.sin(roll), forward * Math.sin(yaw) + s * Math.cos(yaw)];
  };
  const ball = (f: number, u: number, s: number, r: number): Bead => { const [x, y] = see(f, u, s); return [x, y, r * 1.09]; };
  const skull = ball(0, 0, 0, 16.2);
  const ear = (side: 1 | -1) => {
    const base = ball(-1.5, 7.5, side * 8.6, 8.2);
    const tip = ball(-2 - pose.ears * 9, 27 - pose.ears * 9, side * (15.5 + pose.ears * 4), 1.1);
    const open = clamp(Math.sin(yaw) * 0.9 + side * Math.cos(yaw) * 0.45, 0, 1);
    const cup: Point[] = [[base[0] - 4.4 * open, base[1] - 1.5], [mix(base[0], tip[0], 0.8), mix(base[1], tip[1], 0.78)], [base[0] + 4.4 * open, base[1] - 1.5]];
    return { path: hull(base, tip), inner: open > 0.25 ? `M${cup.map(([x, y]) => `${fixed(x)} ${fixed(y)}`).join("L")}Z` : "" };
  };
  const near = ear(1);
  const far = ear(-1);
  const face = [disc(skull), hull(ball(3, -2.4, 6, 10.4), ball(12.8, -5, 1.9, 6.2)), hull(ball(3, -2.4, -6, 10.4), ball(12.8, -5, -1.9, 6.2)), hull(ball(4, -7, 0, 7), ball(11, -8.6 - pose.mouth * 5, 0, 4))].join("");

  let eyes = "";
  let pupils = "";
  let lids = "";
  for (const side of [1, -1]) {
    const facing = 0.86 * Math.sin(yaw) * Math.cos(pitch * 0.5) + side * 0.52 * Math.cos(yaw);
    if (facing < 0.14) continue;
    const [x, y] = see(12.4, 2.4, side * 7);
    const wide = 4.6 * Math.min(1, facing * 1.25);
    const tilt = roll + side * -0.16 * Math.sin(yaw) - pitch * Math.cos(yaw);
    const spot = (dx: number, dy: number) => `${fixed(x + dx * Math.cos(tilt) - dy * Math.sin(tilt))} ${fixed(y + dx * Math.sin(tilt) + dy * Math.cos(tilt))}`;
    const tall = 4.3 * pose.eyes;
    if (pose.eyes > 0.16) {
      eyes += `M${spot(-wide, 0.4)}C${spot(-wide * 0.5, -tall)} ${spot(wide * 0.6, -tall)} ${spot(wide, -0.4)}C${spot(wide * 0.5, tall * 0.85)} ${spot(-wide * 0.5, tall * 0.9)} ${spot(-wide, 0.4)}Z`;
      const slit = wide * 0.27;
      const high = tall * 0.66;
      pupils += `M${spot(0, -high)}Q${spot(slit * 1.7, 0)} ${spot(0, high)}Q${spot(-slit * 1.7, 0)} ${spot(0, -high)}Z`;
    } else lids += `M${spot(-wide, -0.4)}Q${spot(0, 2.4)} ${spot(wide, -0.6)}`;
  }

  const [nx, ny, nz] = see(19.2, -3.2, 0);
  const wing = 1 + 0.9 * Math.max(0, Math.sin(yaw));
  const nose = nz > -2 ? `M${fixed(nx - wing)} ${fixed(ny - 1)}L${fixed(nx + wing)} ${fixed(ny - 1)}L${fixed(nx)} ${fixed(ny + 1.2)}Z` : "";
  const whiskers = [1, -1].flatMap((side) => Math.sin(yaw) * 0.6 + side * Math.cos(yaw) < 0.05 ? [] : [3, 0, -3].map((lift) => {
    const [ax, ay] = see(13.5, -5 + lift * 0.4, side * 5);
    const [bx, by] = see(11, -4.5 + lift * 1.5, side * 15);
    const [cx, cy] = see(5, -7 + lift * 2.4, side * 24);
    return `M${fixed(ax)} ${fixed(ay)}Q${fixed(bx)} ${fixed(by)} ${fixed(cx)} ${fixed(cy)}`;
  })).join("");

  const line = (points: Point[]) => { const [a, b, c] = flat(points); return `M${fixed(a[0])} ${fixed(a[1])}Q${fixed(b[0])} ${fixed(b[1])} ${fixed(c[0])} ${fixed(c[1])}`; };
  const [{ knee }, { elbow }] = front;
  const folds = Math.abs(cos) < 0.6 ? "" : line([[hip[0] + 13, hip[1] - 9], [mix(hip[0], knee[0], 0.45) + 17, mix(hip[1], knee[1], 0.45)], [knee[0] + 8, knee[1] - 4]])
    + line([[elbow[0] - 6, elbow[1] - 13], [elbow[0] - 9, elbow[1] - 5], [elbow[0] - 5.5, elbow[1] + 1]]);
  const wrapped = pose.wrap > 0.5;
  const curl = wrapped ? tube(tail.slice(3).map(([x, y, r], i) => lens([x, y, i === 0 ? r * 0.7 : r], 13))) : "";
  return {
    far: behind[0].path + behind[1].path + (wrapped ? "" : strand),
    body: trunk + front[0].path + front[1].path,
    head: face + near.path + far.path,
    strand: curl,
    tuck: fixed(pose.tuck),
    folds, inner: near.inner + far.inner, eyes, pupils, lids, nose, whiskers,
  };
}

const base: Pose = {
  pelvis: [-42, -70], chest: [40, -70], arch: 3, girth: 1, head: [70, -96], yaw: 14, pitch: -4, roll: 0, ears: 0, eyes: 0.85,
  hindNear: [-50, 0, 6], hindFar: [-38, 0, 2], foreNear: [40, 0, 6], foreFar: [50, 0, 6], tail: [-22, -14, -22, 34], wrap: 0, mouth: 0, tuck: 0,
};
const pose = (change: Partial<Pose>): Pose => ({ ...base, ...change });

const seated: Partial<Pose> = { pelvis: [-22, -24], chest: [12, -69], arch: 5, head: [27, -105], yaw: 34, hindNear: [8, 0, 80], hindFar: [14, 0, 80], foreNear: [23, 0, 3], foreFar: [31, 0, 4], tail: [-34, -56, -64, -14], wrap: 1 };

export const poses = {
  stand: base,
  stroll: pose({ pelvis: [-42, -68], chest: [40, -66], head: [73, -88], yaw: 8, pitch: -6, tail: [-26, -10, -10, 30] }),
  proud: pose({ pelvis: [-42, -68], chest: [40, -67], head: [71, -95], yaw: 10, pitch: 0, tail: [48, 6, -4, -32] }),
  sniff: pose({ pelvis: [-42, -68], chest: [36, -58], arch: 5, head: [70, -34], yaw: 16, pitch: -34, tail: [-30, -8, -8, 26] }),
  squat: pose({ pelvis: [-34, -47], chest: [26, -69], arch: 6, head: [48, -102], yaw: 18, hindNear: [-16, 0, 44], hindFar: [-8, 0, 44], foreNear: [31, 0, 4], foreFar: [40, 0, 4], tail: [-30, -30, -30, 10] }),
  rise: pose({ pelvis: [-31, -45], chest: [31, -62], arch: 7, head: [62, -86], yaw: 12, pitch: -4, hindNear: [-22, 0, 34], hindFar: [-13, 0, 34], foreNear: [36, 0, 8], foreFar: [44, 0, 8], tail: [-26, -24, -20, 20] }),
  sit: pose(seated),
  watch: pose({ ...seated, head: [23, -106], yaw: 82, roll: 5 }),
  fold: pose({ pelvis: [-27, -23], chest: [18, -47], arch: 6, head: [40, -79], yaw: 30, pitch: -6, hindNear: [4, 0, 82], hindFar: [10, 0, 82], foreNear: [44, 0, 40], foreFar: [36, 0, 40], tail: [-14, -40, -36, 6] }),
  lie: pose({ pelvis: [-32, -21], chest: [22, -30], arch: 4, head: [44, -62], yaw: 44, hindNear: [2, 0, 84], hindFar: [8, 0, 84], foreNear: [60, 0, 72], foreFar: [52, 0, 72], tail: [6, -26, -14, 22] }),
  loaf: pose({ pelvis: [-26, -23], chest: [18, -25], arch: 9, girth: 1.06, head: [38, -53], yaw: 60, eyes: 0.45, hindNear: [-2, 0, 84], hindFar: [2, 0, 84], foreNear: [32, 0, 70], foreFar: [26, 0, 70], tail: [-30, -46, -58, -20], wrap: 1 }),
  sleep: pose({ pelvis: [-21, -22], chest: [16, -22], arch: 11, girth: 1.02, head: [31, -17], yaw: 38, pitch: -14, roll: 8, tuck: 1, eyes: 0, ears: 0.15, hindNear: [2, 0, 84], hindFar: [6, 0, 84], foreNear: [36, 0, 70], foreFar: [30, 0, 70], tail: [-10, -74, -62, -14], wrap: 1 }),
  flop: pose({ pelvis: [-38, -20], chest: [24, -21], arch: 5, girth: 1.03, head: [57, -19], yaw: 58, pitch: -16, roll: 13, tuck: 0.9, eyes: 0, ears: 0.1, hindNear: [-6, 0, 84], hindFar: [0, 0, 84], foreNear: [72, 0, 76], foreFar: [64, 0, 76], tail: [8, -10, -8, 14] }),
  bow: pose({ pelvis: [-40, -73], chest: [20, -34], arch: -9, head: [46, -46], yaw: 10, pitch: 16, eyes: 0.2, ears: 0.35, hindNear: [-48, 0, 2], hindFar: [-37, 0, -2], foreNear: [70, 0, 66], foreFar: [61, 0, 66], tail: [44, 22, 30, -46] }),
  reach: pose({ pelvis: [-30, -64], chest: [54, -72], arch: 6, head: [86, -96], yaw: 8, pitch: 8, eyes: 0.35, hindNear: [-70, 0, -30], hindFar: [-46, 0, -10], foreNear: [46, 0, 0], foreFar: [57, 0, 4], tail: [-10, -10, -16, 20] }),
  lick: pose({ ...seated, pelvis: [-22, -25], chest: [12, -64], arch: 7, head: [30, -92], yaw: 40, pitch: -28, eyes: 0.1, mouth: 0.4, tuck: 0.6, foreNear: [47, -72, 160], foreFar: [27, 0, 3] }),
  rub: pose({ ...seated, pelvis: [-22, -25], chest: [12, -65], arch: 7, head: [27, -96], yaw: 50, pitch: -20, roll: 10, eyes: 0, foreNear: [40, -94, 158], foreFar: [27, 0, 3] }),
  bib: pose({ ...seated, chest: [11, -66], arch: 8, head: [27, -86], yaw: 62, pitch: -62, eyes: 0, tuck: 0.8 }),
  scratch: pose({ ...seated, pelvis: [-20, -25], chest: [13, -61], arch: 9, head: [24, -88], yaw: 58, pitch: -10, roll: -26, eyes: 0, ears: 0.35, hindNear: [45, -72, 6], hindFar: [12, 0, 80], foreNear: [20, 0, 3], foreFar: [32, 0, 6], tail: [4, -26, -20, 14], wrap: 0 }),
  paw: pose({ ...seated, chest: [14, -68], head: [32, -102], yaw: 26, pitch: 10, foreNear: [54, -62, 40], foreFar: [29, 0, 3] }),
} satisfies Record<string, Pose>;
export type PoseName = keyof typeof poses;

export function frame(drawing: Drawing, margin = 4): string {
  const xs: number[] = [];
  const ys: number[] = [];
  for (const path of [drawing.far, drawing.body, drawing.head, drawing.strand]) {
    (path.match(/-?[\d.]+/g) ?? []).forEach((value, i) => (i % 2 ? ys : xs).push(Number(value)));
  }
  const [left, top] = [Math.min(...xs) - margin, Math.min(...ys) - margin];
  return [left, top, Math.max(...xs) + margin - left, Math.max(...ys) + margin - top].map(fixed).join(" ");
}
