type Point = [number, number];
type Bead = [number, number, number];
export type Foot = [number, number, number, number?];

export interface Pose {
  pelvis: Point;
  chest: Point;
  arch: number;
  girth: number;
  head: Point;
  yaw: number;
  pitch: number;
  roll: number;
  ears: number;
  eyes: number;
  hindNear: Foot;
  hindFar: Foot;
  foreNear: Foot;
  foreFar: Foot;
  tail: [number, number, number, number];
  wrap: number;
  mouth: number;
  tuck: number;
}
export interface Drawing {
  far: string;
  body: string;
  head: string;
  strand: string;
  sheen: string;
  shade: string;
  folds: string;
  inner: string;
  liner: string;
  eyes: string;
  glow: string;
  pupils: string;
  shine: string;
  lids: string;
  muzzle: string;
  nose: string;
  mouth: string;
  whiskers: string;
}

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
      list.push(
        [0, 1, 2].map((axis) => {
          const m = (r[axis] - p[axis]) / 2;
          const n = (s[axis] - q[axis]) / 2;
          return (
            (2 * t ** 3 - 3 * t ** 2 + 1) * q[axis] +
            (t ** 3 - 2 * t ** 2 + t) * m +
            (3 * t ** 2 - 2 * t ** 3) * r[axis] +
            (t ** 3 - t ** 2) * n
          );
        }) as Bead,
      );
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
  const cap = ([x, y, r]: Bead, from: number): Point[] =>
    [-60, -30, 0, 30, 60].map((turn) => [
      x + Math.cos(from + turn * degree) * r,
      y + Math.sin(from + turn * degree) * r,
    ]);
  return outline([...left, ...cap(line[line.length - 1], last), ...right, ...cap(line[0], first + Math.PI)]);
}

function hull(a: Bead, b: Bead): string {
  const far = Math.hypot(b[0] - a[0], b[1] - a[1]);
  if (far <= Math.abs(a[2] - b[2]) + 0.01) return disc(a[2] > b[2] ? a : b);
  const angle = Math.atan2(b[1] - a[1], b[0] - a[0]);
  const open = Math.acos((a[2] - b[2]) / far);
  const arc = ([x, y, r]: Bead, from: number, to: number): Point[] =>
    Array.from({ length: 9 }, (_, i) => {
      const t = mix(from, to, i / 8);
      return [x + Math.cos(t) * r, y + Math.sin(t) * r];
    });
  return outline([
    ...arc(a, angle + open, angle + 2 * Math.PI - open),
    ...arc(b, angle - open, angle + open),
  ]);
}
const disc = ([x, y, r]: Bead) =>
  outline(
    Array.from({ length: 12 }, (_, i) => [
      x + Math.cos(i * 30 * degree) * r,
      y + Math.sin(i * 30 * degree) * r,
    ]),
  );

function bend(from: Point, to: Point, upper: number, lower: number, side: 1 | -1): Point {
  const dx = to[0] - from[0];
  const dy = to[1] - from[1];
  const far = clamp(Math.hypot(dx, dy), Math.abs(upper - lower) + 0.5, upper + lower - 0.5);
  const angle =
    Math.atan2(dy, dx) -
    side * Math.acos(clamp((upper ** 2 + far ** 2 - lower ** 2) / (2 * upper * far), -1, 1));
  return [from[0] + Math.cos(angle) * upper, from[1] + Math.sin(angle) * upper];
}

const above = ([x, y]: Point, r: number): Point => [x, Math.min(y, -r)];
const bones = { thigh: 31, shank: 33, heel: 21, arm: 26, forearm: 29, hand: 10 };

const limb = (beads: Bead[], from: number, to: number, lens: Lens) =>
  beads.map((bead, i) => lens(bead, mix(from, to, i / (beads.length - 1))));

