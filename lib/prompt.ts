// What a person pastes to their coding agent to start using the design system.
import { site } from "./sections";

const registries = `"registries": { "@a5o": "${site}/r/{name}.json" }`;

const basics = `First read ${site}/llms.txt. It has the design rules and the list of components.

The project needs React, Tailwind 4 and a components.json. If it has no components.json, run \`bunx --bun shadcn@latest init\`. Add this to it:

${registries}`;

export const onboarding = `Set up the a5o design system in this project.

${basics}

Then:
1. Run \`bunx --bun shadcn@latest add @a5o/all\`.
2. Check that the fonts load. The theme installs Inter, Newsreader and Fragment Mono as --font-sans, --font-serif and --font-mono.
3. Check that the project builds.
4. Set up the design system's lint rules, which use https://github.com/shadcn-ui/lint: run \`bunx --bun shadcn@latest add @a5o/lint\`. If the project already has a lint config, add the rules to it instead of replacing it. Add a lint script, run it, and tell me what it reports.
5. List the existing screens that break the rules, and ask me before restyling them.
6. Ask me if I want the design system's agent skill installed. If I do, run \`npx skills add sergiosegrera/design-system\`.

From now on, follow the rules in llms.txt for any UI work here: use these components before writing new ones.`;

export const componentPrompt = (title: string, item: string) => `Add the ${title} component from the a5o design system to this project.

${basics}

Then run \`bunx --bun shadcn@latest add @a5o/${item}\`, use the component where I need it, follow the rules in llms.txt, and check that the project builds.`;
