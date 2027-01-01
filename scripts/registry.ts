// Writes registry.json (GitHub installs) from the components. `--hosted <url>` writes a
// copy whose dependencies point at a deployed site, for `shadcn build`.
import { icons } from "../lib/sections";
import { componentName } from "../skills/icons/scripts/react";

export const repo = "sergiosegrera/design-system";

type Item = {
  name: string;
  type: string;
  title: string;
  description: string;
  dependencies?: string[];
  devDependencies?: string[];
  registryDependencies?: string[];
  files?: { path: string; type: string; target?: string }[];
  cssVars?: Record<string, Record<string, string>>;
  font?: { family: string; provider: "google"; import: string; variable: string; subsets: string[]; weight?: string[]; selector?: string; dependency: string };
  css?: Record<string, unknown>;
};

const descriptions: Record<string, string> = {
  tooltip: "A label and shortcut on hover or long press.",
  "action-menu": "A short list of actions from a button.",
  dialog: "A dialog for any content, and a confirmation that waits for its action.",
  "side-drawer": "Details that slide over the page.",
  "bottom-sheet": "A sheet that rises from the bottom of a phone screen.",
  command: "A command palette, with local or searched results.",
  "color-picker": "Swatches in a popover.",
  "overlay-base": "What the overlays share.",
  tabs: "Panels that share one place.",
  pagination: "Move between pages of results.",
  breadcrumbs: "A path that shows where you are.",
  "top-nav": "Top level links with descriptions.",
  "file-tree": "Folders and files.",
  "sidebar-nav": "Sidebar items, grouped under titles.",
  "bottom-nav": "The floating bar on phone screens.",
  "tool-call": "One line for something an agent did, with details to open.",
  "permission-card": "An agent asks before it acts.",
  "question-card": "An agent asks you to choose.",
  dropzone: "Drop files, or browse for them.",
  composer: "The message box.",
  "message-bubble": "A message, with a reaction.",
  "typing-indicator": "Shows that someone is writing.",
  "chart-render": "Flint charts drawn with Vega, without React.",
  "token-input": "Text with tokens in it, suggested after a trigger.",
  "trigger-menu": "Suggestions at the caret after a trigger.",
  "app-form": "TanStack Form with the design system inputs bound to it.",
  markdown: "Markdown in the design system fonts, on TanStack Markdown.",
  agent: "Every agent component from one import.",
  "code-block": "Highlighted code and diffs on TanStack Highlight.",
  files: "File cards, and a stack of them that fans out.",
  book: "A 3D book that turns on hover, in the design system colors.",
  button: "Button with loading state, and Kbd.",
  chat: "Every chat component from one import.",
  chart: "Flint charts drawn with Vega-Lite, themed with the design tokens.",
  consent: "Cookie consent card, and a hook that remembers the answer.",
  data: "Avatar, chips, status tags, stat card, timeline, detail list, action item.",
  "filter-chip": "A removable chip for a filter in use.",
  dnd: "Sortable list and board on dnd kit.",
  "data-table": "Sortable, selectable and filterable table on TanStack Table.",
  accordion: "Sections that open from their headings.",
  date: "Calendar for a day or a range, and a typed date input.",
  feedback: "Note, toast, spinner, progress, skeleton, empty state.",
  form: "Field with errors, inputs, choices, select, segmented control, code input, edit in place.",
  meetings: "Transcript line and level bars.",
  nav: "Every navigation component from one import.",
  overlay: "Every overlay from one import.",
  "link-arrow": "A link whose arrow slides in on hover.",
  footer: "Columns of links for the end of a page.",
  "side-panel": "A panel over the right of the page, sized by dragging its handle and closed by clicking it.",
  "sidebar-layout": "A sidebar beside the page that opens and closes, and can move into a drawer on phones.",
  "use-swipe": "Two-finger trackpad swipes, for closing what can be dragged away.",
  sound: "Optional interface sounds, synthesized in code.",
  sparkline: "A small inline trend line, without axes.",
  "scroll-area": "Scroll area with edge fades and no native scrollbar.",
};

/** The shared code in lib/ that components import. Each is an item of its own. */
export const libs = [
  { name: "cn", title: "cn", description: "Joins class names." },
  { name: "use-controllable", title: "Use Controllable", description: "State that an app can control, or leave to the component." },
];

