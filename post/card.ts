export interface Card {
  name: string;
  email: string;
  message: string;
}

const limits = { name: 80, email: 160, message: 3000 };
const oneLine = (text: string) => text.replace(/\s+/g, " ").trim();

export function readCard(input: unknown): Card | null {
  if (typeof input !== "object" || input === null) return null;
  const { name, email, message } = input as Record<string, unknown>;
  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") return null;
  const card = { name: oneLine(name), email: email.trim(), message: message.trim() };
  if (!card.name || card.name.length > limits.name) return null;
  if (card.message.length < 2 || card.message.length > limits.message) return null;
  if (card.email.length > limits.email || !/^[^\s@<>",;:]+@[^\s@<>",;:]+\.[^\s@<>",;:]{2,}$/.test(card.email))
    return null;
  return card;
}

export const isTrap = (input: unknown) =>
  typeof input === "object" && input !== null && Boolean((input as Record<string, unknown>).website);

export function limiter(max: number, windowMs: number) {
  const visits = new Map<string, number[]>();
  return (visitor: string, now = Date.now()) => {
    for (const [key, times] of visits) if (times.at(-1)! <= now - windowMs) visits.delete(key);
    const recent = (visits.get(visitor) ?? []).filter((time) => time > now - windowMs);
    if (recent.length >= max) return false;
    visits.set(visitor, [...recent, now]);
    return true;
  };
}
