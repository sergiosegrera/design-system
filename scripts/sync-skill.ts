// Copies what a project needs into the skill, so the skill works on its own.
import { cp, rm } from "node:fs/promises";
import { rules } from "../lib/rules";
import { libs } from "./registry";

export const copies = [
  [".oxlintrc.json", "skills/design-system/assets/.oxlintrc.json"],
  ["app/tokens.css", "skills/design-system/assets/tokens.css"],
  ["app/globals.css", "skills/design-system/assets/globals.css"],
  ...libs.map(({ name }) => [`lib/${name}.ts`, `skills/design-system/assets/lib/${name}.ts`]),
  ...[...new Bun.Glob("*.tsx").scanSync("components/ui")].map((file) => [`components/ui/${file}`, `skills/design-system/assets/components/ui/${file}`]),
  ["components/icons/ink-icon.tsx", "skills/icons/assets/ink-icon.tsx"],
] as [string, string][];

const list = (items: readonly (readonly [string, string])[]) => items.map(([title, detail]) => `- **${title}.** ${detail}`).join("\n");

/** The icons and illustrations skills install on their own, so each guide carries the rules for choosing between the two. */
export const guides = ["skills/icons/SKILL.md", "skills/illustrations/SKILL.md"];
export const withPictureRules = (guide: string) =>
  guide.replace(/(## Icon or illustration\n)[^]*?(?=\n## )/, (_, heading) => `${heading}\n${list(rules["Icon and illustration"])}\n`);

if (import.meta.main) {
  await rm("skills/design-system/assets", { recursive: true, force: true });
  for (const [from, to] of copies) await cp(from, to, { recursive: true });
  const body = Object.entries(rules)
    .map(([group, items]) => `## ${group}\n\n${list(items)}`)
    .join("\n\n");
  await Bun.write("skills/design-system/references/rules.md", `# Rules\n\n${body}\n`);
  for (const guide of guides) await Bun.write(guide, withPictureRules(await Bun.file(guide).text()));
}
