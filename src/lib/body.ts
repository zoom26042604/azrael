import { draw, poses, type Drawing, type Foot, type Pose, type PoseName } from "./cat.ts";

const degree = Math.PI / 180;
const mix = (a: number, b: number, t: number) => a + (b - a) * t;
const clamp = (value: number, low: number, high: number) => Math.min(high, Math.max(low, value));
const ease = (t: number) => t * t * (3 - 2 * t);
const between = (low: number, high: number) => low + Math.random() * (high - low);

class Spring {
  speed = 0;
  at: number;
  private time: number;
  private bounce: number;
  constructor(at: number, time: number, bounce = 1) {
    this.at = at;
    this.time = time;
    this.bounce = bounce;
  }
  follow(target: number, step: number, time = this.time) {
    const pull = 2 / time;
    this.speed += (pull * pull * (target - this.at) - 2 * this.bounce * pull * this.speed) * step;
    this.at += this.speed * step;
    return this.at;
  }
  jump(value: number) {
    this.at = value;
    this.speed = 0;
  }
}

type Single = "arch" | "girth" | "yaw" | "pitch" | "roll" | "ears" | "eyes" | "mouth" | "tuck" | "wrap";
type Leg = "hindNear" | "hindFar" | "foreNear" | "foreFar";
const singles: Record<Single, number> = {
  arch: 0.36,
  girth: 0.36,
  yaw: 0.2,
  pitch: 0.19,
  roll: 0.2,
  ears: 0.09,
  eyes: 0.07,
  mouth: 0.08,
  tuck: 0.12,
  wrap: 0.16,
};
const pairs = { pelvis: 0.34, chest: 0.28, head: 0.22 } as const;

interface Paw {
  hind: boolean;
  side: 1 | -1;
  beat: number;
  x: number;
  z: number;
  y: number;
  lean: number;
  swing: number;
  span: number;
  fromX: number;
  fromZ: number;
  fromY: number;
  high: number;
  loose: boolean;
  wait: number;
}

const paths: Partial<Record<PoseName, Partial<Record<PoseName, PoseName[]>>>> = {
  stand: {
    sit: ["squat"],
    lie: ["squat", "fold"],
    loaf: ["squat", "fold"],
    sleep: ["squat", "fold", "lie"],
    flop: ["squat", "fold", "lie"],
  },
  sit: { stand: ["rise"], lie: ["fold"], loaf: ["fold"], sleep: ["fold", "loaf"], flop: ["fold", "lie"] },
  lie: { stand: ["fold", "rise"], sit: ["fold"], sleep: ["loaf"] },
  loaf: { stand: ["fold", "rise"], sit: ["fold"], flop: ["lie"] },
  sleep: { stand: ["loaf", "fold", "rise"], sit: ["loaf", "fold"], lie: ["loaf"], flop: ["loaf", "lie"] },
  flop: { stand: ["lie", "fold", "rise"], sit: ["lie", "fold"], sleep: ["lie", "loaf"], loaf: ["lie"] },
};
const rests: PoseName[] = ["stand", "sit", "lie", "loaf", "sleep", "flop"];

export type Glance = { x: number; y: number } | undefined;

export class Body {
  x = 0;
  speed = 0;
  clock = 0;
  heading: number;
  goal: Pose;
  rest: PoseName;
  glance: Glance;
  hurry = 74;
  dark = 0;
  tilt = 0;
  pose: Pose;
  private turn: Spring;
  private gaze: Spring;
  private phase = 0;
  private flight?: { time: number; span: number; lean: (part: number) => number };
  private lean = new Spring(0, 0.09);
  private aim?: number;
  private side: 0 | 180 = 0;
  private slant = 0;
  private single = {} as Record<Single, Spring>;
  private pair = {} as Record<keyof typeof pairs, [Spring, Spring]>;
  private tail: Spring[];
  private paws: Paw[];
  private blinkAt = between(0.6, 3);
  private twitchAt = between(1.5, 6);
  private lookAt = between(1, 4);
  private wander = 0;
  private wanting: { until: () => boolean; done: () => void; fail: (reason: unknown) => void }[] = [];

