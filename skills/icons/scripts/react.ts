// Turns inked SVGs into React components, one file for each icon.
const made = "// Made by ink.ts. Change the strokes, not this file.\n";

/** `arrow-left` is `InkArrowLeft`. */
export const componentName = (name: string) => `Ink${name.replace(/(?:^|-)(\w)/g, (_, letter: string) => letter.toUpperCase())}`;

/** The component of an icon, from the SVG that `ink` makes. */
export const component = (name: string, svg: string) => `${made}import { InkIcon, type InkIconProps } from "./ink-icon";

export function ${componentName(name)}(props: InkIconProps) {
  return <InkIcon {...props}>${svg.match(/<path.*\/>/)![0].replaceAll("stroke-width", "strokeWidth")}</InkIcon>;
}
`;

/** Whether a file holds the component of this icon. shadcn drops the comment on top, so that can't tell. */
export const isIcon = (name: string, file: string) => file.includes(`function ${componentName(name)}(props: InkIconProps)`);

/** One file to import every icon from. */
export const index = (names: string[]) => made + names.sort().map((name) => `export { ${componentName(name)} } from "./${name}";\n`).join("");
