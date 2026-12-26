import { puff } from "./land";
import { random } from "./rough";

type Next = () => number;
interface Scene {
  lamp?: boolean;
  art: (w: number, next: Next) => string;
}
const ground = 256;
const f = (value: number) => String(Math.round(value * 10) / 10);
const q = (fill: string, d: string, more = "") => `<path fill="${fill}" d="${d}"${more}/>`;
const b = (x: number, y: number, w: number, h: number) => `M${f(x)} ${f(y)}h${f(w)}v${f(h)}h${f(-w)}Z`;
const r = (fill: string, x: number, y: number, w: number, h: number) => q(fill, b(x, y, w, h));
const c = (fill: string, x: number, y: number, size: number, more = "") =>
  `<circle fill="${fill}" cx="${f(x)}" cy="${f(y)}" r="${f(size)}"${more}/>`;
const l = (stroke: string, width: number, d: string, more = "") =>
  `<path fill="none" stroke="${stroke}" stroke-width="${width}" stroke-linecap="round" stroke-linejoin="round" d="${d}"${more}/>`;
const many = (count: number, make: (i: number) => string) =>
  Array.from({ length: count }, (_, i) => make(i)).join("");
const soil = (fill: string, w: number, top = "") =>
  q(
    fill,
    `M0 ${ground}L${w * 0.2} ${ground - 3}L${w * 0.48} ${ground + 1}L${w * 0.75} ${ground - 2}L${w} ${ground}V300H0Z`,
  ) +
  (top
    ? q(
        top,
        `M0 ${ground}L${w * 0.2} ${ground - 3}L${w * 0.48} ${ground + 1}L${w * 0.75} ${ground - 2}L${w} ${ground}V${ground + 7}L${w * 0.7} ${ground + 5}L${w * 0.42} ${ground + 8}L${w * 0.16} ${ground + 4}L0 ${ground + 7}Z`,
      )
    : "");
const boards = (a: string, z: string, w: number) =>
  r(a, 0, ground, w, 44) +
  l(
    z,
    2.5,
    many(Math.ceil(w / 54) + 1, (i) => `M${i * 54} ${ground}L${f(i * 54 + (i * 54 - w / 2) * 0.24)} 300`),
  ) +
  l(z, 3, `M0 ${ground}H${w}`);
const slabs = (a: string, z: string, w: number) =>
  r(a, 0, ground, w, 44) +
  q(
    z,
    many(Math.ceil(w / 64) + 1, (i) => {
      const x = i * 64;
      const s = (v: number) => f(v + (v - w / 2) * 0.24);
      return `M${x} ${ground}h32L${s(x + 32)} 300H${s(x)}Z`;
    }),
  );
const hills = (fill: string, w: number, y: number, swing: number, seed: number) =>
  q(
    fill,
    `M0 300V${f(y)}${many(5, (i) => `Q${f(((i + 0.5) * w) / 5)} ${f(y + ((i + seed) % 2 ? -swing : swing * 0.7))} ${f(((i + 1) * w) / 5)} ${f(y + (i % 2 ? swing * 0.2 : -swing * 0.1))}`)}V300Z`,
  );
const crags = (fill: string, w: number, y: number, tall: number, next: Next) => {
  let d = `M0 300V${y}`;
  const n = Math.ceil(w / 62);
  for (let i = 1; i <= n; i++)
    d += `L${f(((i - 0.5) * w) / n)} ${f(y - tall * (0.45 + next() * 0.55))}L${f((i * w) / n)} ${f(y - next() * 10)}`;
  return q(fill, `${d}V300Z`);
};
const stars = (w: number, next: Next, count: number, fill = "#f6ecd9") =>
  q(
    fill,
    many(count, () => {
      const [x, y, s] = [next() * w, 18 + next() * 130, 1 + next() * 1.6];
      return `M${f(x - s)} ${f(y)}L${f(x)} ${f(y - s)}L${f(x + s)} ${f(y)}L${f(x)} ${f(y + s)}Z`;
    }),
  );
const stones = (a: string, z: string, w: number, next: Next, tall = 28, light = "") => {
  const rows = Array.from({ length: Math.ceil(ground / tall) }, (_, y) =>
    Array.from({ length: Math.ceil(w / 58) + 1 }, (_, i) => i * 58 + (y % 2) * 29 + next() * 8),
  );
  return (
    r(a, 0, 0, w, ground) +
    (light
      ? q(
          light,
          rows
            .map((joints, y) => {
              const at = (y * 3 + 1) % (joints.length - 2);
              return b(joints[at], y * tall, joints[at + 1] - joints[at], tall);
            })
            .join(""),
        )
      : "") +
    l(
      z,
      3,
      rows
        .map(
          (joints, y) => `M0 ${y * tall}H${w}` + joints.map((x) => `M${f(x)} ${y * tall}v${tall}`).join(""),
        )
        .join(""),
    )
  );
};
const torch = (x: number) =>
  c("#ff9a3c", x, 112, 34, ' opacity=".18"') +
  c("#ff9a3c", x, 112, 21, ' opacity=".24"') +
  r("#071a1f", x - 4, 124, 8, 34) +
  q("#071a1f", `M${x - 11} 120h22l-5 12h-12Z`) +
  q("#ff7a3c", `M${x - 9} 121Q${x - 14} 104 ${x} 90Q${x + 13} 106 ${x + 9} 121Z`) +
  q("#ffd76e", `M${x - 4} 121Q${x - 6} 111 ${x + 1} 103Q${x + 7} 112 ${x + 4} 121Z`);
