# Design system

Flat, borderless, monochrome, with One Light and One Dark accents.

- `design-system.fig`: the design, made in [OpenPencil](https://openpencil.dev).
- `app/`, `components/`: the website, in Next.js and Tailwind on [ui-sdk](https://ui-sdk.dev). `components/ui/` and `components/icons/` are the parts meant for reuse.
- `skills/design-system/`: an agent skill with the rules, tokens and components.
- `skills/illustrations/`: an agent skill with the drawing style, its prompt and the full-size drawings.
- `skills/icons/`: an agent skill for drawing SVG icons with the same line, with the strokes of every icon.

```sh
bun install
bun run dev      # http://127.0.0.1:3000
bun run check    # types, tests, build
bun run skill    # refresh the skill after changing components, tokens or rules
bun run illustrations  # remake the served drawings after changing the full-size ones
bun run icons    # redraw public/icons and components/icons after changing the strokes
```

To install the skill in another project or agent:

```sh
npx skills add sergiosegrera/design-system
```

To use your local copy in Claude Code everywhere, so edits apply right away:

```sh
ln -s "$PWD/skills/design-system" ~/.claude/skills/design-system
```

## shadcn registry

The site serves the registry at `https://design.a5o.dev/r/{name}.json`. Add `"registries": { "@a5o": "https://design.a5o.dev/r/{name}.json" }` to a project's `components.json`, then `bunx --bun shadcn@latest add @a5o/all`.

Projects can also install straight from GitHub:

```sh
bunx --bun shadcn@latest add sergiosegrera/design-system/all
bunx --bun shadcn@latest add sergiosegrera/design-system/button
bunx --bun shadcn@latest add sergiosegrera/design-system/ink-bell
```

`registry.json` is generated: run `bun run registry` after changing components, icons or tokens. `bun run build` also writes `public/r/`. Set `REGISTRY_URL` to build it for another address.

`app/tokens.css` mirrors the Theme variables in the design file. Changing one does not change the other.

Agents can read `https://design.a5o.dev/llms.txt`, which the build generates.

## License

MIT
