"use client";

import { Activity, ChartColumn, Code, Coins, Download, Search, House, Link2, MessageSquare, Plus, Route, Settings, Timer } from "lucide-react";
import { useState } from "react";
import { CodeBlock, Dropzone, PermissionCard, QuestionCard, ToolCall } from "@/components/ui/agent";
import { Book } from "@/components/ui/book";
import { Button, Kbd, buttonVariants } from "@/components/ui/button";
import { Composer, MessageBubble, TypingIndicator } from "@/components/ui/chat";
import { ActionItem, Avatar, BarChart, Chip, Collapsible, DataTable, DetailList, LineChart, StatCard, StatusTag, Timeline } from "@/components/ui/data";
import { type Consent, CookieConsent } from "@/components/ui/consent";
import { Calendar } from "@/components/ui/date";
import { Empty, Note, ProgressBar, Skeleton, Spinner, toast } from "@/components/ui/feedback";
import { CheckCircle, Checkbox, CodeInput, Field, InlineEdit, Input, RadioGroup, SearchField, SegmentedControl, Select, Switch, Textarea } from "@/components/ui/form";
import { LevelBars, TranscriptLine } from "@/components/ui/meetings";
import { BottomNav, Breadcrumbs, FileTree, Pager, SidebarItem, TabBar, TopNav } from "@/components/ui/nav";
import { ActionMenu, BottomSheet, ColorPicker, CommandPalette, ConfirmDialog, Hint, SideDrawer } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { rules } from "@/lib/rules";
import type { Slug } from "@/lib/catalog";
import { onboarding } from "@/lib/prompt";
import { CopyPrompt } from "./copy-prompt";
import { site } from "@/lib/sections";

function ConsentDemo() {
  // Kept in the demo only, so trying it doesn't change your real answer.
  const [answer, setAnswer] = useState<Consent>();
  if (answer) {
    return (
      <div className="flex items-center gap-2">
        <p role="status" className="capitalize">{answer}</p>
        <Button variant="secondary" onClick={() => setAnswer(undefined)}>Ask again</Button>
      </div>
    );
  }
  return (
    <CookieConsent onAnswer={setAnswer} className="w-full max-w-96">
      We use cookies to see which pages get used. Is that okay?
    </CookieConsent>
  );
}

function Demo({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="text-xs font-medium text-muted-foreground">{name}</h2>
      <div className="flex flex-wrap items-start gap-4">{children}</div>
    </section>
  );
}

const colors = ["background", "foreground", "muted", "card", "border", "muted-foreground", "brand", "destructive", "accent-blue", "accent-purple", "accent-cyan", "accent-green", "accent-yellow", "accent-orange", "accent-red"];

const spans = [
  { value: "req", label: "/v1/chat/completions", kind: "REQ", color: "muted-foreground", start: 0, duration: 4650 },
  { value: "plan", label: "Plan", kind: "LLM", color: "accent-blue", start: 60, duration: 1320, level: 1 },
  { value: "tool", label: "search_stays", kind: "TOOL", color: "accent-orange", start: 1400, duration: 620, level: 1 },
  { value: "answer", label: "Answer", kind: "LLM", color: "accent-blue", start: 2050, duration: 2550, level: 1 },
  { value: "out", label: "Stream", kind: "OUT", color: "accent-purple", start: 2600, duration: 2010, level: 2 },
];

const trace = [
  { label: "Prompt", icon: MessageSquare, text: "Plan 10 days in Egypt" },
  { label: "Endpoint", icon: Route, text: <code className="font-mono text-xs">/v1/chat/completions</code> },
  { label: "Duration", icon: Timer, text: <span className="numeric">4.65 s</span> },
  { label: "Tokens", icon: Link2, text: <span className="numeric">7,083 in, 526 out</span> },
  { label: "Cost", icon: Coins, text: <span className="numeric">$0.0042</span> },
];

