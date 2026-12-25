import { blend, draw, poses, type Drawing, type Pose, type PoseName } from "../lib/cat";
import { still } from "./still";

const ease = (t: number) => t * t * (3 - 2 * t);
const wait = (low: number, high: number) => low + Math.random() * (high - low);

export class Rig {
  pose: Pose;
  private parts: [keyof Drawing, SVGPathElement][];
  private tuck: SVGPathElement | null;
  private from: Pose;
  private to: Pose;
  private start = 0;
  private span = 1;
  private done?: () => void;
  private blinkAt = wait(600, 3000);
  private twitchAt = wait(1500, 6000);
  private glanceAt = wait(2500, 6000);
  private glance = 0;
  private glancing = 0;
  private clock = 0;
  private hidden = new Map<string, string>();
  source?: (now: number) => Pose;

  constructor(svg: SVGSVGElement) {
    this.parts = [...svg.querySelectorAll<SVGPathElement>("[data-part]")].map((path) => [path.dataset.part as keyof Drawing, path]);
    this.tuck = svg.querySelector("[data-tuck]");
    this.pose = this.from = this.to = poses[(svg.dataset.rig ?? "sit") as PoseName];
  }

  go(target: Pose | PoseName, span: number): Promise<void> {
    this.done?.();
    this.source = undefined;
    this.from = this.pose;
    this.to = typeof target === "string" ? poses[target] : target;
    this.start = this.clock;
    this.span = span;
    return new Promise((resolve) => { this.done = resolve; });
  }

  set(pose: Pose) { this.pose = this.from = this.to = pose; }

  tick(step: number) {
    this.clock += step;
    if (this.source) this.set(this.source(this.clock));
    else {
      const t = Math.min(1, (this.clock - this.start) / this.span);
      this.pose = blend(this.from, this.to, ease(t));
      if (t === 1 && this.done) { const { done } = this; this.done = undefined; done(); }
    }
    this.paint(this.alive());
  }

  private alive(): Pose {
    const { pose, clock } = this;
    const moving = Boolean(this.source);
    const asleep = pose.eyes < 0.1;
    const breath = Math.sin(clock / (asleep ? 620 : 420));
    let { eyes, ears } = pose;
    if (clock > this.blinkAt) {
      const t = (clock - this.blinkAt) / 190;
      if (t > 1) this.blinkAt = clock + (Math.random() < 0.2 ? 90 : wait(1900, 6200));
      else eyes *= Math.abs(1 - 2 * t);
    }
    if (clock > this.twitchAt) {
      const t = (clock - this.twitchAt) / 260;
      if (t > 1) this.twitchAt = clock + (Math.random() < 0.35 ? 120 : wait(2600, 9000));
      else ears += Math.sin(t * Math.PI) * 0.45;
    }
    if (clock > this.glanceAt) {
      this.glance = asleep || moving ? 0 : Math.random() < 0.4 ? 0 : wait(-26, 44);
      this.glanceAt = clock + wait(1500, 4800);
    }
    this.glancing += (this.glance - this.glancing) * 0.09;
    const turn = asleep || moving ? 0 : this.glancing;
    const [start, a, b, c] = pose.tail;
    const wag = asleep ? 2 : 7;
    return {
      ...pose, eyes, ears,
      girth: pose.girth + breath * (moving ? 0.004 : 0.011),
      yaw: Math.min(96, Math.max(0, pose.yaw + turn)),
      head: [pose.head[0], pose.head[1] - breath * (asleep ? 0.5 : 0.35)],
      tail: [start, a, b + Math.sin(clock / 900) * wag * 0.6, c + Math.sin(clock / 900 - 0.9) * wag * 2.4 + Math.max(0, Math.sin(clock / 2700)) ** 12 * 26],
    };
  }

  paint(pose: Pose) {
    const drawing = draw(pose);
    for (const [name, path] of this.parts) {
      const value = String(drawing[name]);
      if (name !== "far" && name !== "body" && name !== "head" && name !== "strand") {
        if (this.hidden.get(name) === value) continue;
        this.hidden.set(name, value);
      }
      path.setAttribute("d", value);
    }
    this.tuck?.setAttribute("opacity", String(drawing.tuck));
  }
}

export function animate(paint: (step: number) => void, seen: () => boolean = () => true) {
  let frame = 0;
  let last = 0;
  const loop = (now: number) => {
    if (seen()) paint(Math.min(50, now - last));
    last = now;
    frame = requestAnimationFrame(loop);
  };
  const update = () => {
    cancelAnimationFrame(frame);
    if (still()) return;
    last = performance.now();
    frame = requestAnimationFrame(loop);
  };
  addEventListener("stillness", update);
  update();
}
