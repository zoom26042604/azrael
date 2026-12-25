import { random } from "./rough";

const round = (value: number) => Math.round(value * 10) / 10;

export function curtain(seed: string, base: number, swing: number, tall: number, turn: number) {
  const next = random(seed);
  const fold = (x: number) => base + Math.sin(x / 210 + turn) * swing + Math.sin(x / 83 + turn * 2.3) * swing * 0.32;
  const height = (x: number) => tall * (0.6 + 0.3 * Math.sin(x / 250 + turn * 1.7) + 0.1 * Math.sin(x / 71 + turn));
  const steps = Array.from({ length: 90 }, (_, i) => -160 + i * 26);
  const path = (edge: (x: number) => number, xs: number[]) => xs.map((x) => `${x} ${round(edge(x))}`).join("L");
  const back = [...steps].reverse();
  const rays: string[] = [];
  for (let x = -150; x < 2080; x += 40 + next() * 92) {
    const wide = 14 + next() * 40;
    const reach = height(x) * (0.26 + next() ** 2 * 0.62);
    const lean = 10 + next() * 10;
    rays.push(`M${round(x)} ${round(fold(x))}L${round(x + wide)} ${round(fold(x + wide))}L${round(x + wide * 0.8 + lean)} ${round(fold(x + wide) - reach * 0.93)}Q${round(x + wide * 0.45 + lean)} ${round(fold(x) - reach - 9)} ${round(x + wide * 0.18 + lean)} ${round(fold(x) - reach * 0.95)}Z`);
  }
  return {
    veil: `M${path(fold, steps)}L${path((x) => fold(x) - height(x) * 0.62, back)}Z`,
    rays: rays.join(""),
    hem: `M${path(fold, steps)}L${path((x) => fold(x) - 8 - 5 * Math.sin(x / 60), back)}Z`,
  };
}

export function bank(seed: string, width: number, height: number, step: number, rough: number) {
  const next = random(seed);
  const points: [number, number][] = [];
  for (let x = -step; x <= width + step; x += step * (0.7 + next() * 0.6)) points.push([round(x), round(rough * next())]);
  const curve = points.slice(1).map(([x, y], i) => { const [px, py] = points[i]; return `Q${px} ${py} ${round((px + x) / 2)} ${round((py + y) / 2)}`; }).join("");
  return `M${-step} ${height}V${points[0][1]}${curve}L${width + step} ${height}Z`;
}

export function firs(seed: string, width: number, count: number, low: number, high: number, floor: number) {
  const next = random(seed);
  const trees: string[] = [];
  const snow: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = ((i + next() * 0.9) / count) * width;
    const tall = low + next() * (high - low);
    const wide = tall * 0.34;
    const foot = floor + next() * 10;
    for (let tier = 0; tier < 3; tier++) {
      const top = foot - tall * (1 - tier * 0.24);
      const end = foot - tall * (0.52 - tier * 0.26);
      const reach = wide * (0.52 + tier * 0.24);
      trees.push(`M${round(x)} ${round(top)}L${round(x + reach)} ${round(end)}H${round(x - reach)}Z`);
      snow.push(`M${round(x)} ${round(top)}L${round(x + reach * 0.62)} ${round(top + (end - top) * 0.62)}L${round(x + reach * 0.16)} ${round(top + (end - top) * 0.44)}L${round(x - reach * 0.3)} ${round(top + (end - top) * 0.58)}L${round(x - reach * 0.5)} ${round(top + (end - top) * 0.5)}Z`);
    }
  }
  return { trees: trees.join(""), snow: snow.join("") };
}