// Installed with the theme: next/font in Next.js, Fontsource elsewhere.
// Without a selector, shadcn applies each font to <html> and the last one wins.
const fonts: Item[] = [
  { name: "font-inter", type: "registry:font", title: "Inter", description: "The interface font.", font: { family: "'Inter Variable', system-ui, sans-serif", provider: "google", import: "Inter", variable: "--font-sans", subsets: ["latin"], dependency: "@fontsource-variable/inter" } },
  { name: "font-newsreader", type: "registry:font", title: "Newsreader", description: "The heading font.", font: { family: "'Newsreader Variable', Georgia, serif", provider: "google", import: "Newsreader", variable: "--font-serif", selector: "[data-font=serif]", subsets: ["latin"], dependency: "@fontsource-variable/newsreader" } },
  { name: "font-fragment-mono", type: "registry:font", title: "Fragment Mono", description: "The code font.", font: { family: "'Fragment Mono', ui-monospace, monospace", provider: "google", import: "Fragment_Mono", variable: "--font-mono", selector: "code, kbd, pre, samp", subsets: ["latin"], weight: ["400"], dependency: "@fontsource/fragment-mono" } },
];

export async function theme() {
  const tokens = await Bun.file("app/tokens.css").text();
  const light: Record<string, string> = {};
  const dark: Record<string, string> = {};
  for (const [, name, a, b] of tokens.matchAll(/--([\w-]+): light-dark\((#\w+), (#\w+)\);/g)) {
    light[name!] = a!;
    dark[name!] = b!;
  }
  // Colors that are the same in both themes, such as the paper of a file card.
  for (const [, name, value] of tokens.matchAll(/--([\w-]+): (#\w+);/g)) light[name!] = value!;
  const inline: Record<string, string> = {};
  for (const name of Object.keys(light)) inline[`color-${name}`] = `var(--${name})`;
  Object.assign(inline, {
    "text-xxs": "10px",
    "text-xxs--line-height": "14px",
    "radius-sm": "4px",
    "radius-lg": "8px",
    "radius-xl": "12px",
    "animate-caret": "caret 1s step-end infinite",
    "shadow-float": "0 1px 2px #0000000f, 0 4px 16px #00000014",
    "shadow-side": "-8px 0 24px #0000000d",
  });
  return { theme: inline, light, dark };
}

export async function registry(address = (name: string) => `${repo}/${name}`) {
  const items: Item[] = [
    {
      name: "theme",
      type: "registry:theme",
      title: "Theme",
      description: "Colors for light and dark, fonts, corner sizes, the floating shadow and the base styles.",
      registryDependencies: fonts.map((font) => address(font.name)),
      dependencies: ["tailwindcss"],
      cssVars: await theme(),
      css: {
        "@keyframes caret": { "50%": { opacity: "0" } },
        "@utility numeric": { "font-variant-numeric": "tabular-nums", "letter-spacing": "0.025em" },
        // A plain class: shadcn's CSS merge mangles `&::after` nested in an `@utility`.
        "@layer utilities": { "@media (pointer: coarse)": { ".touch-target::after": { content: '""', position: "absolute", inset: "min(0px, calc(50% - 22px))" } } },
        "@utility sheet-bleed": { "box-shadow": "0 48px 0 var(--sheet), 0 96px 0 var(--sheet), 0 144px 0 var(--sheet), 0 192px 0 var(--sheet), 0 240px 0 var(--sheet), 0 288px 0 var(--sheet), 0 336px 0 var(--sheet), 0 384px 0 var(--sheet), var(--shadow-float)" },
        "@media (pointer: coarse)": { "[data-hold]": { "user-select": "none", "-webkit-touch-callout": "none" } },
        "@layer base": {
          "html, body": { "overscroll-behavior": "none" },
          "*": { "scrollbar-width": "none" },
          ':is(button, summary, select, [role="button"], [role="option"], [role^="menuitem"], [role="tab"], [role="radio"], [role="checkbox"], [role="switch"], [role="treeitem"], label:has([role="radio"], [role="checkbox"], [role="switch"], [type="radio"], [type="checkbox"]), [type="checkbox"], [type="radio"], [type="file"]):not(:disabled, [aria-disabled="true"], [data-disabled])': { cursor: "pointer" },
          ":focus-visible": { outline: "1.5px solid var(--accent-blue)", "outline-offset": "2px" },
          ":where(a:focus-visible)": { "border-radius": "var(--radius-sm)" },
          "::selection": { background: "color-mix(in srgb, var(--accent-blue) 28%, transparent)" },
        },
        '[data-slot="scroll-area-viewport"].fade': {
          "--scroll-area-overflow-y-start": "inherit",
          "--scroll-area-overflow-y-end": "inherit",
          "mask-image":
            "linear-gradient(to bottom, transparent, #000 min(32px, var(--scroll-area-overflow-y-start, 0px)), #000 calc(100% - min(32px, var(--scroll-area-overflow-y-end, 0px))), transparent)",
        },
        "#vg-tooltip-element": { visibility: "hidden", position: "fixed", "z-index": "1000", "pointer-events": "none", "border-radius": "8px", background: "var(--foreground)", color: "var(--background)", padding: "4px 8px", "font-family": "var(--font-sans)", "font-size": "12px", "line-height": "16px" },
        "#vg-tooltip-element.visible": { visibility: "visible" },
        "#vg-tooltip-element td": { padding: "0" },
        "#vg-tooltip-element td.key": { "text-transform": "capitalize", "padding-right": "12px", opacity: "0.6" },
        "#vg-tooltip-element td.value": { "text-align": "right", "font-variant-numeric": "tabular-nums" },
        '[data-slot="drawer-backdrop"], [data-slot="dialog-backdrop"]': { background: "var(--overlay)" },
        '[data-slot="dialog-backdrop"]': { transition: "opacity 150ms ease-out" },
        '[data-slot="dialog-backdrop"]:is([data-starting-style], [data-ending-style])': { opacity: "0" },
      },
    },
    ...fonts,
    ...libs.map(({ name, title, description }) => ({ name, type: "registry:lib", title, description, files: [{ path: `lib/${name}.ts`, type: "registry:lib" }] })),
  ];

  const transpiler = new Bun.Transpiler({ loader: "tsx" });
  for (const file of [...new Bun.Glob("*.tsx").scanSync("components/ui")].sort()) {
    const name = file.replace(".tsx", "");
    const path = `components/ui/${file}`;
    const imports = transpiler.scanImports(await Bun.file(path).text()).map((found) => found.path);
    const packages = imports.filter((from) => from.startsWith("@ui-sdk/") || from.startsWith("@tanstack/") || from.startsWith("@dnd-kit/") || from.startsWith("flint-chart") || from.startsWith("vega") || from === "lucide-react").map((from) => from.split("/").slice(0, from.startsWith("@") ? 2 : 1).join("/"));
    // Both packages together, so the two betas never drift apart.
    if (packages.includes("@ui-sdk/react")) packages.push("@ui-sdk/core");
    const local = imports.flatMap((from) => (from.startsWith("@/lib/") ? [from.slice(6)] : from.startsWith("./") ? [from.slice(2)] : []));
    items.push({
      name,
      type: "registry:ui",
      title: name.replace(/(^|-)(\w)/g, (_, dash, letter) => (dash ? " " : "") + letter.toUpperCase()),
      description: descriptions[name] ?? name,
      dependencies: [...new Set(packages)].sort(),
      registryDependencies: ["theme", ...new Set(local)].map(address),
      files: [{ path, type: "registry:ui" }],
    });
  }

  const drawn = icons.flatMap((group) => [...group.items]);
  const iconFile = (file: string) => ({ path: `components/icons/${file}`, type: "registry:component", target: `@components/icons/${file}` });
  items.push({
    name: "icons",
    type: "registry:item",
    title: "Icons",
    description: "Every hand-drawn icon, as React components in components/icons.",
    registryDependencies: [address("ink-icon")],
    files: [iconFile("index.ts"), ...drawn.map(({ name }) => iconFile(`${name}.tsx`))],
  });
  items.push({ name: "ink-icon", type: "registry:component", title: "Ink icon", description: "What every hand-drawn icon is made with, in five sizes. Installed with any icon.", files: [iconFile("ink-icon.tsx")] });
  for (const { name, title } of drawn) {
    items.push({ name: `ink-${name}`, type: "registry:component", title, description: `One hand-drawn icon, ${componentName(name)}.`, registryDependencies: [address("ink-icon")], files: [iconFile(`${name}.tsx`)] });
  }
  items.push({
    name: "lint",
    type: "registry:item",
    title: "Lint rules",
    description: "@shadcn/lint rules that keep a project on the design system, for Oxlint. Run `oxlint`.",
    devDependencies: ["@shadcn/lint", "oxlint"],
    files: [{ path: ".oxlintrc.json", type: "registry:file", target: "~/.oxlintrc.json" }],
  });
  items.push({
    name: "skill",
    type: "registry:item",
    title: "Agent skill",
    description: "The rules and how to apply them, installed into .claude/skills.",
    files: ["SKILL.md", "references/rules.md", "references/components.md", "references/composing.md"].map((file) => ({
      path: `skills/design-system/${file}`,
      type: "registry:file",
      target: `~/.claude/skills/design-system/${file}`,
    })),
  });
  items.push({
    name: "all",
    type: "registry:item",
    title: "Everything",
    description: "The theme and every component.",
    registryDependencies: items.filter((item) => !["icons", "skill", "lint"].includes(item.name) && !item.name.startsWith("ink-")).map((item) => address(item.name)),
  });

  return { $schema: "https://ui.shadcn.com/schema/registry.json", name: "design-system", homepage: `https://github.com/${repo}`, items };
}

export const serialize = (value: unknown) => `${JSON.stringify(value, null, 2)}\n`;

if (import.meta.main) {
  const hosted = process.argv.indexOf("--hosted");
  if (hosted === -1) await Bun.write("registry.json", serialize(await registry()));
  else {
    const base = process.argv[hosted + 1]!.replace(/\/$/, "");
    await Bun.write(".registry/registry.json", serialize(await registry((name) => `${base}/r/${name}.json`)));
  }
}
