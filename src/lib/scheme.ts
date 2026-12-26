import type { Lang } from "./i18n";
import type { FigureName } from "./figures";

type Text = Record<Lang, string>;
type Bend = "down" | "right";
interface Node extends Text {
  id: string;
  figure: FigureName;
  tone: string;
  x: number;
  y: number;
}
interface Link extends Partial<Text> {
  from: string;
  to: string;
  step: number;
  planned: boolean;
  bend?: Bend;
}
interface Zone extends Text {
  x: [number, number];
  y: [number, number];
}
export interface SchemeData {
  nodes: Node[];
  links: Link[];
  zones: Zone[];
}

const margin = { x: 128, top: 118, bottom: 168 };

export function layout({ nodes, links, zones }: SchemeData, lang: Lang, down: boolean) {
  const cell = down ? { x: 232, y: 196 } : { x: 236, y: 206 };
  const turn = (x: number, y: number) => (down ? { x: y, y: x } : { x, y });
  const columns = Math.max(...nodes.map(({ x, y }) => turn(x, y).x));
  const rows = Math.max(...nodes.map(({ x, y }) => turn(x, y).y));
  const place = (x: number, y: number) => {
    const spot = turn(x, y);
    return { x: Math.round(margin.x + spot.x * cell.x), y: Math.round(margin.top + spot.y * cell.y) };
  };
  const spots = new Map(nodes.map((node) => [node.id, place(node.x, node.y)]));
  const spot = (id: string) => {
    const found = spots.get(id);
    if (!found) throw new Error(`Unknown step in a scheme: ${id}`);
    return found;
  };

  return {
    width: margin.x * 2 + columns * cell.x,
    height: margin.top + margin.bottom + rows * cell.y - 20,
    steps: Math.max(...links.map(({ step }) => step)),
    nodes: nodes.map((node) => ({
      ...spot(node.id),
      figure: node.figure,
      tone: node.tone,
      lines: node[lang].split("|"),
    })),
    zones: zones.map((zone) => {
      const start = place(zone.x[0], zone.y[0]);
      const end = place(zone.x[1], zone.y[1]);
      return {
        x: start.x - 108,
        y: start.y - 98,
        w: end.x - start.x + 216,
        h: end.y - start.y + 218,
        label: zone[lang],
      };
    }),
    links: links.map(({ from, to, step, planned, bend, ...text }) => {
      const a = spot(from);
      const b = spot(to);
      const straight = a.x === b.x || a.y === b.y;
      const vertical = bend ? (bend === "down") !== down : down;
      const middle = vertical ? Math.round((a.y + b.y) / 2) : Math.round((a.x + b.x) / 2);
      const d = straight
        ? `M${a.x} ${a.y}L${b.x} ${b.y}`
        : bend
          ? vertical
            ? `M${a.x} ${a.y}V${b.y}H${b.x}`
            : `M${a.x} ${a.y}H${b.x}V${b.y}`
          : vertical
            ? `M${a.x} ${a.y}V${middle}H${b.x}V${b.y}`
            : `M${a.x} ${a.y}H${middle}V${b.y}H${b.x}`;
      const upright = a.x === b.x || (Boolean(bend) && !vertical);
      const at = upright
        ? [b.x + 14, (a.y + b.y) / 2 + 36]
        : straight || !bend
          ? [(a.x + b.x) / 2, (a.y + b.y) / 2 - 16]
          : [(a.x + b.x) / 2, b.y - 16];
      return { d, step, planned, label: text[lang], at, upright };
    }),
  };
}
