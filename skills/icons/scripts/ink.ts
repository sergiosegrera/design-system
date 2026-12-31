// Turns drawings into SVG files, or into React components with --react.
//   bun ink.ts <folder to write to> [your own drawings file] [--react]
import { copyFile, exists } from "node:fs/promises";
import { join, resolve } from "node:path";
import { ink, type Stroke } from "./pen";
import { component, index, isIcon } from "./react";

const react = Bun.argv.includes("--react");
const [to, from = join(import.meta.dir, "drawings.ts")] = Bun.argv.slice(2).filter((arg) => arg !== "--react");
if (!to) throw new Error("Say where to put the icons: bun ink.ts public/icons, or bun ink.ts components/icons --react");
const { drawings } = (await import(resolve(from))) as { drawings: Record<string, Stroke[]> };
for (const [name, strokes] of Object.entries(drawings)) {
  const svg = ink(name, strokes);
  await Bun.write(join(to, react ? `${name}.tsx` : `${name}.svg`), react ? component(name, svg) : svg);
}
if (react) {
  const base = join(to, "ink-icon.tsx");
  if (!(await exists(base))) await copyFile(join(import.meta.dir, "../assets/ink-icon.tsx"), base);
  // Every icon in the folder, so your own drawings join the ones already there.
  const names: string[] = [];
  for (const file of new Bun.Glob("*.tsx").scanSync(to)) {
    const name = file.replace(".tsx", "");
    if (isIcon(name, await Bun.file(join(to, file)).text())) names.push(name);
  }
  await Bun.write(join(to, "index.ts"), index(names));
}