const pine = (fill: string, x: number, y: number, s: number) =>
  q(
    fill,
    `M${x} ${f(y - 88 * s)}l${f(15 * s)} ${f(28 * s)}h${f(-6 * s)}l${f(12 * s)} ${f(24 * s)}h${f(-7 * s)}l${f(13 * s)} ${f(28 * s)}h${f(-54 * s)}l${f(13 * s)} ${f(-28 * s)}h${f(-7 * s)}l${f(12 * s)} ${f(-24 * s)}h${f(-6 * s)}Z`,
  );
const frame = (x: number, y: number, w: number, h: number, inside: string) =>
  r("#071a1f", x - 7, y - 7, w + 14, h + 14) +
  inside +
  l("#071a1f", 6, `M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}`);

const scenes = {
  ruins: {
    art: (w, n) =>
      r("#4a2c55", 0, 0, w, 300) +
      r("#6d3a5c", 0, 118, w, 80) +
      r("#a14f55", 0, 168, w, 60) +
      c("#ffd9a0", w * 0.27, 96, 38) +
      stars(w, n, 22) +
      crags("#36223f", w, 206, 84, n) +
      crags("#281a32", w, 236, 44, n) +
      [0.1, 0.19, 0.8, 0.89]
        .map(
          (x, i) =>
            q(
              "#5d4560",
              `M${w * x} 262V${[120, 176, 116, 150][i]}l8 ${i % 3 ? -9 : 0}l5 ${i % 3 ? 5 : 0}V262Z`,
            ) +
            q("#7a5c78", `M${w * x + 13} 262V${[120, 172, 112, 150][i]}l8 ${i % 3 ? -8 : 0}V262Z`) +
            (i % 3 ? "" : r("#7a5c78", w * x - 6, [112, 0, 0, 142][i], 33, 9)),
        )
        .join("") +
      soil("#1a1222", w, "#4b6a4c"),
  },
  stars: {
    art: (w, n) =>
      r("#1a2556", 0, 0, w, 300) +
      r("#26367a", 0, 140, w, 90) +
      stars(w, n, 54) +
      c("#f6ecd9", w * 0.24, 78, 30) +
      c("#1a2556", w * 0.24 + 13, 70, 27) +
      l(
        "#8fa6ff",
        1.6,
        `M${w * 0.6} 40L${w * 0.68} 62L${w * 0.78} 48L${w * 0.86} 84L${w * 0.77} 98`,
        ' opacity=".7"',
      ) +
      [
        [0.6, 40],
        [0.68, 62],
        [0.78, 48],
        [0.86, 84],
        [0.77, 98],
      ]
        .map(([x, y]) => c("#f6ecd9", w * x, y, 2.8))
        .join("") +
      hills("#162049", w, 210, 26, 0) +
      hills("#101838", w, 236, 18, 1) +
      soil("#0a1029", w, "#2f5a6a"),
  },
  curtain: {
    art: (w) =>
      r("#e8b12e", 0, 0, w, 300) +
      q(
        "#d23c4e",
        many(
          Math.ceil(w / 56),
          (i) =>
            `M${i * 56} 0h28Q${i * 56 + 34} 130 ${i * 56 + 26} ${ground}h-28Q${i * 56 + 6} 130 ${i * 56} 0Z`,
        ),
      ) +
      q(
        "#7a1d3a",
        `M0 0H${w}V34${many(Math.ceil(w / 50), (i) => `Q${w - i * 50 - 25} 66 ${w - i * 50 - 50} 34`)}Z`,
      ) +
      many(Math.ceil(w / 25), (i) => c(i % 2 ? "#fff3c4" : "#59e3d2", i * 25 + 12, 27, 5)) +
      slabs("#5a2a6e", "#ff7ab0", w),
  },
  bamboo: {
    art: (w, n) =>
      r("#2f7a5c", 0, 0, w, 300) +
      c("#d8efab", w * 0.3, 104, 62, ' opacity=".5"') +
      many(Math.ceil(w / 24), (i) => {
        const x = i * 24 + n() * 12;
        const wide = 6 + n() * 7;
        const tone = ["#3f936a", "#57ab74", "#266850"][i % 3];
        return (
          r(tone, x, 0, wide, 260) +
          l(
            "#1d5140",
            2.4,
            many(6, (k) => `M${f(x)} ${f(20 + k * 44 + (i % 4) * 9)}h${f(wide)}`),
          )
        );
      }) +
      many(14, () => {
        const [x, y] = [n() * w, n() * 150];
        return q(n() < 0.5 ? "#8fd07e" : "#1f5c46", `M${f(x)} ${f(y)}q16 -9 34 3q-18 9 -34 -3Z`);
      }) +
      soil("#123a2e", w, "#4a9a5f"),
  },
  library: {
    lamp: true,
    art: (w, n) =>
      r("#4b2c22", 0, 0, w, 300) +
      many(4, (row) => {
        const y = 66 + row * 58;
        let [x, art] = [8, ""];
        while (x < w - 10) {
          const wide = 7 + n() * 9;
          const tall = 28 + n() * 17;
          art +=
            r(
              ["#c4552c", "#e3a24a", "#2f7f73", "#f0dfbd", "#7a2f3a", "#1f5560"][Math.floor(n() * 6)],
              x,
              y - tall,
              wide,
              tall,
            ) + (n() < 0.5 ? r("#2a1712", x + 1, y - tall * 0.76, wide - 2, 3) : "");
          x += wide + (n() < 0.12 ? 13 : 1.4);
        }
        return art + r("#2f1a14", 0, y, w, 8) + r("#6d4331", 0, y, w, 2.6);
      }) +
      r("#2f1a14", w * 0.36, 0, 9, ground) +
      r("#2f1a14", w * 0.75, 0, 9, ground) +
      boards("#6d4331", "#3a2018", w),
  },
  stadium: {
    art: (w, n) =>
      r("#173f5c", 0, 0, w, 300) +
      r("#0f2f48", 0, 92, w, 80) +
      many(Math.round(w / 3.4), () =>
        c(["#ffb45a", "#ff7a5c", "#a4e8cf", "#f6ecd9"][Math.floor(n() * 4)], n() * w, 100 + n() * 62, 3.4),
      ) +
      [0.12, 0.86]
        .map(
          (x) =>
            r("#071a1f", w * x - 3, 40, 6, 130) +
            r("#071a1f", w * x - 28, 20, 56, 30) +
            many(6, (i) => c("#fff3c4", w * x - 18 + (i % 3) * 18, 28 + Math.floor(i / 3) * 14, 5.4)) +
            q(
              "#fff3c4",
              `M${w * x - 24} 50h48L${w * x + (x < 0.5 ? 170 : 20)} 256H${w * x - (x < 0.5 ? 20 : 170)}Z`,
              ' opacity=".13"',
            ),
        )
        .join("") +
      r("#f6ecd9", 0, 172, w, 12) +
      r("#3f9a5a", 0, 184, w, 116) +
      q(
        "#348a4e",
        many(
          5,
          (i) => `M${f((i * w) / 5)} 184h${f(w / 10)}l${f(((i * w) / 5 - w / 2) * 0.3)} 116h${f(-w / 9)}Z`,
        ),
      ) +
      l("#d9f2d4", 4, `M0 ${ground - 26}H${w}M${w / 2} 184V300`),
  },
  kitchen: {
    lamp: true,
    art: (w, n) =>
      r("#e9c78d", 0, 0, w, 300) +
      l(
        "#c99a59",
        2.4,
        many(7, (y) => `M0 ${y * 26 + 74}H${w}`) + many(Math.ceil(w / 34), (x) => `M${x * 34} 74V${ground}`),
      ) +
      r("#a8482b", 0, 0, w, 74) +
      r("#5a2a1c", 0, 74, w, 7) +
      r("#5a2a1c", w * 0.05, 142, w * 0.34, 8) +
      many(4, (i) => {
        const x = w * 0.08 + i * w * 0.078;
        return (
          q(["#c4552c", "#2f7f73", "#7a2f3a", "#e3a24a"][i], `M${f(x)} 142v-26q0 -9 9 -9t9 9v26Z`) +
          r("#3a1a12", x + 1, 103, 16, 6)
        );
      }) +
      [0.7, 0.79, 0.88]
        .map(
          (x, i) =>
            l("#3a1a12", 3, `M${w * x} 81v${20 + i * 6}`) +
            c("#33545a", w * x, 116 + i * 7, 15) +
            c("#4f767c", w * x + 3, 113 + i * 7, 9),
        )
        .join("") +
      many(5, () =>
        r("#d9813e", Math.floor(n() * (w / 34)) * 34 + 2, 76 + Math.floor(n() * 6) * 26 + 24, 30, 22),
      ) +
      slabs("#f0dfbd", "#a8482b", w),
  },
  office: {
    lamp: true,
    art: (w) =>
      r("#d9774a", 0, 0, w, 300) +
      r("#b85a34", 0, 188, w, 70) +
      r("#f0dfbd", 0, 184, w, 6) +
      frame(
        w * 0.08,
        62,
        116,
        90,
        r("#8fd0cf", w * 0.08, 62, 116, 90) +
          q("#4b9a93", `M${w * 0.08} 152v-30l30 -22l26 26l28 -34l32 38v22Z`),
      ) +
      r("#5a2a1c", w * 0.76, 92, w * 0.18, 7) +
      many(5, (i) =>
        r(
          ["#13494f", "#f6ecd9", "#ffb45a", "#7a2f3a", "#a4e8cf"][i],
          w * 0.775 + i * w * 0.029,
          92 - 26 - (i % 3) * 6,
          w * 0.024,
          26 + (i % 3) * 6,
        ),
      ) +
      q("#13494f", `M${w * 0.86 - 14} 226h28l-5 30h-18Z`) +
      q(
        "#2f8f5b",
        `M${w * 0.86} 226q-34 -14 -30 -46q22 6 27 32q-8 -34 7 -52q16 18 2 54q8 -24 27 -26q0 28 -33 38Z`,
      ) +
      boards("#8a4a2c", "#5a2a1c", w),
  },
  bar: {
    lamp: true,
    art: (w, n) =>
      r("#3a1a3f", 0, 0, w, 300) +
      r("#59e3d2", 0, 60, w, 3) +
      many(2, (row) => {
        const y = 122 + row * 66;
        let [x, art] = [14, ""];
        while (x < w - 20) {
          const tall = 26 + n() * 14;
          const tone = ["#59a08d", "#ffb45a", "#ff7a5c", "#a4e8cf", "#c98ae0", "#e8d9a8"][
            Math.floor(n() * 6)
          ];
          art +=
            q(tone, `M${f(x)} ${y}v${f(-tall)}q0 -6 4 -8v-9h6v9q4 2 4 8v${f(tall)}Z`) +
            r("#f6ecd9", x + 2, y - tall * 0.66, 10, 8);
          x += 19 + n() * 9;
        }
        return art + r("#ffb45a", 0, y, w, 2.6) + r("#1d0c22", 0, y + 2.6, w, 7);
      }) +
      r("#6d2f3f", 0, 212, w, 50) +
      l(
        "#4b1d2c",
        3,
        many(Math.ceil(w / 40), (x) => `M${x * 40 + 8} 219h24v32h-24Z`),
      ) +
      boards("#271029", "#4b1d4c", w),
  },
  garden: {
    art: (w, n) =>
      r("#bfe3c8", 0, 0, w, 300) +
      c("#ffe08a", w * 0.8, 70, 28) +
      hills("#8fcf96", w, 176, 24, 0) +
      l(
        "#f6ecd9",
        6,
        many(Math.ceil(w / 80) + 1, (i) => `M${i * 80} 0V${ground}`) + `M0 66H${w}M0 150H${w}`,
      ) +
      r("#8a4a2c", 0, 214, w, 9) +
      many(Math.ceil(w / 46), (i) => {
        const x = i * 46 + 16;
        const s = 0.7 + n() * 0.6;
        return (
          q("#c4552c", `M${x - 11} 194h22l-4 20h-14Z`) +
          q(
            i % 2 ? "#2f8f5b" : "#4fae5c",
            `M${x} 194q${f(-22 * s)} -12 ${f(-15 * s)} ${f(-36 * s)}q14 6 15 26q-2 -28 ${f(10 * s)} ${f(-38 * s)}q12 18 -4 38q8 -10 17 -8q-4 18 -23 18Z`,
          ) +
          (i % 3 === 0 ? c("#ff7a5c", x + 15 - 5 * s, 220 - 74 * s, 5) : "")
        );
      }) +
      soil("#4a3220", w, "#5fae5a"),
  },
  cellar: {
    art: (w, n) =>
      stones("#7d3b2b", "#5a2419", w, n, 22) +
      frame(
        w * 0.1,
        58,
        84,
        74,
        r("#16294e", w * 0.1, 58, 84, 74) + c("#f6ecd9", w * 0.1 + 58, 80, 13) + stars(1, () => 0.5, 0),
      ) +
      r("#2f150f", w * 0.76, 86, 72, 172) +
      r("#5a3421", w * 0.76 + 6, 92, 60, 166) +
      q("#ffd76e", `M${w * 0.76 + 58} 92h8v166h-8Z`) +
      c("#ffd76e", w * 0.76 + 49, 180, 5) +
      boards("#4b2c22", "#2f150f", w) +
      q("#ffd76e", `M${w * 0.76 + 58} 258h8L${w * 0.76 + 26} 300H${w * 0.76 - 10}Z`, ' opacity=".45"'),
  },
  rain: {
    lamp: true,
    art: (w, n) =>
      r("#5a3a4a", 0, 0, w, 300) +
      r("#071a1f", w * 0.05, 34, w * 0.9, 176) +
      r("#1f3f66", w * 0.05 + 8, 42, w * 0.9 - 16, 160) +
      many(Math.ceil(w / 40), (i) => {
        const x = w * 0.05 + 8 + i * 38;
        const tall = 44 + n() * 74;
        return x > w * 0.88
          ? ""
          : r(i % 2 ? "#16304f" : "#122743", x, 202 - tall, 36, tall) +
              many(6, (k) =>
                n() < 0.55
                  ? r(
                      k % 2 ? "#ffd28a" : "#ff9a6a",
                      x + 7 + (k % 2) * 14,
                      210 - tall + Math.floor(k / 2) * 15,
                      7,
                      8,
                    )
                  : "",
              );
      }) +
      l(
        "#a9cbe6",
        1.8,
        many(Math.round(w / 9), () => {
          const [x, y] = [w * 0.07 + n() * w * 0.85, 46 + n() * 126];
          return `M${f(x)} ${f(y)}l-6 20`;
        }),
        ' opacity=".7"',
      ) +
      r("#071a1f", w * 0.5 - 4, 34, 8, 176) +
      r("#d9b48a", w * 0.03, 208, w * 0.94, 9) +
      boards("#7a4a3c", "#4b2a2a", w),
  },
  lab: {
    art: (w, n) =>
      stones("#3a3a68", "#2a2a50", w, n, 32) +
      r("#1a1a38", w * 0.05, 74, w * 0.3, 7) +
      r("#1a1a38", w * 0.05, 140, w * 0.3, 7) +
      r("#1a1a38", w * 0.74, 100, w * 0.22, 7) +
      many(9, (i) => {
        const [x, y] =
          i < 3
            ? [w * 0.08 + i * w * 0.09, 74]
            : i < 6
              ? [w * 0.09 + (i - 3) * w * 0.09, 140]
              : [w * 0.77 + (i - 6) * w * 0.066, 100];
        const tone = ["#59e3a2", "#ff7ab0", "#ffd76e", "#8fb6ff"][i % 4];
        return i % 2
          ? c(tone, x, y - 11, 11) + r(tone, x - 3, y - 32, 6, 14) + r("#a8733e", x - 4, y - 37, 8, 6)
          : q(tone, `M${f(x - 3)} ${y - 32}h6v12l9 20h-24l9 -20Z`) + r("#a8733e", x - 4, y - 37, 8, 6);
      }) +
      c("#59e3a2", w * 0.56, 150, 84, ' opacity=".13"') +
      c("#59e3a2", w * 0.56, 150, 56, ' opacity=".14"') +
      many(9, () => c("#a4ffd0", w * 0.4 + n() * w * 0.32, 40 + n() * 110, 2 + n() * 4, ' opacity=".7"')) +
      slabs("#1f1f42", "#2f2f5c", w),
  },
  factory: {
    lamp: true,
    art: (w) => {
      const gear = (x: number, y: number, size: number, tone: string) =>
        q(
          tone,
          `M${Array.from({ length: 48 }, (_, i) => {
            const a = (i / 48) * Math.PI * 2;
            const reach = i % 4 < 2 ? size : size * 0.82;
            return `${f(x + Math.cos(a) * reach)} ${f(y + Math.sin(a) * reach)}`;
          }).join("L")}Z`,
        ) + c("#8a3a24", x, y, size * 0.4);
      return (
        r("#c9693c", 0, 0, w, 300) +
        gear(w * 0.16, 112, 62, "#a84f2b") +
        gear(w * 0.33, 178, 38, "#b85a34") +
        gear(w * 0.9, 120, 54, "#a84f2b") +
        l("#5a2419", 17, `M0 38H${w * 0.42}V96M${w} 206H${w * 0.8}V${ground}`) +
        l("#e3a24a", 9, `M0 38H${w * 0.42}V96M${w} 206H${w * 0.8}V${ground}`) +
        r("#5a2419", w * 0.42 - 15, 92, 30, 9) +
        slabs("#3a2320", "#ffb45a", w)
      );
    },
  },
  stage: {
    art: (w, n) =>
      r("#251040", 0, 0, w, 300) +
      [
        [0.14, 0.42, "#ff4f9a"],
        [0.5, 0.56, "#ffd76e"],
        [0.88, 0.68, "#59e3d2"],
      ]
        .map(
          ([from, to, tone]) =>
            q(
              tone as string,
              `M${w * (from as number) - 8} 26h16L${w * (to as number) + 74} ${ground}H${w * (to as number) - 74}Z`,
              ' opacity=".34"',
            ) + r("#071a1f", w * (from as number) - 15, 12, 30, 19),
        )
        .join("") +
      r("#071a1f", 0, 9, w, 6) +
      [0.05, 0.84]
        .map(
          (x) =>
            r("#0c0718", w * x, 136, 46, 122) +
            c("#3a2060", w * x + 23, 164, 14) +
            c("#3a2060", w * x + 23, 212, 19) +
            c("#0c0718", w * x + 23, 212, 7),
        )
        .join("") +
      r("#3f1d63", 0, 238, w, 62) +
      r("#7b3fa8", 0, 238, w, 5) +
      many(
        Math.ceil(w / 34),
        (i) =>
          c("#120823", i * 34 + 12, 300 - n() * 5, 14) +
          (i % 3 ? "" : l("#120823", 6, `M${i * 34 + 4} 296l-7 -26`)),
      ),
  },
  datacenter: {
    art: (w, n) =>
      r("#123a5a", 0, 0, w, 300) +
      many(Math.ceil(w / 62), (i) => {
        const x = i * 62 + 6;
        return (
          r("#0a2238", x, 44, 52, 214) +
          many(
            9,
            (k) =>
              r("#1b4a70", x + 5, 52 + k * 22, 42, 15) +
              r(["#59e3d2", "#ffd76e", "#ff7a5c"][Math.floor(n() * 3)], x + 9, 57 + k * 22, 5, 5) +
              r("#59e3d2", x + 17, 57 + k * 22, 5, 5),
          )
        );
      }) +
      l("#ffb45a", 4, `M0 20H${w}M${w * 0.2} 20V44M${w * 0.52} 20V44M${w * 0.84} 20V44`) +
      slabs("#0a2238", "#1b4a70", w),
  },
  arcade: {
    art: (w, n) =>
      r("#1f0f45", 0, 0, w, 300) +
      stars(w, n, 14, "#8fb6ff") +
      c("#ff5f8f", w * 0.5, 150, 74) +
      many(5, (i) => r("#1f0f45", w * 0.5 - 80, 144 + i * 15, 160, 3 + i * 1.6)) +
      [0.04, 0.19, 0.78, 0.91]
        .map(
          (x, i) =>
            q("#0d0624", `M${w * x} 258V108l10 -20h38l8 20v44l-8 14v92Z`) +
            r(["#59e3d2", "#ffd76e", "#ff7ab0", "#8fb6ff"][i], w * x + 9, 114, 36, 30) +
            r(["#ffd76e", "#ff7ab0", "#59e3d2", "#ffd76e"][i], w * x + 13, 92, 30, 9),
        )
        .join("") +
      r("#120733", 0, ground, w, 44) +
      l(
        "#ff4f9a",
        2,
        `M0 ${ground}H${w}M0 268H${w}M0 284H${w}` +
          many(
            13,
            (i) => `M${f((i * w) / 12)} ${ground}L${f((i * w) / 12 + ((i * w) / 12 - w / 2) * 0.7)} 300`,
          ),
      ),
  },
  mosaic: {
    lamp: true,
    art: (w, n) =>
      r("#8a5f3a", 0, 0, w, 300) +
      many(Math.ceil(w / 52) * 5, (i) => {
        const across = Math.ceil(w / 52);
        const [x, y] = [(i % across) * 52 + 4, Math.floor(i / across) * 52 + 4];
        return q(
          ["#a8763f", "#c98f45", "#b5823f", "#dba85a", "#9c6a3a", "#e8c07a"][Math.floor(n() * 6)],
          `M${x + 6} ${y}h32q6 0 6 6v32q0 6 -6 6h-32q-6 0 -6 -6v-32q0 -6 6 -6Z`,
        );
      }) +
      boards("#4b2c1c", "#6d4328", w),
  },
  sea: {
    art: (w, n) =>
      r("#14305c", 0, 0, w, 300) +
      r("#1d4478", 0, 110, w, 70) +
      stars(w, n, 30) +
      c("#f6ecd9", w * 0.2, 82, 25) +
      q("#0f2648", `M${w * 0.6} 92q10 -20 32 -16q14 -20 38 -6q28 -4 30 22Z`) +
      r("#0f4a6a", 0, 172, w, 128) +
      l(
        "#f6ecd9",
        3.4,
        many(5, (i) => `M${f(w * 0.2 - 22 + i * 4)} ${184 + i * 13}h${44 - i * 8}`),
        ' opacity=".7"',
      ) +
      many(3, (row) =>
        l(
          ["#2f7f9a", "#1f6a88", "#3f96ac"][row],
          4,
          `M${-row * 14} ${200 + row * 21}${many(Math.ceil(w / 38) + 1, () => "q9.5 -10 19 0t19 0")}`,
        ),
      ) +
      q(
        "#0a1a30",
        `M${w * 0.26} 300Q${w * 0.32} 250 ${w * 0.44} ${ground - 2}H${w * 0.86}Q${w * 0.93} 264 ${w} 300Z`,
      ) +
      q(
        "#24405c",
        `M${w * 0.34} 266Q${w * 0.38} ${ground - 2} ${w * 0.44} ${ground - 2}H${w * 0.86}L${w * 0.9} 262Z`,
      ),
  },
  agora: {
    art: (w) =>
      r("#f0a868", 0, 0, w, 300) +
      r("#f6c48a", 0, 120, w, 80) +
      c("#fff0c4", w * 0.76, 104, 34) +
      hills("#c97f5a", w, 206, 16, 1) +
      r("#f3e3c5", 0, 40, w, 14) +
      r("#d9bd94", 0, 54, w, 9) +
      many(Math.ceil(w / 84) + 1, (i) => {
        const x = i * 84 + 4;
        return (
          r("#f3e3c5", x, 63, 25, 196) +
          r("#c9a87c", x, 63, 8, 196) +
          l("#d9bd94", 2, `M${x + 13} 72v176M${x + 19} 72v176`) +
          r("#f3e3c5", x - 5, 63, 35, 9) +
          r("#f3e3c5", x - 5, 246, 35, 11)
        );
      }) +
      slabs("#e0c49a", "#b5764f", w),
  },
  dungeon: {
    art: (w, n) =>
      stones("#43525c", "#2c3943", w, n, 28, "#4c5b65") +
      r("#1a242c", w * 0.79, 104, 58, 154) +
      c("#1a242c", w * 0.79 + 29, 106, 29) +
      l(
        "#6d7f8a",
        4,
        many(4, (i) => `M${f(w * 0.79 + 8 + i * 14)} ${i % 3 ? 82 : 91}V258`),
      ) +
      torch(w * 0.17) +
      torch(w * 0.7) +
      l("#1a242c", 5, `M${w * 0.33} 0v26m0 8v14m0 8v14`) +
      slabs("#232e37", "#33424c", w),
  },
  north: {
    art: (w, n) =>
      r("#8fc0d6", 0, 0, w, 300) +
      c("#fff6dc", w * 0.22, 84, 27) +
      crags("#5f93b3", w, 208, 118, n) +
      crags("#eef5f6", w, 226, 58, n) +
      many(Math.ceil(w / 44), (i) =>
        pine(i % 2 ? "#2b5a70" : "#1f4a60", i * 44 + 10, 254, 0.66 + n() * 0.5),
      ) +
      q(
        "#fff",
        many(30, () => {
          const [x, y] = [n() * w, n() * 230];
          return `M${f(x)} ${f(y)}l3 2l-1 3h-4l-1 -3Z`;
        }),
      ) +
      soil("#c3dae6", w, "#ffffff"),
  },
  skyline: {
    art: (w, n) =>
      r("#3b3a72", 0, 0, w, 300) +
      r("#8c4f7d", 0, 96, w, 60) +
      r("#e0785c", 0, 146, w, 110) +
      c("#ffcf7a", w * 0.32, 150, 32) +
      many(2, (row) =>
        many(Math.ceil(w / 40), (i) => {
          const tall = (row ? 46 : 84) + n() * 72;
          const x = i * 40 - row * 14;
          return (
            r(row ? "#1f1d42" : "#4a3566", x, 258 - tall, row ? 34 : 38, tall) +
            many(row ? 8 : 0, (k) =>
              n() < 0.5 ? r("#ffd28a", x + 6 + (k % 2) * 14, 266 - tall + Math.floor(k / 2) * 16, 7, 9) : "",
            )
          );
        }),
      ) +
      r("#12112a", 0, ground, w, 44) +
      l("#ffd28a", 3, `M0 280H${w}`, ' stroke-dasharray="22 18"'),
  },
  board: {
    lamp: true,
    art: (w, n) =>
      r("#e3c48f", 0, 0, w, 300) +
      r("#c99a59", 0, 206, w, 52) +
      r("#6d4331", w * 0.04, 42, w * 0.92, 152) +
      r("#245a4a", w * 0.04 + 8, 50, w * 0.92 - 16, 136) +
      l(
        "#d9efe0",
        3,
        `M${w * 0.1} 70V160H${w * 0.36}M${w * 0.1} 150L${w * 0.17} 122L${w * 0.24} 134L${w * 0.34} 86`,
      ) +
      many(9, () => c("#ffd76e", w * 0.72 + n() * w * 0.18, 70 + n() * 90, 4)) +
      l(
        "#d9efe0",
        2.4,
        `M${w * 0.7} 166L${w * 0.92} 72M${w * 0.4} 70h${w * 0.09}M${w * 0.4} 82h${w * 0.06}`,
        ' opacity=".8"',
      ) +
      boards("#a8733e", "#6d4331", w),
  },
  mine: {
    lamp: true,
    art: (w, n) =>
      r("#4b3a2c", 0, 0, w, 300) +
      many(26, () => {
        const [x, y, s] = [n() * w, n() * 230, 9 + n() * 20];
        return q(
          n() < 0.5 ? "#5d4937" : "#3d2f24",
          `M${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y - s * 0.7)}L${f(x + s)} ${f(y - s * 0.2)}L${f(x + s * 0.5)} ${f(y + s * 0.6)}Z`,
        );
      }) +
      many(7, (i) => {
        const [x, y] = [
          w * [0.24, 0.29, 0.83, 0.88, 0.2, 0.48, 0.81][i],
          [70, 82, 118, 132, 176, 60, 182][i],
        ];
        const tone = ["#59e3d2", "#a4e8cf", "#ff9fb0"][i % 3];
        return (
          q(tone, `M${f(x)} ${y}l7 -22l7 22l-7 9Z`) +
          q("#fff", `M${f(x + 7)} ${y - 22}l7 22l-7 9Z`, ' opacity=".35"')
        );
      }) +
      [0.05, 0.94]
        .map((x) => r("#8a5a34", w * x - 9, 20, 18, 238) + r("#a8733e", w * x - 9, 20, 6, 238))
        .join("") +
      r("#8a5a34", 0, 20, w, 17) +
      r("#a8733e", 0, 20, w, 5) +
      r("#2b2018", 0, ground, w, 44) +
      many(Math.ceil(w / 34), (i) => r("#6d4328", i * 34 + 4, 270, 19, 20)) +
      l("#9fb0b0", 4, `M0 274H${w}M0 287H${w}`),
  },
  maple: {
    art: (w, n) =>
      r("#f3c9a0", 0, 0, w, 300) +
      c("#e8553a", w * 0.26, 104, 46) +
      hills("#d99a7a", w, 178, 34, 0) +
      hills("#b3695a", w, 210, 26, 1) +
      [
        [0.06, 1],
        [0.88, 1.15],
        [0.74, 0.7],
      ]
        .map(
          ([x, s]) =>
            l(
              "#4b2a2a",
              10 * s,
              `M${w * x} 258V${258 - 90 * s}M${w * x} ${258 - 52 * s}l${20 * s} ${-26 * s}`,
            ) +
            q("#c93a2c", puff(n, w * x, 258 - 122 * s, 50 * s, 38 * s, 10)) +
            q("#e8683a", puff(n, w * x + 8 * s, 258 - 134 * s, 32 * s, 22 * s, 8)),
        )
        .join("") +
      q(
        "#e8553a",
        many(16, () => {
          const [x, y] = [n() * w, 40 + n() * 200];
          return `M${f(x)} ${f(y)}l5 -4l4 5l-5 4Z`;
        }),
      ) +
      soil("#6d3f3a", w, "#9cae5a"),
  },
  vault: {
    lamp: true,
    art: (w, n) =>
      r("#5a7a82", 0, 0, w, 300) +
      many(Math.ceil(w / 46) * 6, (i) => {
        const across = Math.ceil(w / 46);
        const [x, y] = [(i % across) * 46 + 3, Math.floor(i / across) * 42 + 4];
        return (
          r(n() < 0.3 ? "#86a8ac" : "#6f9198", x, y, 41, 37) +
          r("#3a555c", x + 6, y + 6, 14, 6) +
          c(n() < 0.2 ? "#ffd76e" : "#33494f", x + 31, y + 24, 4)
        );
      }) +
      slabs("#33494f", "#e3a24a", w),
  },
  beach: {
    art: (w, n) =>
      r("#ff9a6a", 0, 0, w, 300) +
      r("#ffc07a", 0, 96, w, 60) +
      r("#ffe0a0", 0, 144, w, 40) +
      c("#fff3c4", w * 0.28, 168, 40) +
      r("#2f9a9a", 0, 176, w, 90) +
      l(
        "#fff3c4",
        4,
        many(5, (i) => `M${f(w * 0.28 - 34 + i * 6)} ${186 + i * 11}h${68 - i * 12}`),
      ) +
      l(
        "#8fdccc",
        3,
        many(10, () => `M${f(n() * w)} ${f(190 + n() * 50)}h${f(18 + n() * 24)}`),
      ) +
      q("#1f6a6a", `M${w * 0.76} 178q14 -26 34 -20q22 -14 40 20Z`) +
      q("#071a1f", `M${w * 0.5} 74q8 -9 16 0q8 -9 16 0q-8 -3 -16 6q-8 -9 -16 -6Z`) +
      soil("#e8c07a", w, "#fbe3b0") +
      c("#d9a45a", w * 0.16, 280, 5) +
      c("#ff7a5c", w * 0.9, 278, 6),
  },
  bench: {
    lamp: true,
    art: (w) =>
      r("#c98f45", 0, 0, w, 300) +
      many(8, (y) => many(Math.ceil(w / 26), (x) => c("#a8702f", x * 26 + 12, 26 + y * 26, 2.6))) +
      l("#13494f", 9, `M${w * 0.1} 70v62`) +
      q("#13494f", `M${w * 0.1 - 22} 56h44v20h-44Z`) +
      q("#f6ecd9", `M${w * 0.24 + 7} 60h19v63h-26Z`) +
      r("#7a2f22", w * 0.24 + 1, 122, 24, 26) +
      l("#13494f", 8, `M${w * 0.8} 64v70`) +
      `<circle cx="${f(w * 0.8)}" cy="58" r="13" fill="none" stroke="#13494f" stroke-width="8"/>` +
      l("#7a2f22", 7, `M${w * 0.9} 96v46`) +
      l("#9fb0b0", 6, `M${w * 0.9} 58v38`) +
      r("#6d4328", 0, 214, w, 13) +
      r("#8a5a34", 0, 214, w, 4) +
      boards("#5a3421", "#3a2018", w),
  },
  hills: {
    art: (w, n) =>
      r("#8fd0cf", 0, 0, w, 300) +
      c("#ffe08a", w * 0.24, 78, 28) +
      q("#e6f6f0", `M${w * 0.62} 78q8 -18 28 -14q14 -18 34 -4q24 -2 26 18Z`) +
      hills("#7fbf8a", w, 184, 30, 0) +
      hills("#559f66", w, 214, 22, 1) +
      r("#7a4a2b", w * 0.13 - 3, 150, 6, 60) +
      q("#f6ecd9", `M${w * 0.13 - 14} 212l5 -58h18l5 58Z`) +
      q("#a8482b", `M${w * 0.13 - 13} 156l13 -18l13 18Z`) +
      l("#5a3421", 4, `M${w * 0.13 - 30} ${126}l60 56M${w * 0.13 + 30} ${126}l-60 56`) +
      many(6, (i) => pine("#2f7a50", w * (0.74 + i * 0.045), 236, 0.3 + n() * 0.28)) +
      soil("#3f6a35", w, "#7fc25f"),
  },
  bricks: {
    lamp: true,
    art: (w, n) =>
      r("#2a2458", 0, 0, w, 300) +
      l(
        "#3b3478",
        1.6,
        many(Math.ceil(w / 26), (x) => `M${x * 26} 0V${ground}`) + many(10, (y) => `M0 ${y * 26 - 2}H${w}`),
      ) +
      many(Math.ceil(w / 26), (x) => {
        const high = Math.abs(x * 26 - w * 0.58) < 92 ? 0 : 1 + Math.floor(n() * 5);
        return many(high, (k) => {
          const tone = ["#ff7a5c", "#ffb45a", "#59c3b4", "#b07ae0", "#6fa8e8"][Math.floor(n() * 5)];
          return (
            r(tone, x * 26 + 1, ground - (k + 1) * 26 + 1, 24, 24) +
            r("#fff", x * 26 + 4, ground - (k + 1) * 26 + 4, 12, 3)
          );
        });
      }) +
      slabs("#1a1640", "#2a2458", w),
  },
  roots: {
    art: (w, n) =>
      r("#1c4a46", 0, 0, w, 300) +
      c("#a4e8cf", w * 0.55, 130, 100, ' opacity=".12"') +
      c("#a4e8cf", w * 0.55, 130, 66, ' opacity=".14"') +
      many(6, (i) => {
        const x = w * [0.02, 0.16, 0.3, 0.76, 0.88, 1][i];
        const s = i < 3 ? 1 : -1;
        return l(
          i % 2 ? "#0f302f" : "#143b39",
          19 - i,
          `M${f(x)} 0Q${f(x + 34 * s)} 74 ${f(x - 8 * s)} 140T${f(x + 26 * s)} 270`,
        );
      }) +
      many(18, () => {
        const [x, y] = [n() * w, 30 + n() * 200];
        return c("#d8ffb0", x, y, 5, ' opacity=".2"') + c("#f3ffcf", x, y, 2);
      }) +
      soil("#0c2624", w, "#3f8a5c"),
  },
  metro: {
    lamp: true,
    art: (w) =>
      r("#f3e3c5", 0, 0, w, 300) +
      l(
        "#d9c08f",
        2,
        many(
          10,
          (y) =>
            `M0 ${y * 22 + 40}H${w}` +
            many(Math.ceil(w / 44) + 1, (x) => `M${x * 44 + (y % 2) * 22} ${y * 22 + 40}v22`),
        ),
      ) +
      r("#c93a2c", 0, 24, w, 16) +
      r("#ffb45a", 0, 40, w, 5) +
      [0.06, 0.78]
        .map(
          (x, i) =>
            r("#071a1f", w * x - 4, 76, 76, 84) +
            r(i ? "#1f6a88" : "#e3a24a", w * x, 80, 68, 76) +
            q(
              i ? "#ffd28a" : "#7a2f3a",
              i ? `M${w * x + 8} 148l26 -56l26 56Z` : `M${w * x + 34} 92a24 24 0 1 0 .1 0Z`,
            ),
        )
        .join("") +
      r("#33494f", 0, ground, w, 44) +
      r("#ffd76e", 0, ground, w, 8) +
      l(
        "#24363b",
        2.4,
        many(Math.ceil(w / 40) + 1, (i) => `M${i * 40} 264L${f(i * 40 + (i * 40 - w / 2) * 0.2)} 300`),
      ),
  },
} satisfies Record<string, Scene>;

export type SceneName = keyof typeof scenes;
export const sceneNames = Object.keys(scenes) as [SceneName, ...SceneName[]];
export function backdrop(name: SceneName, seed: string, width: number) {
  const scene: Scene = scenes[name];
  return { lamp: scene.lamp ?? false, art: scene.art(width, random(`${name}-${seed}`)) };
}