export function Foundations() {
  return (
    <>
      <Demo name="Onboard your agent">
        <div className="flex w-full max-w-140 flex-col items-start gap-2">
          <p className="text-muted-foreground">Paste this into your coding agent, inside your project. It installs the theme and components and follows the rules from then on.</p>
          <CopyPrompt prompt={onboarding} />
        </div>
      </Demo>
      <Demo name="Install">
        <div className="flex w-full max-w-140 flex-col gap-2">
          <p className="text-muted-foreground">Add this to a shadcn project’s components.json, then install the theme, one component or everything.</p>
          <CodeBlock file="components.json" code={`"registries": { "@a5o": "${site}/r/{name}.json" }`} />
          <CodeBlock file="Terminal" code="bunx --bun shadcn@latest add @a5o/all" />
        </div>
      </Demo>
      <Demo name="Color">
        {colors.map((name) => (
          <figure key={name} className="w-28">
            <div className="h-14 rounded-lg" style={{ background: `var(--${name})`, boxShadow: name === "background" ? "var(--shadow-float)" : undefined }} />
            <figcaption className="pt-1 text-xs">{name}</figcaption>
          </figure>
        ))}
      </Demo>
      <Demo name="Type">
        <div className="flex flex-col gap-2">
          <p className="font-serif text-3xl leading-9">Newsreader for headings</p>
          <p>Inter for the interface</p>
          <p className="numeric text-xl font-semibold">$2,138.11</p>
          <p className="font-mono text-xs">bun run test // 0O 1lI</p>
        </div>
      </Demo>
      {Object.entries(rules).map(([group, items]) => (
        <Demo key={group} name={`${group} rules`}>
          <dl className="flex max-w-140 flex-col gap-3">
            {items.map(([title, detail]) => (
              <div key={title}>
                <dt className="font-medium">{title}</dt>
                <dd className="text-muted-foreground">{detail}</dd>
              </div>
            ))}
          </dl>
        </Demo>
      ))}
    </>
  );
}

const Row = ({ children }: { children: React.ReactNode }) => <div className="flex flex-wrap items-center justify-center gap-3">{children}</div>;

const tasks = [
  { title: "Write release notes", owner: "Sam", status: "Done", due: "Thu" },
  { title: "Fix the upload bug", owner: "Sergio", status: "In progress", due: "Fri" },
  { title: "Send the follow-up", owner: "Alex", status: "Blocked", due: "Fri" },
] as const;

function SidebarDemo() {
  const [page, setPage] = useState("Home");
  return (
    <div className="flex w-56 flex-col gap-0.5">
      {([["Home", House], ["Usage", ChartColumn], ["Activity", Activity], ["Settings", Settings]] as const).map(([label, icon]) => (
        <SidebarItem key={label} icon={icon} label={label} active={page === label} onClick={() => setPage(label)} />
      ))}
    </div>
  );
}

function ChatDemo() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="flex w-full max-w-120 flex-col gap-2">
      {sent.map((message, index) => <MessageBubble key={index} from="me">{message}</MessageBubble>)}
      <Composer onSend={(message) => setSent((now) => [...now, message])} />
    </div>
  );
}

