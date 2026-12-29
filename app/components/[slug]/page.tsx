import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { Metadata } from "next";
import { ArrowLeft, ArrowRight } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ComponentDemo } from "@/components/demos";
import { CopyPrompt } from "@/components/demos/copy-prompt";
import { CodeBlock } from "@/components/ui/code-block";
import { Collapsible } from "@/components/ui/data";
import { ScrollArea } from "@/components/ui/scroll-area";
import { catalog, ordered } from "@/lib/catalog";
import { componentPrompt } from "@/lib/prompt";

export const dynamicParams = false;

export function generateStaticParams() {
  return catalog.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const item = catalog.find((entry) => entry.slug === slug);
  if (!item) return {};
  return {
    title: item.title,
    description: `${item.about} A React and Tailwind component from the a5o design system, with source and install command.`,
    alternates: { canonical: `/components/${slug}` },
  };
}

function Part({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="flex min-w-0 flex-col gap-3">
      <h2 className="text-xs font-medium text-muted-foreground">{title}</h2>
      {children}
    </section>
  );
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const index = ordered.findIndex((item) => item.slug === slug);
  const item = ordered[index];
  if (!item) notFound();
  const source = await readFile(join(process.cwd(), "components/ui", `${item.file}.tsx`), "utf8");
  const previous = ordered[index - 1];
  const next = ordered[index + 1];
  return (
    // Keyed so a demo's state does not carry over to the next component.
    <article key={item.slug} className="mx-auto flex max-w-200 flex-col gap-8">
      <header className="flex flex-col gap-1">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h1 className="font-serif text-3xl leading-9">{item.title}</h1>
          <CopyPrompt prompt={componentPrompt(item.title, item.file)} />
        </div>
        <p className="text-muted-foreground">{item.about}</p>
      </header>
      <div className="rounded-xl bg-muted/40">
        <ScrollArea label="Preview" contentClassName="flex min-h-80 items-center justify-center-safe p-6 md:p-10 [&_td]:whitespace-nowrap">
          <ComponentDemo slug={item.slug} />
        </ScrollArea>
      </div>
      <Part title="Installation">
        <CodeBlock fill file="Terminal" code={`bunx --bun shadcn@latest add @a5o/${item.file}`} />
      </Part>
      <Part title="Usage">
        <CodeBlock fill file="tsx" code={`import { ${item.use} } from "@/components/ui/${item.file}"`} />
      </Part>
      <Part title="Source">
        <Collapsible summary={`components/ui/${item.file}.tsx`}>
          <CodeBlock fill file={`${item.file}.tsx`} code={source.trimEnd()} />
        </Collapsible>
      </Part>
      <nav aria-label="Previous and next" className="flex justify-between">
        {previous ? <Link href={`/components/${previous.slug}`} className="touch-target relative flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 font-medium"><ArrowLeft aria-hidden className="size-4" />{previous.title}</Link> : <span />}
        {next && <Link href={`/components/${next.slug}`} className="touch-target relative flex items-center gap-2 rounded-lg bg-muted px-3 py-1.5 font-medium">{next.title}<ArrowRight aria-hidden className="size-4" /></Link>}
      </nav>
    </article>
  );
}
