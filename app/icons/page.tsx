import { readFile } from "node:fs/promises";
import type { Metadata } from "next";
import { PictureRules } from "@/components/demos/pictures";
import * as inkIcons from "@/components/icons";
import { CodeBlock } from "@/components/ui/code-block";
import { icons } from "@/lib/sections";
import { drawings } from "@/skills/icons/scripts/drawings";
import { componentName } from "@/skills/icons/scripts/react";

export const metadata: Metadata = {
  title: "Icons",
  description: "Hand-drawn monochrome SVG icons for the a5o design system, and a guide to drawing more in the same style.",
  alternates: { canonical: "/icons" },
};

const { InkGlobe, InkLamp, InkMug } = inkIcons;

/** The 64 by 64 sheet an icon is drawn on, with the edge its strokes stay inside. */
function Sheet({ children }: { children?: React.ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" fill="none" strokeWidth="0.5" className="size-32 stroke-border">
      {Array.from({ length: 9 }, (_, i) => <path key={i} d={`M${i * 8} 0V64M0 ${i * 8}H64`} />)}
      <rect x="5" y="5" width="54" height="54" strokeDasharray="2 2" className="stroke-muted-foreground" />
      {children}
    </svg>
  );
}

// One picture for each step of the guide.
const pictures = [
  <Sheet key="sheet" />,
  <Sheet key="strokes">
    {drawings.mug!.map((stroke) => typeof stroke === "string" && <path key={stroke} d={stroke} strokeWidth="1" className="stroke-foreground" />)}
  </Sheet>,
  <div key="ink" className="relative">
    <Sheet />
    <div className="absolute inset-0 flex scale-200 items-center justify-center">
      <InkMug size="lg" />
    </div>
  </div>,
  <div key="look" className="flex flex-col items-center gap-4">
    {(["xs", "xl"] as const).map((size) => (
      <div key={size} className="flex gap-4">
        <InkLamp size={size} />
        <InkMug size={size} />
      </div>
    ))}
  </div>,
];

export default async function Page() {
  // The words come from the skill's guide, so the two can't disagree.
  const guide = await readFile("skills/icons/SKILL.md", "utf8");
  const section = (title: string) => guide.split(`## ${title}\n`)[1]!.split("\n#")[0]!;
  const points = (title: string) => [...section(title).matchAll(/^(?:-|\d\.) \*\*(.+?)\.\*\* (.+)$/gm)].map(([, name, detail]) => [name!, detail!.replaceAll("`", "")] as const);
  const code = (title: string, lang: string) => section(title).split(`\`\`\`${lang}\n`)[1]!.split("```")[0]!.trimEnd();
  return (
    <div className="flex max-w-200 flex-col gap-8">
      <div className="flex flex-col gap-1">
        <h1 className="font-serif text-3xl leading-9">Icons</h1>
        <p className="text-muted-foreground">Small drawings for 24 to 96px. Buttons, menus and fields use Lucide at 16px. Click an icon to download its SVG.</p>
      </div>

      {icons.map(({ group, items }) => (
        <section key={group} className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl leading-8">{group}</h2>
          <ul className="grid grid-cols-4 gap-2 md:grid-cols-8">
            {items.map(({ name, title }) => {
              const Icon = inkIcons[componentName(name) as keyof typeof inkIcons];
              return (
                <li key={name}>
                  <a href={`/icons/${name}.svg`} download aria-label={`Download ${title}`} className="flex h-full flex-col items-center gap-2 rounded-xl bg-muted px-1 pt-4 pb-2 text-center hover:bg-border">
                    <Icon />
                    <span className="text-xs">{title}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>
      ))}

      <PictureRules />

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Drawing rules</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {points("Drawing rules").map(([title, detail]) => (
            <div key={title}>
              <dt className="font-medium">{title}</dt>
              <dd className="text-xs leading-5 text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Draw a new icon</h2>
        <ol className="grid gap-4 sm:grid-cols-2">
          {points("Draw a new one").map(([title, detail], i) => (
            <li key={title} className="flex flex-col gap-3">
              <div className="flex h-48 items-center justify-center rounded-xl bg-muted">{pictures[i]}</div>
              <div>
                <h3 className="font-medium">{i + 1}. {title}</h3>
                <p className="text-xs leading-5 text-muted-foreground">{detail}</p>
              </div>
            </li>
          ))}
        </ol>
        <p className="text-xs leading-5 text-muted-foreground">These are the strokes of the mug. The skill has the script that inks them, the strokes of every icon, and helpers for boxes, circles and dots.</p>
        <CodeBlock fill file="drawings.ts" lang="ts" code={code("Draw a new one", "ts")} />
        <CodeBlock fill file="Terminal" code="npx skills add sergiosegrera/design-system --skill icons" />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Have an agent draw them</h2>
        <p className="text-xs leading-5 text-muted-foreground">Change only the subjects. The agent needs to be able to run code and look at pictures.</p>
        <CodeBlock fill file="Prompt" lang="text" code={code("The prompt", "text")} />
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Use an icon</h2>
        <p className="text-xs leading-5 text-muted-foreground">Each icon is its own React component, and your app ships only the ones it imports. It takes the color of the text around it. There are five sizes, and no others.</p>
        <ul className="flex flex-wrap items-end justify-around gap-2 rounded-xl bg-muted p-4">
          {([["xs", 24], ["sm", 32], ["md", 48], ["lg", 64], ["xl", 96]] as const).map(([size, px]) => (
            <li key={size} className="flex flex-col items-center gap-2 text-xs">
              <InkGlobe size={size} />
              <span>{size}, {px}</span>
            </li>
          ))}
        </ul>
        <CodeBlock fill file="tsx" code={code("Putting it on a page", "tsx")} />
        <CodeBlock fill file="Terminal" code={code("Adding icons to a project", "sh")} />
      </section>
    </div>
  );
}