const claws = (ball: Point, toe: number, aside: number, lens: Lens) =>
  [0.75, 1.35]
    .map((part) => {
      const [x, y] = lens([ball[0] + toe * part, ball[1] + 1.4, 0], aside);
      return `M${fixed(x)} ${fixed(y - 1.6)}Q${fixed(x + 0.9)} ${fixed(y + 0.6)} ${fixed(x + 0.3)} ${fixed(y + 2.4)}`;
    })
    .join("");

function hind(hip: Point, foot: Foot, wide: number, lens: Lens): { path: string; knee: Point; toes: string } {
  const [x, y, lean, aside = wide] = foot;
  const ball: Point = [x, y - 4.2];
  const hock: Point = [
    ball[0] - Math.sin(lean * degree) * bones.heel,
    ball[1] - Math.cos(lean * degree) * bones.heel,
  ];
  const knee = above(bend(hip, hock, bones.thigh, bones.shank, 1), 10);
  const toe = clamp(1 - Math.max(0, -lean - 20) / 60, 0.2, 1) * 6;
  return {
    knee,
    toes: claws(ball, toe, aside, lens),
    path: tube(
      limb(
        [
          [hip[0] - 1, hip[1] - 2, 17],
          [mix(hip[0], knee[0], 0.5), mix(hip[1], knee[1], 0.5), 15.5],
          [knee[0] - 1.5, knee[1] - 1, 10.5],
          [mix(knee[0], hock[0], 0.5), mix(knee[1], hock[1], 0.5), 7],
          [mix(knee[0], hock[0], 0.86), mix(knee[1], hock[1], 0.86), 4.7],
          [hock[0], hock[1], 4.4],
          [mix(hock[0], ball[0], 0.55), mix(hock[1], ball[1], 0.55), 3.9],
          [ball[0] - 0.5, ball[1] - 0.4, 4.5],
          [ball[0] + toe * 0.7, ball[1] + 0.1, 4.7],
          [ball[0] + toe * 1.25, ball[1] + 0.8, 3.7],
        ],
        wide,
        aside,
        lens,
      ),
    ),
  };
}

function fore(
  shoulder: Point,
  foot: Foot,
  wide: number,
  lens: Lens,
): { path: string; elbow: Point; toes: string } {
  const [x, y, lean, aside = wide] = foot;
  const ball: Point = [x, y - 4.2];
  const wrist: Point = [
    ball[0] - Math.sin(lean * degree) * bones.hand,
    ball[1] - Math.cos(lean * degree) * bones.hand,
  ];
  const elbow = above(bend(shoulder, wrist, bones.arm, bones.forearm, -1), 7.5);
  const toe = clamp(1 - Math.max(0, -lean) / 70, -0.6, 1) * 5;
  return {
    elbow,
    toes: claws(ball, toe, aside, lens),
    path: tube(
      limb(
        [
          [shoulder[0] - 4, shoulder[1] - 5, 15],
          [mix(shoulder[0], elbow[0], 0.6), mix(shoulder[1], elbow[1], 0.6), 11.5],
          [elbow[0] + 0.5, elbow[1], 8],
          [mix(elbow[0], wrist[0], 0.45), mix(elbow[1], wrist[1], 0.45), 6.1],
          [wrist[0], wrist[1], 4.5],
          [ball[0] - 0.4, ball[1] - 0.3, 4.7],
          [ball[0] + toe * 0.7, ball[1] + 0.1, 4.9],
          [ball[0] + toe * 1.3, ball[1] + 0.8, 3.7],
        ],
        wide,
        aside,
        lens,
      ),
    ),
  };
}

