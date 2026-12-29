// Copies what a project needs into the skill, so the skill works on its own.
import { cp, rm } from "node:fs/promises";

export const copies = [
  [".oxlintrc.json", "skills/design-system/assets/.oxlintrc.json"],
  ["app/tokens.css", "skills/design-system/assets/tokens.css"],
  ["app/globals.css", "skills/design-system/assets/globals.css"],
  ["lib/cn.ts", "skills/design-system/assets/lib/cn.ts"],
  ...[...new Bun.Glob("*.tsx").scanSync("components/ui")].map((file) => [`components/ui/${file}`, `skills/design-system/assets/components/ui/${file}`]),
] as [string, string][];

if (import.meta.main) {
  await rm("skills/design-system/assets", { recursive: true, force: true });
  for (const [from, to] of copies) await cp(from, to, { recursive: true });
  const { rules } = await import("../lib/rules");
  const body = Object.entries(rules)
    .map(([group, items]) => `## ${group}\n\n${items.map(([title, detail]) => `- **${title}.** ${detail}`).join("\n")}`)
    .join("\n\n");
  await Bun.write("skills/design-system/references/rules.md", `# Rules\n\n${body}\n`);
}
