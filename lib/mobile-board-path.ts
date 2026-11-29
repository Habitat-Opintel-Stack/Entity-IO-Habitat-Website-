export type MobileSeat = { c: number; r: number };

/** Find a route through visible tiles, moving one tile horizontally or vertically. */
export function mobileBoardPath(from: MobileSeat, to: MobileSeat, seats: MobileSeat[]): MobileSeat[] {
  const key = ({ c, r }: MobileSeat) => `${c},${r}`;
  const available = new Map(seats.map((seat) => [key(seat), seat]));
  if (!available.has(key(from)) || !available.has(key(to))) return [];
  const queue = [from];
  const previous = new Map<string, string | null>([[key(from), null]]);
  for (let i = 0; i < queue.length; i++) {
    const current = queue[i];
    if (key(current) === key(to)) break;
    for (const [dc, dr] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const next = available.get(key({ c: current.c + dc, r: current.r + dr }));
      if (!next || previous.has(key(next))) continue;
      previous.set(key(next), key(current));
      queue.push(next);
    }
  }
  if (!previous.has(key(to))) return [];
  const path: MobileSeat[] = [];
  let current: string | null = key(to);
  while (current !== null && current !== key(from)) {
    path.push(available.get(current)!);
    current = previous.get(current) ?? null;
  }
  return path.reverse();
}
