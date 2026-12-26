export type Shape = "large" | "wide" | "small";
export interface Placed<T> {
  item: T;
  shape: Shape;
  side?: "left" | "right";
}

export function arrange<T>(items: T[], isLarge: (item: T) => boolean): Placed<T>[] {
  const large = items.filter(isLarge);
  const small = items.filter((item) => !isLarge(item));
  let blocks = Math.min(large.length, Math.floor(small.length / 4));
  if (blocks > 0 && (large.length + small.length - blocks * 5) % 2 === 1) blocks -= 1;
  const placed: Placed<T>[] = [];
  for (let block = 0; block < blocks; block += 1) {
    placed.push({ item: large.shift()!, shape: "large", side: block % 2 ? "right" : "left" });
    placed.push(...small.splice(0, 4).map((item) => ({ item, shape: "small" as const })));
  }
  const halves = [
    ...large.map((item) => ({ item, shape: "large" as const })),
    ...small.map((item) => ({ item, shape: "wide" as const })),
  ];
  placed.push(
    ...halves.map((half, i) => ({ ...half, side: i % 2 ? ("right" as const) : ("left" as const) })),
  );
  return placed;
}