  constructor(start: PoseName = "stand", heading: 0 | 180 = 0) {
    this.goal = this.pose = poses[start];
    this.rest = rests.includes(start) ? start : "sit";
    this.heading = this.side = heading;
    this.turn = new Spring(heading, 0.36);
    this.gaze = new Spring(0, 0.16);
    for (const name of Object.keys(singles) as Single[])
      this.single[name] = new Spring(this.goal[name], singles[name]);
    for (const name of Object.keys(pairs) as (keyof typeof pairs)[])
      this.pair[name] = [
        new Spring(this.goal[name][0], pairs[name]),
        new Spring(this.goal[name][1], pairs[name]),
      ];
    this.tail = this.goal.tail.map((value, i) => new Spring(value, 0.36 + i * 0.06, 0.72));
    const paw = (hind: boolean, side: 1 | -1, beat: number): Paw => ({
      hind,
      side,
      beat,
      x: 0,
      z: 0,
      y: 0,
      lean: 0,
      swing: 1,
      span: 0.2,
      fromX: 0,
      fromZ: 0,
      fromY: 0,
      high: 0,
      loose: false,
      wait: 0,
    });
    this.paws = [paw(true, 1, 0), paw(false, 1, 0.75), paw(true, -1, 0.5), paw(false, -1, 0.25)];
    this.place(0, heading);
  }

  place(x: number, heading: 0 | 180, rest?: PoseName) {
    this.x = x;
    this.speed = 0;
    this.aim = undefined;
    this.side = heading;
    this.slant = 0;
    this.flight = undefined;
    this.heading = heading;
    this.turn.jump(heading);
    this.gaze.jump(0);
    if (rest) {
      this.goal = poses[rest];
      this.rest = rest;
      for (const name of Object.keys(singles) as Single[]) this.single[name].jump(this.goal[name]);
      for (const name of Object.keys(pairs) as (keyof typeof pairs)[])
        this.pair[name].forEach((spring, i) => spring.jump(this.goal[name][i]));
      this.tail.forEach((spring, i) => spring.jump(this.goal.tail[i]));
    }
    for (const paw of this.paws) {
      const [fx, fy, lean] = this.wish(paw);
      Object.assign(paw, this.ground(fx, paw), { y: fy, lean, swing: 1, loose: fy < 0 });
    }
    this.pose = this.goal;
  }

  until(check: () => boolean): Promise<void> {
    return new Promise((done, fail) => {
      this.wanting.push({ until: check, done, fail });
    });
  }
  wait(seconds: number) {
    const end = this.clock + seconds;
    return this.until(() => this.clock >= end);
  }
  interrupt(reason: unknown) {
    const waiting = this.wanting;
    this.wanting = [];
    for (const { fail } of waiting) fail(reason);
  }

  show(pose: Pose | PoseName, change: Partial<Pose> = {}) {
    this.goal = { ...(typeof pose === "string" ? poses[pose] : pose), ...change };
  }
  face(side: 0 | 180, slant = 0) {
    this.side = side;
    this.slant = slant;
  }
  get facing() {
    return this.side;
  }

  async settle(rest: PoseName, calm = 1) {
    if (rest !== this.rest) {
      for (const step of paths[this.rest]?.[rest] ?? []) {
        this.show(step);
        await this.wait((step === "lie" || step === "loaf" ? 0.9 : 0.38) * calm);
        if (rests.includes(step)) this.rest = step;
      }
    }
    this.rest = rest;
    this.show(rest);
    await this.wait(0.75 * calm);
  }

