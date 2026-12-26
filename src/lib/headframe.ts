type Spot = [number, number];

const path = (name: string, d: string) => `<path class="${name}" d="${d}"/>`;
const rope = (d: string) => `<path class="rope" vector-effect="non-scaling-stroke" d="${d}"/>`;
const box = (x: number, y: number, w: number, h: number) => `M${x} ${y}h${w}v${h}h${-w}Z`;
const f = (value: number) => Number(value.toFixed(1));

function beam([ax, ay]: Spot, [bx, by]: Spot, wide: number, far = false) {
  const long = Math.hypot(bx - ax, by - ay);
  const [nx, ny] = [((by - ay) / long) * (wide / 2), (-(bx - ax) / long) * (wide / 2)];
  const plank = (from: number, to: number) =>
    `M${f(ax + nx * from)} ${f(ay + ny * from)}L${f(bx + nx * from)} ${f(by + ny * from)}L${f(bx + nx * to)} ${f(by + ny * to)}L${f(ax + nx * to)} ${f(ay + ny * to)}Z`;
  if (far) return path("timber-low inked", plank(-1, 1));
  return path("timber inked", plank(-1, 1)) + path("timber-lit", plank(0.1, 0.9));
}

const top = 98;
const foot = 292;
const lean = (y: number) => 18 + ((y - top) / (foot - top)) * 24;
const left = (y: number): Spot => [100 - lean(y), y];
const right = (y: number): Spot => [100 + lean(y), y];
const floors = [top + 6, 158, 222, 286];

const lattice = floors
  .slice(1)
  .map((low, i) => {
    const high = floors[i];
    return beam(left(high), right(low), 4.5, true) + beam(right(high), left(low), 4.5, true);
  })
  .join("");

const spokes = Array.from({ length: 4 }, (_, i) => {
  const angle = (i * Math.PI) / 4;
  const [x, y] = [f(Math.cos(angle) * 25), f(Math.sin(angle) * 25)];
  return `M${f(100 - x)} ${f(62 - y)}L${f(100 + x)} ${f(62 + y)}`;
}).join("");

const window = (x: number) =>
  path("sill inked", box(x - 3, 324, 22, 32)) +
  path("pane", box(x, 327, 16, 26)) +
  path("bars", `M${x + 8} 327v26M${x} 340h16`);

const courses = Array.from({ length: 6 }, (_, i) => {
  const y = 314 + i * 11;
  return `M${i % 2 ? 30 : 36} ${y}h10M${i % 2 ? 56 : 61} ${y}h6M${i % 2 ? 138 : 132} ${y}h7M${i % 2 ? 160 : 155} ${y}h9`;
}).join("");

export const headframe = [
  beam([88, 100], [34, 296], 7, true),
  beam([112, 100], [166, 296], 7, true),
  lattice,
  rope("M100 62V380"),
  beam(left(top), left(foot), 10),
  beam(right(top), right(foot), 10),
  ...[158, 222].map((y) => beam([left(y)[0] - 6, y], [right(y)[0] + 6, y], 7)),
  beam([60, 34], [60, 98], 6),
  beam([140, 34], [140, 98], 6),
  beam([80, 98], [99, 62], 6, true),
  beam([120, 98], [101, 62], 6, true),
  `<g class="wheel"><circle class="rim-out" cx="100" cy="62" r="27"/><circle class="rim" cx="100" cy="62" r="27"/><path class="spokes" d="${spokes}"/><circle class="hub" cx="100" cy="62" r="6"/></g>`,
  beam([50, 101], [150, 101], 9),
  path("tiles inked", "M44 38L100 8L156 38L150 45H50Z"),
  path("tiles-lit", "M100 12L150 39L147 43H100Z"),
  path(
    "snow",
    "M40 37Q68 18 100 3Q132 18 160 37Q152 40 144 34Q134 37 126 28Q112 27 100 17Q86 28 76 28Q66 37 58 34Q48 40 40 37Z",
  ),
  path("snow", "M48 97Q60 91 74 95Q96 90 120 95Q138 91 152 97Z"),
  path("bracket", "M150 104h14v8"),
  path("lamp-body inked", "M158 112h12l3 16h-18Z"),
  path("pane", "M160 115h8l2 10h-12Z"),
  path("wall inked", box(28, 304, 144, 78)),
  path("courses", courses),
  path("tiles inked", "M16 306L36 278H164L184 306Z"),
  path("tiles-lit", "M100 282H162L177 303H100Z"),
  path(
    "snow",
    "M12 307Q22 290 36 276Q100 270 164 276Q178 290 188 307Q176 311 168 302Q156 308 146 300Q130 307 116 300Q100 308 86 300Q70 307 56 300Q44 309 34 302Q24 311 12 307Z",
  ),
  window(38),
  window(146),
  path("sill inked", "M66 382V346A34 34 0 0 1 134 346V382Z"),
  path("mouth", "M75 382V347A25 25 0 0 1 125 347V382Z"),
  rope("M100 322V382"),
].join("");