export function draw(pose: Pose, heading = 0, dark = 0): Drawing {
  const { pelvis, chest, arch, girth } = pose;
  const [cos, sin] = [Math.cos(heading * degree), Math.sin(heading * degree)];
  const lens: Lens = ([x, y, r], aside = 0) => [x * cos - aside * sin, y + (x * sin + aside * cos) * 0.05, r];
  const flat = (points: Point[]): Point[] => points.map(([x, y]) => lens([x, y, 0]).slice(0, 2) as Point);
  const along = Math.atan2(chest[1] - pelvis[1], chest[0] - pelvis[0]);
  const spine = (part: number, up: number): Point => [
    mix(pelvis[0], chest[0], part) + Math.sin(along) * (up + arch * 4 * part * (1 - part)),
    mix(pelvis[1], chest[1], part) - Math.cos(along) * (up + arch * 4 * part * (1 - part)),
  ];
  const neck = (part: number, back: number): Point => [
    mix(chest[0], pose.head[0], part) - back,
    mix(chest[1], pose.head[1], part),
  ];
  const back = [
    [...spine(-0.17, -3), 15 * girth],
    [...spine(0.03, 0), 20.5 * girth],
    [...spine(0.33, -1), 21 * girth],
    [...spine(0.66, -2), 23 * girth],
    [...spine(0.96, 0), 21.5 * girth],
    [...neck(0.34, 4), 18.5],
    [...neck(0.7, 3), 15.5],
    [pose.head[0] - 1, pose.head[1], 13.5],
  ].map((bead) => lens(bead as Bead));
  const trunk =
    tube(back) +
    back
      .slice(1)
      .map(([x, y, r]) => disc([x, y, r * 0.97]))
      .join("");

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
  const tail: Bead[] = [
    [...spine(0.05, 4), 7.5],
    [...at, 6.4],
  ];
  for (let i = 0; i < 9; i++) {
    angle += (turns[Math.min(2, Math.floor(i / 3))] * degree) / 3;
    at = [at[0] + Math.cos(angle) * 8.6, Math.min(-3.6, at[1] + Math.sin(angle) * 8.6)];
    tail.push([...at, 5.6 - i * 0.12 - Math.max(0, i - 6) * 0.5]);
  }

  const strand = tube(tail.map((bead) => lens(bead)));
  const head = lens([...pose.head, 0]);
  const [yaw, pitch, roll] = [
    (heading + pose.yaw * cos) * degree,
    pose.pitch * degree,
    pose.roll * degree * cos,
  ];
  const see = (...axes: [number, number, number]): [number, number, number] => {
    const [f, u, s] = axes.map((value) => value * 1.09);
    const forward = f * Math.cos(pitch) - u * Math.sin(pitch);
    const up = f * Math.sin(pitch) + u * Math.cos(pitch);
    const x = forward * Math.cos(yaw) - s * Math.sin(yaw);
    return [
      head[0] + x * Math.cos(roll) + up * Math.sin(roll),
      head[1] - up * Math.cos(roll) + x * Math.sin(roll),
      forward * Math.sin(yaw) + s * Math.cos(yaw),
    ];
  };
  const ball = (f: number, u: number, s: number, r: number): Bead => {
    const [x, y] = see(f, u, s);
    return [x, y, r * 1.09];
  };
  const facing = Math.sin(yaw);
  const ear = (side: 1 | -1) => {
    const low = ball(-2.5, 7, side * 8.6, 8);
    const mid = ball(-2.6 - pose.ears * 5, 16.5 - pose.ears * 4, side * (12.6 + pose.ears * 3), 5);
    const tip = ball(-1.6 - pose.ears * 10, 28 - pose.ears * 11, side * (15.8 + pose.ears * 5), 0.9);
    const open = clamp(facing * 0.95 + side * Math.cos(yaw) * 0.5, 0, 1);
    const [a, b, c] = [
      see(3, 9, side * 4.6),
      see(1.4, 7.4, side * 13.6),
      see(0.4 - pose.ears * 10, 24.6 - pose.ears * 10, side * (15 + pose.ears * 5)),
    ];
    const [m, n] = [see(1.4, 17.5, side * 7.6), see(-0.4, 16, side * 16.6)];
    return {
      path: hull(low, mid) + hull(mid, tip),
      inner:
        open > 0.3
          ? `M${fixed(a[0])} ${fixed(a[1])}Q${fixed(m[0])} ${fixed(m[1])} ${fixed(c[0])} ${fixed(c[1])}Q${fixed(n[0])} ${fixed(n[1])} ${fixed(b[0])} ${fixed(b[1])}Q${fixed((a[0] + b[0]) / 2)} ${fixed((a[1] + b[1]) / 2 - 3)} ${fixed(a[0])} ${fixed(a[1])}Z`
          : "",
    };
  };
  const near = ear(1);
  const far = ear(-1);
  const jaw = pose.mouth * 5;
  const face = [
    disc(ball(-0.5, 0.6, 0, 16)),
    hull(ball(0, 1, 0, 15.4), ball(5, 1, 0, 12.6)),
    hull(ball(0.5, -2.5, 6.4, 10.6), ball(6, -5, 5, 8.4)),
    hull(ball(0.5, -2.5, -6.4, 10.6), ball(6, -5, -5, 8.4)),
    hull(ball(7, 1, 0, 9), ball(15.4, -3.2, 0, 4)),
    hull(ball(7, -4.6, 3.6, 7.2), ball(14.2, -5.8, 2.6, 4.9)),
    hull(ball(7, -4.6, -3.6, 7.2), ball(14.2, -5.8, -2.6, 4.9)),
    hull(ball(3, -7, 0, 7.4), ball(12, -9.6 - jaw, 0, 3.6)),
  ].join("");
  const pads =
    [1, -1]
      .filter((side) => facing + side * Math.cos(yaw) * 0.55 > 0.1)
      .map((side) => disc(ball(15, -6, side * 3.3, 3.9)))
      .join("") + (facing > -0.2 ? disc(ball(13, -10.2 - jaw, 0, 2.8)) : "");

  let [liner, eyes, glow, pupils, shine, lids] = ["", "", "", "", "", ""];
  for (const side of [1, -1]) {
    const toward = 0.86 * facing * Math.cos(pitch * 0.5) + side * 0.52 * Math.cos(yaw);
    if (toward < 0.14) continue;
    const [x, y] = see(12, 2.2, side * 7.3);
    const wide = 5.3 * Math.min(1, toward * 1.3);
    const tilt = roll + side * -0.2 * facing - pitch * Math.cos(yaw);
    const spot = (dx: number, dy: number) =>
      `${fixed(x + dx * Math.cos(tilt) - dy * Math.sin(tilt))} ${fixed(y + dx * Math.sin(tilt) + dy * Math.cos(tilt))}`;
    const almond = (w: number, up: number, down: number) =>
      `M${spot(-w, 0.5)}C${spot(-w * 0.62, -up)} ${spot(w * 0.5, -up * 1.1)} ${spot(w, -0.6)}C${spot(w * 0.66, down)} ${spot(-w * 0.5, down * 1.1)} ${spot(-w, 0.5)}Z`;
    const tall = 5.2 * pose.eyes;
    if (pose.eyes > 0.16) {
      liner += almond(wide + 1.5, tall + 1.6, tall + 1);
      eyes += almond(wide, tall, tall * 0.94);
      glow += `M${spot(-wide * 0.72, tall * 0.2)}Q${spot(0, tall * 0.34)} ${spot(wide * 0.72, tall * 0.02)}Q${spot(wide * 0.3, tall * 0.7)} ${spot(-wide * 0.1, tall * 0.68)}Q${spot(-wide * 0.5, tall * 0.62)} ${spot(-wide * 0.72, tall * 0.2)}Z`;
      const high = tall * 0.68;
      const slit = Math.min(wide * 0.62, wide * mix(0.24, 0.62, dark));
      pupils += `M${spot(0, -high)}C${spot(slit * 1.3, -high * 0.5)} ${spot(slit * 1.3, high * 0.5)} ${spot(0, high)}C${spot(-slit * 1.3, high * 0.5)} ${spot(-slit * 1.3, -high * 0.5)} ${spot(0, -high)}Z`;
      if (pose.eyes > 0.5) {
        const [cx, cy] = spot(-wide * 0.3, -tall * 0.36)
          .split(" ")
          .map(Number);
        shine += disc([cx, cy, 1.05]);
      }
    } else lids += `M${spot(-wide, -0.6)}Q${spot(-wide * 0.1, 3)} ${spot(wide, -0.9)}`;
  }

  const [nx, ny, nz] = see(19.2, -3, 0);
  const wing = 1.1 + 1.2 * Math.max(0, facing);
  const nose =
    nz > -3
      ? `M${fixed(nx - wing)} ${fixed(ny - 1.1)}Q${fixed(nx)} ${fixed(ny - 1.9)} ${fixed(nx + wing)} ${fixed(ny - 1.1)}Q${fixed(nx + wing * 0.6)} ${fixed(ny + 0.7)} ${fixed(nx)} ${fixed(ny + 1.4)}Q${fixed(nx - wing * 0.6)} ${fixed(ny + 0.7)} ${fixed(nx - wing)} ${fixed(ny - 1.1)}Z`
      : "";
  const smile = [1, -1]
    .filter((side) => facing + side * Math.cos(yaw) * 0.55 > 0.1)
    .map((side) => {
      const [a, b, c] = [see(18.6, -5, 0), see(17, -8.6, side * 2.4), see(13.2, -8, side * 5.6)];
      return `M${fixed(a[0])} ${fixed(a[1])}Q${fixed(b[0])} ${fixed(b[1])} ${fixed(c[0])} ${fixed(c[1])}`;
    })
    .join("");
  const whiskers = [1, -1]
    .flatMap((side) =>
      facing * 0.6 + side * Math.cos(yaw) < 0.05
        ? []
        : [3, 0, -3].map((lift) => {
            const [ax, ay] = see(14.4, -5.6 + lift * 0.45, side * 5.6);
            const [bx, by] = see(11, -4 + lift * 1.6, side * 16);
            const [cx, cy] = see(4, -8 + lift * 2.6, side * 27);
            return `M${fixed(ax)} ${fixed(ay)}Q${fixed(bx)} ${fixed(by)} ${fixed(cx)} ${fixed(cy)}`;
          }),
    )
    .join("");

  const line = (points: Point[]) => {
    const [a, b, c] = flat(points);
    return `M${fixed(a[0])} ${fixed(a[1])}Q${fixed(b[0])} ${fixed(b[1])} ${fixed(c[0])} ${fixed(c[1])}`;
  };
  const [{ knee }, { elbow }] = front;
  const show = Math.abs(cos) > 0.5;
  const petal = (points: Point[]) => {
    const [a, b, c, d] = flat(points).map(([x, y]) => `${fixed(x)} ${fixed(y)}`);
    return `M${a}Q${b} ${c}Q${d} ${a}Z`;
  };
  const folds =
    (show
      ? line([
          [hip[0] + 15, hip[1] - 6],
          [mix(hip[0], knee[0], 0.45) + 18, mix(hip[1], knee[1], 0.45) + 1],
          [knee[0] + 9.5, knee[1] - 2],
        ]) +
        line([
          [elbow[0] - 8, elbow[1] - 14],
          [elbow[0] - 10.5, elbow[1] - 5],
          [elbow[0] - 6.5, elbow[1] + 2],
        ])
      : line([
          [chest[0], -30],
          [chest[0] + 1, -18],
          [chest[0], -6],
        ])) +
    front[0].toes +
    front[1].toes;
  const sheen = show
    ? petal([
        [hip[0] - 9, hip[1] - 11],
        [hip[0] + 8, hip[1] - 19],
        [mix(hip[0], knee[0], 0.8) + 9, mix(hip[1], knee[1], 0.7)],
        [hip[0] + 2, hip[1] - 8],
      ]) +
      petal([
        [shoulder[0] - 9, shoulder[1] - 15],
        [shoulder[0] + 6, shoulder[1] - 13],
        [mix(shoulder[0], elbow[0], 0.7) + 5, mix(shoulder[1], elbow[1], 0.7)],
        [shoulder[0] - 3, shoulder[1] - 6],
      ])
    : "";
  const belly = [0.12, 0.4, 0.7, 0.92].map((part) => {
    const [x, y] = spine(part, 0);
    return [x, y] as Point;
  });
  const shade = show
    ? (() => {
        const low = flat(belly.map(([x, y], i) => [x, y + [17, 20, 21, 17][i] * girth]));
        const high = flat(belly.map(([x, y], i) => [x, y + [15, 11, 11, 14][i] * girth]));
        return `M${low[0].map(fixed).join(" ")}C${low[1].map(fixed).join(" ")} ${low[2].map(fixed).join(" ")} ${low[3].map(fixed).join(" ")}C${high[2].map(fixed).join(" ")} ${high[1].map(fixed).join(" ")} ${low[0].map(fixed).join(" ")}Z`;
      })()
    : "";
  const wrapped = pose.wrap > 0.5;
  const curl = wrapped
    ? tube(tail.slice(3).map(([x, y, r], i) => lens([x, y, r * Math.min(1, 0.3 + i * 0.27)], 13)))
    : "";
  return {
    far: behind[0].path + behind[1].path + (wrapped ? "" : strand),
    body: trunk + front[0].path + front[1].path,
    head: face + near.path + far.path,
    strand: curl,
    sheen,
    shade,
    folds,
    inner: near.inner + far.inner,
    liner,
    eyes,
    glow,
    pupils,
    shine,
    lids,
    muzzle: pads,
    nose,
    mouth: smile,
    whiskers,
  };
}

