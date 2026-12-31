// Turns drawings into SVG files.
//   bun ink.ts <folder for the SVGs> [your own drawings file]
import { join, resolve } from "node:path";
import { ink, type Stroke } from "./pen";

const [to, from = join(import.meta.dir, "drawings.ts")] = Bun.argv.slice(2);
if (!to) throw new Error("Say where to put the SVGs: bun ink.ts public/icons");
const { drawings } = (await import(resolve(from))) as { drawings: Record<string, Stroke[]> };
for (const [name, strokes] of Object.entries(drawings)) await Bun.write(join(to, `${name}.svg`), ink(name, strokes));
