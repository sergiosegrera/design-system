// The pen: goes over each stroke twice with a shaky hand, so the line swells and pinches.

/** One line of the pen, as an SVG path. An `over` stroke is a closed shape that hides what was drawn before it. */
export type Stroke = string | { over: string };
type Point = [number, number];

const pen = 3;

/** A rounded rectangle. */
export const box = (x: number, y: number, w: number, h: number, r = 4) =>
  `M${x + r} ${y}H${x + w - r}Q${x + w} ${y} ${x + w} ${y + r}V${y + h - r}Q${x + w} ${y + h} ${x + w - r} ${y + h}H${x + r}Q${x} ${y + h} ${x} ${y + h - r}V${y + r}Q${x} ${y} ${x + r} ${y}Z`;

/** An ellipse, or a circle when there is one radius. */
export const round = (x: number, y: number, rx: number, ry = rx) => {
  const a = rx * 0.5523, b = ry * 0.5523;
  return `M${x} ${y - ry}C${x + a} ${y - ry} ${x + rx} ${y - b} ${x + rx} ${y}C${x + rx} ${y + b} ${x + a} ${y + ry} ${x} ${y + ry}C${x - a} ${y + ry} ${x - rx} ${y + b} ${x - rx} ${y}C${x - rx} ${y - b} ${x - a} ${y - ry} ${x} ${y - ry}Z`;
};

/** A solid dot. With a radius over 1.5 the pen leaves a hole in it. */
export const dot = (x: number, y: number, r = 1.1) => round(x, y, r);

/** A closed shape in front of the strokes before it. */
export const over = (path: string): Stroke => ({ over: path });

const sizes: Record<string, number> = { M: 2, L: 2, H: 1, V: 1, Q: 4, T: 2, C: 6, Z: 0 };

/** Turns a path into points close enough together to measure along. */
function flatten(path: string) {
  const points: Point[] = [];
  let at: Point = [0, 0], turn: Point = [0, 0], last = "";
  for (const [, letter, rest] of path.matchAll(/([A-Za-z])([^A-Za-z]*)/g)) {
    const command = letter!, size = sizes[command];
    const values = (rest!.match(/-?(?:\d+\.?\d*|\.\d+)/g) ?? []).map(Number);
    if (size === undefined || (command === "M" && points.length) || (size ? !values.length || values.length % size : values.length)) {
      throw new Error(`Use one line per stroke, with capital M L H V Q T C Z only: ${path}`);
    }
    if (command === "Z") points.push(points[0]!);
    for (let i = 0; i < values.length; i += size) {
      const v = values.slice(i, i + size);
      const from = at;
      const end: Point = command === "H" ? [v[0]!, from[1]] : command === "V" ? [from[0], v[0]!] : [v.at(-2)!, v.at(-1)!];
      if (command === "M" && !points.length) points.push(end);
      else {
        // T carries on the curve before it.
        const bend: Point = command === "Q" ? [v[0]!, v[1]!] : "QT".includes(last || "-") ? [2 * from[0] - turn[0], 2 * from[1] - turn[1]] : from;
        for (let n = 1; n <= 32; n++) {
          const t = n / 32, u = 1 - t;
          const mix = (k: 0 | 1) =>
            command === "C" ? u ** 3 * from[k] + 3 * u * u * t * v[k]! + 3 * u * t * t * v[k + 2]! + t ** 3 * end[k]
            : command === "Q" || command === "T" ? u * u * from[k] + 2 * u * t * bend[k] + t * t * end[k]
            : u * from[k] + t * end[k];
          points.push([mix(0), mix(1)]);
        }
        turn = bend;
      }
      at = end;
      last = command;
    }
  }
  return points;
}

const inside = ([x, y]: Point, shape: Point[]) =>
  shape.reduce((hit, [ax, ay], i) => {
    const [bx, by] = shape[(i || shape.length) - 1]!;
    return ay > y !== by > y && x < ((bx - ax) * (y - ay)) / (by - ay) + ax ? !hit : hit;
  }, false);

/** The SVG of a drawing. The same name and strokes always give the same lines. */
export function ink(name: string, strokes: Stroke[]) {
  const seed = [...name].reduce((sum, letter) => (sum * 31 + letter.charCodeAt(0)) % 9973, 7);
  const noise = (n: number) => {
    const value = Math.sin(n * 127.1 + seed * 311.7) * 43758.5453;
    return value - Math.floor(value);
  };
  /** Wanders between -1 and 1. */
  const hand = (t: number) => {
    const i = Math.floor(t), f = t - i, ease = f * f * (3 - 2 * f);
    return (noise(i) * (1 - ease) + noise(i + 1) * ease - 0.5) * 2;
  };
  const lines = strokes.map((stroke) => {
    const path = typeof stroke === "string" ? stroke : stroke.over;
    return { points: flatten(path), closed: path.endsWith("Z"), hides: typeof stroke !== "string" };
  });

  const pass = (row: number, shake: number) =>
    lines.map(({ points, closed }, n) => {
      const covers = lines.slice(n + 1).filter((line) => line.hides);
      const lengths = [0];
      for (let i = 1; i < points.length; i++) lengths.push(lengths[i - 1]! + Math.hypot(points[i]![0] - points[i - 1]![0], points[i]![1] - points[i - 1]![1]));
      const total = lengths.at(-1)!, steps = Math.max(closed ? 9 : 3, Math.round(total / (pen * 0.55)));
      let drawn: (Point | undefined)[] = [];
      for (let i = 0, k = 1; i < steps + (closed ? 0 : 1); i++) {
        const want = (total * i) / steps;
        while (k < points.length - 1 && lengths[k]! < want) k++;
        const [ax, ay] = points[k - 1]!, [bx, by] = points[k]!;
        const part = (want - lengths[k - 1]!) / (lengths[k]! - lengths[k - 1]! || 1);
        const point: Point = [ax + (bx - ax) * part, ay + (by - ay) * part];
        const t = i * 0.42 + row * 50 + n * 97;
        drawn.push(covers.some((cover) => inside(point, cover.points)) ? undefined : [point[0] + hand(t) * shake, point[1] + hand(t + 500) * shake]);
      }
      const gap = drawn.indexOf(undefined);
      // A closed line that is partly hidden starts again after the hidden part.
      if (closed && gap > 0) drawn = [...drawn.slice(gap), ...drawn.slice(0, gap)];
      let out = "", from: Point | undefined;
      for (const point of drawn) {
        const to = point?.map((value) => Math.round(value * 10)) as Point | undefined;
        if (to) out += from ? `l${(to[0] - from[0]) / 10} ${(to[1] - from[1]) / 10}` : `M${to[0] / 10} ${to[1] / 10}`;
        from = to;
      }
      return out + (closed && gap < 0 ? "z" : "");
    }).join("").replaceAll(" -", "-");

  return `<svg xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 64 64" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round"><path stroke-width="${(pen * 0.86).toFixed(1)}" d="${pass(1, pen * 0.17)}"/><path stroke-width="${(pen * 0.66).toFixed(1)}" d="${pass(2, pen * 0.3)}"/></svg>\n`;
}
