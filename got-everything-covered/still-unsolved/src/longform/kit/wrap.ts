/**
 * Split a title into balanced lines of at most `max` characters (or on explicit "\n").
 * Greedy fill, then the last two lines are rebalanced so a short orphan word is avoided.
 */
export const wrapLines = (title: string, max: number): string[] => {
  if (title.includes("\n")) return title.split("\n").map((l) => l.trim());
  const words = title.trim().split(/\s+/);
  const lines: string[] = [];
  let cur = "";
  for (const w of words) {
    const next = cur ? `${cur} ${w}` : w;
    if (next.length > max && cur) {
      lines.push(cur);
      cur = w;
    } else cur = next;
  }
  if (cur) lines.push(cur);
  if (lines.length >= 2) {
    const a = lines[lines.length - 2].split(" ");
    const b = lines[lines.length - 1].split(" ");
    while (a.length > 1 && b.join(" ").length + a[a.length - 1].length + 1 <= a.slice(0, -1).join(" ").length + 2) {
      b.unshift(a.pop() as string);
    }
    lines[lines.length - 2] = a.join(" ");
    lines[lines.length - 1] = b.join(" ");
  }
  return lines;
};
