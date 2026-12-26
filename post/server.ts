import { createServer, type IncomingMessage, type Server } from "node:http";
import { pathToFileURL } from "node:url";
import nodemailer from "nodemailer";
import { isTrap, limiter, readCard, type Card } from "./card.ts";

const maxBytes = 16_384;
export type Send = (card: Card) => Promise<unknown>;

async function readBody(request: IncomingMessage): Promise<unknown> {
  const chunks: Buffer[] = [];
  let size = 0;
  for await (const chunk of request) {
    size += chunk.length;
    if (size > maxBytes) throw new Error("too large");
    chunks.push(chunk);
  }
  return JSON.parse(Buffer.concat(chunks).toString("utf8"));
}

export function postOffice(send: Send, origins: string[]): Server {
  const perVisitor = limiter(3, 10 * 60_000);
  const overall = limiter(40, 60 * 60_000);

  const handle = async (request: IncomingMessage): Promise<number> => {
    if (request.url === "/sante") return 204;
    if (request.url !== "/api/carte/") return 404;
    if (request.method !== "POST") return 405;
    if (!origins.includes(request.headers.origin ?? "")) return 403;
    if (!request.headers["content-type"]?.startsWith("application/json")) return 415;
    const input = await readBody(request).catch(() => null);
    if (isTrap(input)) return 204;
    const card = readCard(input);
    if (!card) return 400;
    const visitor = String(request.headers["x-real-ip"] ?? request.socket.remoteAddress);
    if (!perVisitor(visitor) || !overall("all")) return 429;
    try {
      await send(card);
      return 204;
    } catch (error) {
      console.error("send failed", (error as { code?: string }).code ?? "unknown");
      return 502;
    }
  };

  return createServer({ requestTimeout: 10_000, maxHeaderSize: 8_192 }, async (request, response) => {
    const status = await handle(request);
    response
      .writeHead(status, { "Cache-Control": "no-store", ...(status >= 400 && { Connection: "close" }) })
      .end();
  });
}

function mailer(): Send {
  const { SMTP_HOST, SMTP_USER, SMTP_PASS, MAIL_TO = SMTP_USER } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS)
    throw new Error("SMTP_HOST, SMTP_USER and SMTP_PASS are required");
  const transport = nodemailer.createTransport({
    host: SMTP_HOST,
    port: 465,
    secure: true,
    auth: { user: SMTP_USER, pass: SMTP_PASS },
    connectionTimeout: 8_000,
    greetingTimeout: 8_000,
    socketTimeout: 12_000,
  });
  return ({ name, email, message }) =>
    transport.sendMail({
      from: { name: "Portfolio", address: SMTP_USER },
      to: MAIL_TO,
      replyTo: { name, address: email },
      subject: `Une carte de ${name}`,
      text: `${message}\n\n${name}\n${email}`,
      disableFileAccess: true,
      disableUrlAccess: true,
    });
}

const preview: Send = async ({ name, message }) =>
  console.log(`preview only, nothing sent: ${name}, ${message.length} characters`);

if (import.meta.url === pathToFileURL(process.argv[1] ?? "").href) {
  const send = process.env.POST_PREVIEW ? preview : mailer();
  const origins = (process.env.ORIGINS ?? "https://nathan-ferre.fr,https://www.nathan-ferre.fr").split(",");
  const server = postOffice(send, origins).listen(Number(process.env.PORT ?? 3001));
  process.on("SIGTERM", () => server.close(() => process.exit(0)));
}