const base: Pose = {
  pelvis: [-42, -70],
  chest: [40, -70],
  arch: 3,
  girth: 1,
  head: [70, -96],
  yaw: 14,
  pitch: -4,
  roll: 0,
  ears: 0,
  eyes: 0.85,
  hindNear: [-50, 0, 6],
  hindFar: [-38, 0, 2],
  foreNear: [40, 0, 6],
  foreFar: [50, 0, 6],
  tail: [-22, -14, -22, 34],
  wrap: 0,
  mouth: 0,
  tuck: 0,
};
const pose = (change: Partial<Pose>): Pose => ({ ...base, ...change });

const seated: Partial<Pose> = {
  pelvis: [-22, -24],
  chest: [12, -69],
  arch: 5,
  head: [27, -105],
  yaw: 34,
  hindNear: [8, 0, 80],
  hindFar: [14, 0, 80],
  foreNear: [23, 0, 3],
  foreFar: [31, 0, 4],
  tail: [-34, -56, -64, -14],
  wrap: 1,
};

export const poses = {
  stand: base,
  stroll: pose({
    pelvis: [-42, -68],
    chest: [40, -66],
    head: [73, -88],
    yaw: 8,
    pitch: -6,
    tail: [-26, -10, -10, 30],
  }),
  proud: pose({
    pelvis: [-42, -68],
    chest: [40, -67],
    head: [71, -95],
    yaw: 10,
    pitch: 0,
    tail: [48, 6, -4, -32],
  }),
  sniff: pose({
    pelvis: [-42, -68],
    chest: [36, -58],
    arch: 5,
    head: [70, -34],
    yaw: 16,
    pitch: -34,
    tail: [-30, -8, -8, 26],
  }),
  squat: pose({
    pelvis: [-34, -47],
    chest: [26, -69],
    arch: 6,
    head: [48, -102],
    yaw: 18,
    hindNear: [-16, 0, 44],
    hindFar: [-8, 0, 44],
    foreNear: [31, 0, 4],
    foreFar: [40, 0, 4],
    tail: [-30, -30, -30, 10],
  }),
  rise: pose({
    pelvis: [-31, -45],
    chest: [31, -62],
    arch: 7,
    head: [62, -86],
    yaw: 12,
    pitch: -4,
    hindNear: [-22, 0, 34],
    hindFar: [-13, 0, 34],
    foreNear: [36, 0, 8],
    foreFar: [44, 0, 8],
    tail: [-26, -24, -20, 20],
  }),
  sit: pose(seated),
  watch: pose({ ...seated, head: [23, -106], yaw: 82, roll: 5 }),
  fold: pose({
    pelvis: [-27, -23],
    chest: [18, -47],
    arch: 6,
    head: [40, -79],
    yaw: 30,
    pitch: -6,
    hindNear: [4, 0, 82],
    hindFar: [10, 0, 82],
    foreNear: [44, 0, 40],
    foreFar: [36, 0, 40],
    tail: [-14, -40, -36, 6],
  }),
  lie: pose({
    pelvis: [-32, -21],
    chest: [22, -30],
    arch: 4,
    head: [44, -62],
    yaw: 44,
    hindNear: [2, 0, 84],
    hindFar: [8, 0, 84],
    foreNear: [60, 0, 72],
    foreFar: [52, 0, 72],
    tail: [6, -26, -14, 22],
  }),
  loaf: pose({
    pelvis: [-26, -23],
    chest: [18, -25],
    arch: 9,
    girth: 1.06,
    head: [38, -53],
    yaw: 60,
    eyes: 0.45,
    hindNear: [-2, 0, 84],
    hindFar: [2, 0, 84],
    foreNear: [32, 0, 70],
    foreFar: [26, 0, 70],
    tail: [-30, -46, -58, -20],
    wrap: 1,
  }),
  sleep: pose({
    pelvis: [-21, -22],
    chest: [16, -22],
    arch: 11,
    girth: 1.02,
    head: [31, -17],
    yaw: 38,
    pitch: -14,
    roll: 8,
    tuck: 1,
    eyes: 0,
    ears: 0.15,
    hindNear: [2, 0, 84],
    hindFar: [6, 0, 84],
    foreNear: [36, 0, 70],
    foreFar: [30, 0, 70],
    tail: [-10, -74, -62, -14],
    wrap: 1,
  }),
  flop: pose({
    pelvis: [-38, -20],
    chest: [24, -21],
    arch: 5,
    girth: 1.03,
    head: [57, -19],
    yaw: 58,
    pitch: -16,
    roll: 13,
    tuck: 0.9,
    eyes: 0,
    ears: 0.1,
    hindNear: [-6, 0, 84],
    hindFar: [0, 0, 84],
    foreNear: [72, 0, 76],
    foreFar: [64, 0, 76],
    tail: [8, -10, -8, 14],
  }),
  bow: pose({
    pelvis: [-40, -73],
    chest: [20, -34],
    arch: -9,
    head: [46, -46],
    yaw: 10,
    pitch: 16,
    eyes: 0.2,
    ears: 0.35,
    hindNear: [-48, 0, 2],
    hindFar: [-37, 0, -2],
    foreNear: [70, 0, 66],
    foreFar: [61, 0, 66],
    tail: [44, 22, 30, -46],
  }),
  extend: pose({
    pelvis: [-30, -64],
    chest: [54, -72],
    arch: 6,
    head: [86, -96],
    yaw: 8,
    pitch: 8,
    eyes: 0.35,
    hindNear: [-70, 0, -30],
    hindFar: [-46, 0, -10],
    foreNear: [46, 0, 0],
    foreFar: [57, 0, 4],
    tail: [-10, -10, -16, 20],
  }),
  peer: pose({
    pelvis: [-38, -62],
    chest: [44, -52],
    arch: 7,
    head: [76, -46],
    yaw: 10,
    pitch: -38,
    eyes: 1,
    ears: -0.1,
    hindNear: [-46, 0, 12],
    hindFar: [-34, 0, 10],
    foreNear: [48, 0, 4],
    foreFar: [57, 0, 4],
    tail: [-6, -8, -14, 20],
  }),
  gather: pose({
    pelvis: [-33, -36],
    chest: [26, -44],
    arch: 9,
    head: [56, -63],
    yaw: 10,
    pitch: 12,
    eyes: 1,
    ears: -0.1,
    hindNear: [-20, 0, 56],
    hindFar: [-11, 0, 54],
    foreNear: [36, 0, 16],
    foreFar: [45, 0, 16],
    tail: [-12, -8, 4, 18],
  }),
  spring: pose({
    pelvis: [-36, -62],
    chest: [42, -76],
    arch: -4,
    head: [74, -96],
    yaw: 6,
    pitch: 10,
    ears: 0.25,
    hindNear: [-104, -8, -66],
    hindFar: [-95, -2, -64],
    foreNear: [70, -44, -20],
    foreFar: [78, -50, -16],
    tail: [8, 6, 6, 10],
  }),
  float: pose({
    pelvis: [-38, -72],
    chest: [40, -74],
    arch: 5,
    head: [71, -92],
    yaw: 8,
    pitch: 0,
    ears: 0.15,
    hindNear: [-62, -34, 10],
    hindFar: [-48, -30, 14],
    foreNear: [70, -36, 30],
    foreFar: [78, -42, 26],
    tail: [24, 10, 6, -18],
  }),
  reach: pose({
    pelvis: [-34, -84],
    chest: [38, -70],
    arch: 4,
    head: [70, -82],
    yaw: 8,
    pitch: -14,
    ears: 0.1,
    hindNear: [-56, -44, 8],
    hindFar: [-44, -38, 12],
    foreNear: [58, -8, 12],
    foreFar: [67, -13, 12],
    tail: [44, 12, -8, -26],
  }),
  land: pose({
    pelvis: [-28, -58],
    chest: [27, -42],
    arch: 14,
    head: [57, -58],
    yaw: 8,
    pitch: -8,
    hindNear: [-18, 0, 36],
    hindFar: [-9, 0, 36],
    foreNear: [38, 0, 14],
    foreFar: [47, 0, 14],
    tail: [48, 14, -12, -32],
  }),
  lick: pose({
    ...seated,
    pelvis: [-22, -25],
    chest: [12, -64],
    arch: 7,
    head: [30, -92],
    yaw: 40,
    pitch: -28,
    eyes: 0.1,
    mouth: 0.4,
    tuck: 0.6,
    foreNear: [47, -72, 160],
    foreFar: [27, 0, 3],
  }),
  rub: pose({
    ...seated,
    pelvis: [-22, -25],
    chest: [12, -65],
    arch: 7,
    head: [27, -96],
    yaw: 50,
    pitch: -20,
    roll: 10,
    eyes: 0,
    foreNear: [40, -94, 158],
    foreFar: [27, 0, 3],
  }),
  bib: pose({
    ...seated,
    chest: [11, -66],
    arch: 8,
    head: [27, -86],
    yaw: 62,
    pitch: -62,
    eyes: 0,
    tuck: 0.8,
  }),
  scratch: pose({
    ...seated,
    pelvis: [-20, -25],
    chest: [13, -61],
    arch: 9,
    head: [24, -88],
    yaw: 58,
    pitch: -10,
    roll: -26,
    eyes: 0,
    ears: 0.35,
    hindNear: [45, -72, 6],
    hindFar: [12, 0, 80],
    foreNear: [20, 0, 3],
    foreFar: [32, 0, 6],
    tail: [4, -26, -20, 14],
    wrap: 0,
  }),
  paw: pose({
    ...seated,
    chest: [14, -68],
    head: [32, -102],
    yaw: 26,
    pitch: 10,
    foreNear: [54, -62, 40],
    foreFar: [29, 0, 3],
  }),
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
