import type { AddressInfo } from "node:net";
import { afterEach, describe, expect, it } from "vitest";
import { limiter, readCard, type Card } from "../post/card";
import { postOffice, type Send } from "../post/server";

const site = "https://nathan-ferre.fr";
const good = { name: "Ada", email: "ada@example.org", message: "Bonjour" };
let close = () => {};
afterEach(() => close());

async function office(send: Send) {
  const server = postOffice(send, [site]).listen(0, "127.0.0.1");
  close = () => server.close();
  await new Promise((ready) => server.once("listening", ready));
  const url = `http://127.0.0.1:${(server.address() as AddressInfo).port}/api/carte/`;
  return (body: unknown, headers: Record<string, string> = {}) =>
    fetch(url, {
      method: "POST",
      headers: { origin: site, "content-type": "application/json", ...headers },
      body: JSON.stringify(body),
    }).then(({ status }) => status);
}

describe("a postcard", () => {
  it("reaches the sender once", async () => {
    const sent: Card[] = [];
    expect(await (await office(async (card) => sent.push(card)))(good)).toBe(204);
    expect(sent).toEqual([good]);
  });

  it("is refused when incomplete, from elsewhere or too long", async () => {
    const sent: Card[] = [];
    const post = await office(async (card) => sent.push(card));
    expect(await post({ ...good, email: "ada" })).toBe(400);
    expect(await post({ ...good, message: "a".repeat(3001) })).toBe(400);
    expect(await post(good, { origin: "https://example.org" })).toBe(403);
    expect(await post(good, { "content-type": "text/plain" })).toBe(415);
    expect(sent).toHaveLength(0);
  });

  it("is dropped in silence when the hidden field is filled", async () => {
    const sent: Card[] = [];
    expect(await (await office(async (card) => sent.push(card)))({ ...good, website: "x" })).toBe(204);
    expect(sent).toHaveLength(0);
  });

  it("says so when the mail cannot leave", async () => {
    expect(
      await (
        await office(async () => {
          throw new Error("down");
        })
      )(good),
    ).toBe(502);
  });

  it("stops after three cards from the same visitor", async () => {
    const post = await office(async () => {});
    expect([await post(good), await post(good), await post(good), await post(good)]).toEqual([
      204, 204, 204, 429,
    ]);
  });
});

it("keeps line breaks out of the name and the address", () => {
  expect(readCard({ ...good, name: "Ada\r\nBcc: x@y.fr" })?.name).toBe("Ada Bcc: x@y.fr");
  expect(readCard({ ...good, email: "a@b.fr\r\nBcc: x@y.fr" })).toBeNull();
});

it("forgets old visits", () => {
  const allow = limiter(1, 1000);
  expect([allow("a", 0), allow("a", 500), allow("a", 1600)]).toEqual([true, false, true]);
});
