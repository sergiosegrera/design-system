import { readFile } from "node:fs/promises";
import type { Metadata } from "next";
import { PictureRules } from "@/components/demos/pictures";
import { CodeBlock } from "@/components/ui/code-block";
import { Illustration } from "@/components/ui/feedback";
import { illustrations } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Illustrations",
  description: "Monochrome hand-drawn line illustrations for the a5o design system, and the image prompt that makes more of them.",
  alternates: { canonical: "/illustrations" },
};

const principles = [
  ["Draw one subject", "You should understand it in a second."],
  ["Keep it simple", "Draw a flat front view with one simple form, repeated or alone."],
  ["Give characters dot eyes", "Do not add a mouth, animals or jokes."],
  ["Use lines only", "Do not add a background or fills. The drawing takes the text color."],
];

export default async function Page() {
  // The prompt comes from the skill's guide, so the two can't disagree.
  const guide = await readFile("skills/illustrations/SKILL.md", "utf8");
  const prompt = guide.split("```text\n")[1]!.split("```")[0]!.trimEnd();
  return (
    <div className="flex max-w-200 flex-col gap-8">
      <h1 className="font-serif text-3xl leading-9">Illustrations</h1>

      {illustrations.map(({ group, items }) => (
        <section key={group} className="flex flex-col gap-3">
          <h2 className="font-serif text-2xl leading-8">{group}</h2>
        <ul className="grid gap-4 sm:grid-cols-2">
          {items.map(({ name, title, use }) => (
            <li key={name} className="flex flex-col gap-3 rounded-xl bg-muted p-4">
              <div className="flex justify-center">
                <Illustration src={`/illustrations/${name}.png`} />
              </div>
              <div className="flex items-end justify-between gap-4">
                <div>
                  <h3 className="font-medium">{title}</h3>
                  <p className="text-xs text-muted-foreground">{use}</p>
                </div>
                <a href={`/illustrations/${name}.png`} download className="touch-target relative text-xs font-medium">Download</a>
              </div>
            </li>
          ))}
        </ul>
        </section>
      ))}

      <PictureRules />

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Drawing rules</h2>
        <dl className="grid gap-4 sm:grid-cols-2">
          {principles.map(([title, detail]) => (
            <div key={title}>
              <dt className="font-medium">{title}</dt>
              <dd className="text-xs leading-5 text-muted-foreground">{detail}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="flex flex-col gap-3">
        <h2 className="font-serif text-2xl leading-8">Make new illustrations</h2>
        <p className="text-xs leading-5 text-muted-foreground">Use GPT Image 2.6 Flare with a transparent background. Change only the subject, and attach the hands and the page drawing as style references.</p>
        <CodeBlock fill file="Prompt" lang="text" code={prompt} />
      </section>
    </div>
  );
}