  async walk(x: number, manner: PoseName = "stroll", hurry = 74) {
    if (Math.abs(x - this.x) < 10) return;
    if (this.rest !== "stand") await this.settle("stand", 0.85);
    const side = x > this.x ? 0 : 180;
    if (side !== this.side) {
      this.face(side);
      await this.wait(0.3);
    }
    this.slant = 0;
    this.hurry = hurry;
    this.show(manner);
    this.aim = x;
    await this.until(() => this.aim === undefined);
    this.show("stand");
    await this.wait(0.25);
  }
  async gather(side: 0 | 180, down: boolean) {
    await this.settle("stand", 0.8);
    if (side !== this.side) {
      this.face(side);
      await this.wait(0.55);
    }
    this.slant = 0;
    if (down) {
      this.show("peer");
      await this.wait(between(0.5, 0.95));
    }
    this.show("gather");
    await this.wait(0.42);
    for (let i = 0; i < (down ? 0 : 3); i++) {
      this.show("gather", { pelvis: [i % 2 ? -36 : -30, -36] });
      await this.wait(0.1);
    }
    this.show("spring", {
      hindNear: [-62, 0, -26],
      hindFar: [-53, 0, -24],
      foreNear: [62, -26, -10],
      foreFar: [70, -32, -10],
    });
    await this.wait(0.12);
  }
  async fly(span: number, lean: (part: number) => number) {
    this.flight = { time: 0, span, lean };
    this.show("spring");
    await this.until(() => !this.flight);
  }
  async touch(x: number) {
    this.x = x;
    for (const paw of this.paws)
      Object.assign(paw, this.ground(this.wish(paw)[0], paw), { y: 0, swing: 1, loose: false, wait: 0.05 });
    this.show("land");
    await this.wait(0.17);
    this.show("stand");
    await this.wait(0.42);
  }
  get flown() {
    return this.flight ? Math.min(1, this.flight.time / this.flight.span) : 1;
  }
  stop() {
    this.aim = undefined;
  }
  get walking() {
    return this.aim !== undefined;
  }

  private wish(paw: Paw): Foot {
    return this.goal[
      `${paw.hind ? "hind" : "fore"}${(paw.side === 1) === Math.cos(this.heading * degree) >= 0 ? "Near" : "Far"}` as Leg
    ];
  }
  private ground(fx: number, paw: Paw) {
    const [cos, sin] = [Math.cos(this.heading * degree), Math.sin(this.heading * degree)];
    const wide = paw.side * (paw.hind ? 8 : 7);
    return { x: this.x + fx * cos - wide * sin, z: fx * sin + wide * cos };
  }

  tick(step: number) {
    for (let left = Math.min(step, 0.2); left > 0; left -= 1 / 60) this.move(Math.min(left, 1 / 60));
    if (this.wanting.length) {
      const over = this.wanting.filter(({ until }) => until());
      if (over.length) {
        this.wanting = this.wanting.filter((item) => !over.includes(item));
        for (const { done } of over) done();
      }
    }
  }

