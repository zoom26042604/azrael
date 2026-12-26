import { describe, expect, it } from "vitest";
import { Body } from "../src/lib/body";
import { draw, poses } from "../src/lib/cat";

async function play(body: Body, seconds: number, each: () => void = () => {}) {
  for (let i = 0; i < seconds * 60; i++) {
    body.tick(1 / 60);
    each();
    await Promise.resolve();
    await Promise.resolve();
  }
}

describe("azrael", () => {
  it("walks to where he is going without ever leaping", async () => {
    const body = new Body("sit");
    body.place(0, 0, "sit");
    void body.walk(-300);
    let last = body.x;
    let step = 0;
    let up = 0;
    await play(body, 9, () => {
      step = Math.max(step, Math.abs(body.x - last));
      last = body.x;
      up = Math.max(
        up,
        [body.pose.hindNear, body.pose.hindFar, body.pose.foreNear, body.pose.foreFar].filter(
          ([, y]) => y < -0.6,
        ).length,
      );
    });
    expect(Math.abs(body.x + 300)).toBeLessThan(4);
    expect(step).toBeLessThan(2);
    expect(up).toBeLessThan(4);
  });

  it("moves smoothly from one rest to the next", async () => {
    for (const rest of ["lie", "loaf", "sleep", "flop", "stand"] as const) {
      const body = new Body("sit");
      void body.settle(rest);
      let head = body.pose.head;
      let jump = 0;
      await play(body, 6, () => {
        jump = Math.max(jump, Math.hypot(body.pose.head[0] - head[0], body.pose.head[1] - head[1]));
        head = body.pose.head;
      });
      expect(body.rest).toBe(rest);
      expect(jump).toBeLessThan(7);
    }
  });

  it("draws every pose from every side", () => {
    for (const pose of Object.values(poses))
      for (let turn = 0; turn <= 180; turn += 30)
        expect(JSON.stringify(draw(pose, turn))).not.toMatch(/NaN|null|Infinity/);
  });
});
