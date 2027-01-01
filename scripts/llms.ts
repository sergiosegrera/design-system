// Writes public/llms.txt: what an agent needs to use the design system, from the same sources as the site.
import { rules } from "../lib/rules";
import { catalog } from "../lib/catalog";
import { icons, screens, site } from "../lib/sections";
import { registry, repo } from "./registry";

export async function llms() {
  const { items } = await registry();
  const list = (lines: string[]) => lines.join("\n");
  return `# Design system

> A flat, borderless, monochrome UI design system with One Light and One Dark accents, in React and Tailwind on ui-sdk (https://ui-sdk.dev).

Install into a shadcn project by adding \`"registries": { "@a5o": "${site}/r/{name}.json" }\` to components.json, then run \`bunx --bun shadcn@latest add @a5o/all\` (or one item, like \`@a5o/button\`). The theme installs Inter, Newsreader and Fragment Mono as \`--font-sans\`, \`--font-serif\` and \`--font-mono\`, so there is nothing else to load.

## Lint rules

Recommended: install [@shadcn/lint](https://github.com/shadcn-ui/lint) with these rules, so mistakes show up as errors that say how to fix them. Run \`bunx --bun shadcn@latest add @a5o/lint\`, then \`oxlint\` after UI changes. If the project already has a lint config, add the rules to it instead of replacing it.

## Agent skill

The repository has an agent skill with these rules, the tokens and the components. If the user asks for it, install it with \`npx skills add ${repo}\`.

## Rules

${list(Object.entries(rules).flatMap(([group, entries]) => entries.map(([title, detail]) => `- ${group}: ${title}. ${detail}`)))}

## Composing

Components take data as props, and their state can be controlled (\`value\` / \`onValueChange\`, \`open\` / \`onOpenChange\`, \`page\` / \`onPageChange\`) or left to them. Titles take any node, links take \`linkAs\`, and the parts are exported for other arrangements. Change looks with a variant or a prop, since \`cn\` only joins class names.

## Registry items

Each link is JSON with the source code inside.

${list(items.filter((item) => !item.name.startsWith("ink-")).map((item) => `- [${item.name}](${site}/r/${item.name}.json): ${item.description}`))}

## Examples

- [Overview](${site}/): the components and screens in one page
- [Foundations](${site}/docs): tokens and rules
- [Illustrations](${site}/illustrations): line drawings and the image prompt that makes them
- [Icons](${site}/icons): hand-drawn line icons for 24 to 96px, and how to draw more. Import one as a React component, such as \`import { InkArrowLeft } from "@/components/icons"\`, after adding \`@a5o/icons\`, or add only that one with \`@a5o/ink-arrow-left\`. Each SVG is at ${site}/icons/{name}.svg: ${icons.flatMap((group) => group.items.map((item) => item.name)).join(", ")}
${list(catalog.map((item) => `- [${item.title}](${site}/components/${item.slug}): ${item.about}`))}
${list(screens.map((screen) => `- [${screen.title} screen](${site}/screens/${screen.name}): a full sample screen`))}

## Source

- [GitHub](https://github.com/${repo}): the website, the components, the agent skill and the design file
`;
}

if (import.meta.main) await Bun.write("public/llms.txt", await llms());