  private move(step: number) {
    this.clock += step;
    if (this.flight) {
      this.flight.time += step;
      const part = this.flown;
      this.goal = part < 0.3 ? poses.spring : part < 0.6 ? poses.float : poses.reach;
      this.tilt = this.lean.follow(this.flight.lean(part), step);
      if (part >= 1) this.flight = undefined;
    } else this.tilt = this.lean.follow(0, step);
    const { goal, clock } = this;
    const slant = this.side === 0 ? this.slant : 180 - this.slant;
    this.heading = this.turn.follow(slant, step);
    const [cos, sin] = [Math.cos(this.heading * degree), Math.sin(this.heading * degree)];

    const ahead = this.aim === undefined ? 0 : (this.aim - this.x) * Math.sign(cos || 1);
    const wanted =
      this.aim === undefined || Math.abs(cos) < 0.7
        ? 0
        : Math.min(this.hurry, Math.sqrt(Math.max(0, 2 * 62 * (ahead - 1))), this.speed + 105 * step);
    this.speed = wanted < this.speed ? Math.max(wanted, this.speed - 190 * step) : wanted;
    this.x += this.speed * step * Math.sign(cos || 1);
    if (this.aim !== undefined && Math.abs(cos) >= 0.7 && ahead < 1.6) {
      this.aim = undefined;
      this.speed = 0;
    }

    const going = clamp(this.speed / 30, 0, 1);
    const stride = 40 + 40 * clamp(this.speed / 80, 0, 1.3);
    const duty = 0.64;
    this.phase += (this.speed / stride) * step;
    const wave = (offset: number, times = 1) => Math.sin((this.phase * times + offset) * 2 * Math.PI) * going;

    const airborne = this.paws.filter(({ swing, loose }) => swing < 1 || loose);
    for (const paw of this.paws) {
      const [fx, fy, lean] = this.wish(paw);
      const reach = stride * duty * going;
      const home = this.ground(fx, paw);
      const behind = (home.x - paw.x) * cos + (home.z - paw.z) * sin;
      const beat = (((this.phase + paw.beat) % 1) + 1) % 1;
      const start = (span: number, high: number) => {
        Object.assign(paw, { swing: 0, span, high, fromX: paw.x, fromZ: paw.z, fromY: paw.y, loose: false });
      };
      if (fy < -0.5 || this.flight) paw.loose = true;
      else if (paw.loose) start(0.3, 0);
      if (paw.loose) {
        const pull = 1 - Math.exp(-step * (this.flight ? 20 : 11));
        paw.x += (home.x - paw.x) * pull;
        paw.z += (home.z - paw.z) * pull;
        paw.y += (fy - paw.y) * pull;
        paw.lean += (lean - paw.lean) * pull;
        continue;
      }
      paw.wait = Math.max(0, paw.wait - step);
      if (paw.swing >= 1) {
        const far = Math.hypot(home.x - paw.x, home.z - paw.z);
        if (this.speed > 7) {
          if ((beat > duty && beat < duty + 0.22 && behind > -2) || behind > stride * 0.62)
            start(clamp(((1 - duty) * stride) / this.speed, 0.14, 0.34), 14);
        } else if (
          far > 3.2 &&
          paw.wait === 0 &&
          airborne.length < 2 &&
          !airborne.some(({ hind }) => hind === paw.hind)
        ) {
          start(clamp(0.17 + far * 0.0028, 0.18, 0.34), clamp(far * 0.22, 2.5, 9));
          airborne.push(paw);
        }
      }
      let lift = 0;
      if (paw.swing < 1) {
        paw.swing = Math.min(1, paw.swing + step / paw.span);
        const rest = (1 - paw.swing) * paw.span * this.speed;
        const target = this.ground(fx + reach / 2 + rest, paw);
        const t = ease(paw.swing);
        lift = Math.sin(Math.PI * paw.swing) ** 1.1;
        paw.x = mix(paw.fromX, target.x, t);
        paw.z = mix(paw.fromZ, target.z, t);
        paw.y = mix(paw.fromY, 0, t) - lift * paw.high * (paw.hind ? 0.9 : 1);
        if (paw.swing === 1) {
          paw.y = 0;
          paw.wait = 0.05;
        }
      }
      const upright = clamp((-this.pair.pelvis[1].at - 44) / 20, 0, 1);
      const back = clamp(0.5 + behind / Math.max(26, reach), 0, 1);
      const roll = paw.hind ? mix(20, -34, back ** 1.5) - 1 : mix(18, -26, back ** 1.7) - 4.5;
      const curl = lift * (paw.high / 14) * (paw.hind ? 34 : 62) * upright;
      paw.lean +=
        (lean + roll * upright * (paw.swing < 1 ? 0.5 : 1) - curl - paw.lean) * (1 - Math.exp(-step * 20));
    }

    const asleep = goal.eyes < 0.1 && this.rest !== "sit";
    const still = 1 - going;
    if (clock > this.lookAt) {
      this.wander = asleep ? 0 : Math.random() < 0.45 ? 0 : between(-18, 42);
      this.lookAt = clock + between(1.4, 4.6);
    }
    let look = goal.yaw + this.wander * still;
    let lift = 0;
    if (this.glance && !asleep) {
      const headX = this.x + this.pair.head[0].at * cos;
      const dx = this.glance.x - headX;
      const dy = this.pair.head[1].at - this.glance.y;
      const wide = Math.atan2(150, dx) / degree;
      look = clamp((wide - this.heading) * (Math.abs(cos) > 0.2 ? Math.sign(cos) : 1), -20, 108);
      lift = clamp(Math.atan2(dy, Math.hypot(dx, 150)) / degree, -34, 38) - goal.pitch;
    }
    const lead = clamp((slant - this.heading) * 0.5 * Math.sign(cos || 1), -30, 60);
    const yaw = this.gaze.follow(look + lead, step);

    const breath = Math.sin(clock * (asleep ? 1.6 : 2.4));
    const quick = goal.mouth > 0 || goal.tuck > 0.3;
    const values = {} as Record<Single, number>;
    for (const name of Object.keys(singles) as Single[])
      values[name] = this.single[name].follow(
        goal[name] + (name === "pitch" ? lift : 0),
        step,
        asleep && name === "eyes" ? 0.5 : undefined,
      );
    let { eyes, ears } = values;
    if (clock > this.blinkAt) {
      const t = (clock - this.blinkAt) / 0.2;
      if (t > 1) this.blinkAt = clock + (Math.random() < 0.2 ? 0.1 : between(1.9, 6.2));
      else eyes *= Math.abs(1 - 2 * t);
    }
    if (clock > this.twitchAt) {
      const t = (clock - this.twitchAt) / 0.26;
      if (t > 1) this.twitchAt = clock + (Math.random() < 0.35 ? 0.12 : between(2.6, 9));
      else ears += Math.sin(t * Math.PI) * 0.45;
    }
    const two = (name: keyof typeof pairs): [number, number] => [
      this.pair[name][0].follow(goal[name][0], step, quick && name === "head" ? 0.11 : undefined),
      this.pair[name][1].follow(goal[name][1], step, quick && name === "head" ? 0.11 : undefined),
    ];
    const [pelvis, chest, head] = [two("pelvis"), two("chest"), two("head")];
    const sway = Math.sin(clock * 0.7) * 0.7 * still * (asleep ? 0 : 1);
    pelvis[0] += sway * 0.5;
    pelvis[1] += wave(0.1, 2) * 1.4;
    chest[0] += sway;
    chest[1] += wave(0.35, 2) * 1.6 + breath * 0.25;
    head[0] += sway * 1.2 + wave(0.5, 2) * 0.9;
    head[1] += wave(0.6, 2) * 1 - breath * 0.4;
    const tail = this.tail.map((spring, i) => spring.follow(goal.tail[i], step)) as Pose["tail"];
    const wag = asleep ? 1.5 : 6;
    tail[0] += wave(0) * 3;
    tail[1] += wave(0.1) * 5;
    tail[2] += wave(0.25) * 8 + Math.sin(clock * 1.1) * wag * 0.6;
    tail[3] +=
      wave(0.4) * 11 +
      Math.sin(clock * 1.1 - 0.9) * wag * 2.2 +
      Math.max(0, Math.sin(clock * 0.37)) ** 12 * 24;

    const foot = (paw: Paw): Foot => {
      const [dx, dz] = [paw.x - this.x, paw.z];
      return [dx * cos + dz * sin, paw.y, paw.lean, dz * cos - dx * sin];
    };
    const [a, b, c, d] = this.paws;
    const turned = cos >= 0 ? [a, b, c, d] : [c, d, a, b];
    this.pose = {
      ...values,
      eyes,
      ears,
      yaw,
      pelvis,
      chest,
      head,
      tail,
      girth: values.girth + breath * 0.011 * still,
      arch: values.arch + wave(0.2, 2) * 1.2,
      hindNear: foot(turned[0]),
      foreNear: foot(turned[1]),
      hindFar: foot(turned[2]),
      foreFar: foot(turned[3]),
    };
  }

  drawing(): Drawing {
    return draw(this.pose, this.heading, this.dark);
  }
}
