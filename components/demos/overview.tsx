"use client";

import { ArrowRight } from "lucide-react";
import Link from "next/link";
import { ComponentDemo } from "@/components/demos";
import { Button, buttonClass } from "@/components/ui/button";
import { BarChart } from "@/components/ui/chart";
import { Calendar } from "@/components/ui/date";
import { ActionItem, Chip, StatCard, StatusTag } from "@/components/ui/data";
import { Footer } from "@/components/ui/footer";
import { SegmentedControl, Switch } from "@/components/ui/form";
import { Illustration } from "@/components/ui/feedback";
import { LinkArrow } from "@/components/ui/link-arrow";
import { play, setSound, useSound } from "@/components/ui/sound";
import { catalog, type Slug } from "@/lib/catalog";
import { onboarding } from "@/lib/prompt";
import { github, screens } from "@/lib/sections";
import { CopyPrompt } from "./copy-prompt";
import { Frame } from "./frame";

const spend = [9, 14, 13, 18, 16, 7, 5, 15, 20, 17, 22, 16].map((value, index) => ({ label: String(index + 1), value }));
const featured = ["agent", "inbox", "project", "sessions"];

/** A live piece of the system, named after the page that documents it. */
function Tile({ slug, children }: { slug: Slug; children?: React.ReactNode }) {
  const { title } = catalog.find((item) => item.slug === slug)!;
  return (
    <section className="mb-4 flex break-inside-avoid flex-col gap-3 rounded-xl bg-muted/40 p-4">
      <h3 className="text-xs text-muted-foreground">
        <LinkArrow as={Link} href={`/components/${slug}`}>{title}</LinkArrow>
      </h3>
      <div className="flex min-w-0 flex-col items-center">{children ?? <ComponentDemo slug={slug} />}</div>
    </section>
  );
}

function SoundSwitch() {
  const on = useSound();
  return (
    <label className="flex items-center gap-2">
      <Switch
        checked={on}
        onCheckedChange={(next) => {
          setSound(next);
          if (next) play("on");
        }}
      />
      Interface sounds
    </label>
  );
}

const links = (...items: [string, string][]) => items.map(([title, href]) => ({ title, href }));

export function Overview() {
  return (
    <div className="flex flex-col">
      {/* Stops short of the window, so the first components peek in and invite a scroll. */}
      <header className="hero-height flex flex-col items-center justify-center gap-4 text-center">
        <Illustration src="/illustrations/hands.png" />
        <h1 className="max-w-160 font-serif text-3xl leading-9 text-balance">A flat, monochrome design system for apps people work in all day</h1>
        <p className="max-w-140 text-muted-foreground text-balance">
          {catalog.length} components in React and Tailwind, with charts, chat and agent components, optional sounds and trackpad gestures. Copy them into your project with shadcn.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <CopyPrompt prompt={onboarding} />
          <Link href="/components" className={buttonClass()}>Browse components</Link>
        </div>
        <SoundSwitch />
      </header>

      <div className="flex flex-col gap-32 md:gap-40">
      <section aria-labelledby="pieces" className="flex flex-col gap-6">
        <h2 id="pieces" className="font-serif text-2xl leading-8">Components</h2>
        <div className="gap-4 md:columns-2 xl:columns-3">
          <Tile slug="composer" />
          <Tile slug="charts">
            <BarChart title="Spend by day" total="$312.40" data={spend} />
          </Tile>
          <Tile slug="permission-card" />
          <Tile slug="button">
            <div className="flex flex-wrap justify-center gap-2">
              <Button>Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="ghost">Ghost</Button>
              <Button variant="destructive">Delete</Button>
              <Button variant="brand">Brand</Button>
            </div>
          </Tile>
          <Tile slug="stat-card">
            <div className="flex w-full flex-col gap-2">
              <StatCard label="Requests" value="12,480" change="12% this week" good className="w-full" />
              <StatCard label="Spend" value="$312.40" change="4% this week" className="w-full" />
            </div>
          </Tile>
          <Tile slug="question-card" />
          <Tile slug="calendar">
            <Calendar />
          </Tile>
          <Tile slug="action-item">
            <div className="flex w-full flex-col gap-0.5">
              <ActionItem title="Write the release notes" assignee={{ name: "Sam Lee" }} />
              <ActionItem title="Send the follow-up" assignee={{ name: "Alex Kim" }} />
            </div>
          </Tile>
          <Tile slug="code-input" />
          <Tile slug="segmented-control">
            <SegmentedControl label="Filter" items={["All", "Spending", "Income"]} defaultValue="All" />
          </Tile>
          <Tile slug="status-tag">
            <div className="flex flex-wrap items-center justify-center gap-2">
              <StatusTag status="review" />
              <StatusTag status="reviewed" />
              <Chip>report.pdf</Chip>
              <Chip>recap.ts</Chip>
            </div>
          </Tile>
          <Tile slug="timeline" />
          <Tile slug="message-bubble" />
          <Tile slug="toast" />
          <Tile slug="side-drawer" />
          <Tile slug="dropzone" />
        </div>
      </section>

      <section aria-labelledby="screens" className="flex flex-col gap-6">
        <h2 id="screens" className="font-serif text-2xl leading-8">Screens</h2>
        <div className="grid gap-4 lg:grid-cols-2">
          {screens.filter((screen) => featured.includes(screen.name)).map((screen) => (
            <figure key={screen.name} className="min-w-0">
              {/* The picture is a way in, so it takes no clicks or focus of its own. */}
              <Link href={`/screens/${screen.name}`} aria-label={screen.title} className="block rounded-xl">
                <div inert>
                  <Frame src={`/view/${screen.name}`} title={screen.title} width={screen.width} height={screen.height} />
                </div>
              </Link>
              <figcaption className="pt-2 text-xs text-muted-foreground">{screen.title}</figcaption>
            </figure>
          ))}
        </div>
        <Link href="/screens" className="flex items-center gap-1 self-start rounded-lg font-medium">
          All screens <ArrowRight aria-hidden className="size-4" />
        </Link>
      </section>

      <Footer
        linkAs={Link}
        columns={[
          { title: "Start", links: links(["Overview", "/"], ["Foundations", "/docs"], ["Components", "/components"], ["Screens", "/screens"]) },
          { title: "Popular", links: links(["Button", "/components/button"], ["Data table", "/components/data-table"], ["Charts", "/components/charts"], ["Composer", "/components/composer"]) },
          { title: "For agents", links: links(["llms.txt", "/llms.txt"], ["Registry", "/r/registry.json"]) },
          { title: "Source", links: links(["GitHub", github]) },
        ]}
      />
      </div>
    </div>
  );
}