export const demos: Record<Slug, () => React.ReactNode> = {
  "action-item": () => (
    <div className="flex w-full max-w-160 flex-col gap-0.5">
      <ActionItem title="Send updated roadmap to all stakeholders" description="Share the revised Q4 roadmap deck with engineering, design and go to market." assignee={{ name: "James Bennett" }} />
      <ActionItem title="Draft technical spec for API redesign" description="Outline the new resource model and migration path, then circulate for review." assignee={{ name: "Sofia Reyes" }} />
      <ActionItem title="Finalize Q4 capacity estimates by Friday" description="Confirm headcount assumptions with engineering leads and lock the numbers." assignee={{ name: "Sofia Reyes" }} defaultChecked />
    </div>
  ),
  avatar: () => <Row>{([20, 24, 32, 40] as const).map((size) => <Avatar key={size} size={size} alt="Sergio" />)}</Row>,
  book: () => (
    <div className="flex flex-wrap items-end justify-center gap-8">
      <Book color="brand" title="How to make AI agents" width={120} variant="simple" />
      <Book color="green" title="Golang 101" icon={<Code aria-hidden className="size-4" />} />
      <Book color="purple" title="Crime and Punishment" width={180} variant="simple" textured />
      <Book color="orange" title="The design of everyday things" />
    </div>
  ),
  "bottom-navigation": () => <BottomNav />,
  "bottom-sheet": () => (
    <BottomSheet trigger="Open bottom sheet" title="Transaction">
      <p className="numeric text-center text-3xl leading-9 font-semibold">−$4.50</p>
      <p className="text-center text-muted-foreground">Cafe Olimpico</p>
    </BottomSheet>
  ),
  breadcrumbs: () => <Breadcrumbs path={["Work", "design-system", "notes.md"]} />,
  button: () => (
    <div className="flex flex-col items-center gap-4">
      {(["sm", "md", "lg"] as const).map((size) => (
        <Row key={size}>
          {(Object.keys(buttonVariants) as (keyof typeof buttonVariants)[]).map((variant) => <Button key={variant} variant={variant} size={size}>{variant}</Button>)}
        </Row>
      ))}
      <Row>
        <Button icon={<Plus aria-hidden className="size-4" />} even>New chat</Button>
        <Button variant="secondary" icon={<Plus aria-hidden className="size-4" />}>New chat</Button>
        <Button variant="secondary" icon={<Download aria-hidden className="size-4" />} edge>Export</Button>
        <Button variant="secondary" icon={<Search aria-hidden className="size-4" />} shortcut="⌘K">Search</Button>
      </Row>
      <Row>
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
        <Button onClick={() => new Promise((done) => setTimeout(done, 1500))}>Press to save</Button>
        <Button variant="ghost" size="icon" aria-label="New chat"><Plus className="size-4" /></Button>
        <Kbd>⌘K</Kbd>
      </Row>
    </div>
  ),
  calendar: () => <div className="flex flex-wrap items-start justify-center gap-4"><Calendar /><Calendar range /></div>,
  charts: () => (
    <Row>
      <BarChart title="Spend by day" total="$312.40" values={[9, 14, 13, 18, 16, 7, 5, 15, 20, 17, 22, 16]} />
      <LineChart title="Requests" total="12,480" series={[{ color: "accent-blue", values: [3, 5, 4, 8, 7, 10, 9, 13] }, { color: "muted-foreground", values: [2, 3, 2, 5, 4, 6, 5, 8] }]} />
    </Row>
  ),
  "check-circle": () => <Row><CheckCircle label="Not done" /><CheckCircle label="Done" defaultChecked /><CheckCircle label="Unavailable" disabled /></Row>,
  checkbox: () => <Checkbox label="Send me a recap" defaultChecked />,
  chip: () => <Row><Chip>report.pdf</Chip><Chip tone="error">report.pdf</Chip></Row>,
  "code-block": () => (
    <div className="w-full max-w-140">
      <CodeBlock file="src/recap.ts" code={'const recap = await summarize(meeting)\nfor (const task of recap.tasks) {\n  await notify(task.owner, "Recap is ready")\n}'} />
    </div>
  ),
  "code-input": () => <CodeInput />,
  collapsible: () => <Collapsible summary="Worked for 12s">Read two files and wrote a draft.</Collapsible>,
  "color-picker": () => <ColorPicker />,
  command: () => <CommandPalette groups={[{ label: "Actions", items: [{ label: "New chat", shortcut: "⌘N" }, { label: "Search files", shortcut: "⌘P" }, { label: "Settings", shortcut: "⌘," }] }]} />,
  composer: () => <ChatDemo />,
  "cookie-consent": () => <ConsentDemo />,
  "data-table": () => <div className="w-full"><DataTable tasks={[...tasks]} /></div>,
  "detail-list": () => <DetailList rows={trace} />,
  dialog: () => <ConfirmDialog trigger="Delete chat" title="Delete this chat?" description="This removes the chat and its files. You can’t undo it." />,
  "dropdown-menu": () => <ActionMenu trigger="Open menu" items={[{ label: "Rename" }, { label: "Duplicate" }, { label: "Delete", destructive: true }]} />,
  dropzone: () => <Dropzone />,
  empty: () => <Empty title="No tasks yet" detail="Action items from your meetings show up here." />,
  "file-tree": () => <FileTree label="Project files" nodes={[{ name: "design-system", children: [{ name: "app", children: [{ name: "page.tsx" }] }, { name: "design-system.fig" }] }]} />,
  "inline-edit": () => <InlineEdit label="Speaker name" defaultValue="Speaker 2" />,
  input: () => (
    <Row>
      <div className="w-64"><Field label="Email" help="We send the recap here."><Input type="email" defaultValue="sam@studio.com" /></Field></div>
      <div className="w-64"><Field label="Email" error="Enter a full email address."><Input type="email" defaultValue="sam@studio" /></Field></div>
    </Row>
  ),
  "level-bars": () => <Row><LevelBars live levels={[0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 1, 0.4, 0.2]} /><LevelBars levels={Array(9).fill(0)} /></Row>,
  "message-bubble": () => (
    <div className="flex w-full max-w-120 flex-col gap-2">
      <MessageBubble reaction="👍 2">The new composer ships Friday.</MessageBubble>
      <MessageBubble from="me">Summarize the meeting and draft the follow-up.</MessageBubble>
    </div>
  ),
  "navigation-menu": () => <TopNav items={[{ label: "Meetings", links: [{ title: "Recordings", detail: "Everything captured on this computer" }, { title: "Recaps", detail: "Summaries and action items" }] }]} />,
  note: () => <Note>Recordings stay on this computer.</Note>,
  pagination: () => <Pager pages={8} />,
  "permission-card": () => <PermissionCard question="Run this command?" command="git push origin main" />,
  progress: () => <div className="w-56"><ProgressBar value={40} label="Upload" /></div>,
  "question-card": () => <QuestionCard question="Who should get the follow-up?" options={["Everyone in the meeting", "Only the people with tasks", "Just me"]} />,
  "radio-group": () => <RadioGroup label="How often" options={["Every meeting", "Weekly"]} defaultValue="Every meeting" />,
  "scroll-area": () => (
    <ScrollArea label="Chats" className="h-40 w-56">
      {["Weekly sync recap", "Fix the upload error", "Pricing page copy", "Trip to Montreal", "Release notes", "Onboarding import", "Q1 planning", "Design review", "Hiring loop"].map((chat) => (
        <p key={chat} className="h-8 px-2 leading-8 text-muted-foreground">{chat}</p>
      ))}
    </ScrollArea>
  ),
  "search-field": () => <SearchField label="Search tasks" />,
  "segmented-control": () => <SegmentedControl label="Filter" items={["All", "Spending", "Income"]} defaultValue="All" />,
  select: () => <div className="w-56"><Select label="How often" items={["Every meeting", "Daily", "Weekly"]} defaultValue="Every meeting" /></div>,
  "side-drawer": () => <SideDrawer trigger="Open side drawer" title="Details"><Timeline label="Trace" spans={spans} /></SideDrawer>,
  sidebar: () => <SidebarDemo />,
  skeleton: () => <Skeleton className="h-8 w-56" />,
  spinner: () => <Spinner />,
  "stat-card": () => <StatCard label="Spent" value="$2,138" change="+8% vs November" />,
  "status-tag": () => <Row><StatusTag status="review" /><StatusTag status="reviewing" /><StatusTag status="reviewed" /></Row>,
  switch: () => <label className="flex items-center gap-2"><Switch defaultChecked /> Notifications</label>,
  tabs: () => <TabBar label="Settings" tabs={[{ value: "General", content: "Name and appearance." }, { value: "Notifications", content: "When to send a summary." }, { value: "Models", content: "Which model answers." }]} />,
  textarea: () => <Textarea aria-label="Notes" placeholder="Add notes for the recap..." className="max-w-80" />,
  timeline: () => <div className="w-full"><Timeline label="Trace" spans={spans} /></div>,
  toast: () => <Button variant="secondary" onClick={() => toast("Recap sent", { description: "Sam and Alex will get it." })}>Show toast</Button>,
  "tool-call": () => <ToolCall verb="Ran" target="bun run test" />,
  tooltip: () => (
    <Hint label="New chat" shortcut="⌘N">
      <Button variant="ghost" size="icon" aria-label="New chat"><Plus className="size-4" /></Button>
    </Hint>
  ),
  transcript: () => (
    <div className="flex w-full max-w-120 flex-col gap-4">
      <TranscriptLine time="00:12" speaker="Sam">The composer ships on Friday.</TranscriptLine>
      <TranscriptLine time="00:31" speaker="Speaker 2">I will write the release notes.</TranscriptLine>
    </div>
  ),
  "typing-indicator": () => <TypingIndicator />,
};

export function ComponentDemo({ slug }: { slug: Slug }) {
  return demos[slug]();
}
