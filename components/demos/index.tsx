"use client";

import { Activity, ChartColumn, Code, Coins, House, Link2, MessageSquare, Plus, Route, Settings, Timer } from "lucide-react";
import { useState } from "react";
import { CodeBlock, Dropzone, PermissionCard, QuestionCard, ToolCall } from "@/components/ui/agent";
import { Book } from "@/components/ui/book";
import { Button, Kbd, buttonVariants } from "@/components/ui/button";
import { Composer, MessageBubble, TypingIndicator } from "@/components/ui/chat";
import { Avatar, BarChart, Chip, Collapsible, DataTable, DetailList, LineChart, StatCard, StatusTag, Timeline } from "@/components/ui/data";
import { Calendar } from "@/components/ui/date";
import { Empty, Note, ProgressBar, Skeleton, Spinner, toast } from "@/components/ui/feedback";
import { Checkbox, CodeInput, Field, InlineEdit, Input, RadioGroup, SearchField, SegmentedControl, Select, Switch, Textarea } from "@/components/ui/form";
import { LevelBars, TranscriptLine } from "@/components/ui/meetings";
import { BottomNav, Breadcrumbs, FileTree, Pager, SidebarItem, TabBar, TopNav } from "@/components/ui/nav";
import { ActionMenu, BottomSheet, ColorPicker, CommandPalette, ConfirmDialog, Hint, SideDrawer } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { rules } from "@/lib/rules";
import { site, type Section } from "@/lib/sections";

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

const demos: Record<Section, () => React.ReactNode> = {
  foundations: () => (
    <>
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
  ),
  actions: () => (
    <>
      {(["sm", "md", "lg"] as const).map((size) => (
        <Demo key={size} name={`Button, ${size}`}>
          {(Object.keys(buttonVariants) as (keyof typeof buttonVariants)[]).map((variant) => (
            <Button key={variant} variant={variant} size={size}>{variant}</Button>
          ))}
        </Demo>
      ))}
      <Demo name="States">
        <Button disabled>Disabled</Button>
        <Button loading>Loading</Button>
        <Button onClick={() => new Promise((done) => setTimeout(done, 1500))}>Press to save</Button>
      </Demo>
      <Demo name="Icon button and key">
        <Hint label="New chat" shortcut="⌘N">
          <Button variant="ghost" size="icon" aria-label="New chat"><Plus className="size-4" /></Button>
        </Hint>
        <Kbd>⌘K</Kbd>
      </Demo>
      <Demo name="Segmented control">
        <SegmentedControl label="Filter" items={["All", "Spending", "Income"]} defaultValue="All" />
      </Demo>
    </>
  ),
  forms: () => (
    <>
      <Demo name="Fields">
        <div className="w-64"><Field label="Email" help="We send the recap here."><Input type="email" defaultValue="sam@studio.com" /></Field></div>
        <div className="w-64"><Field label="Email" error="Enter a full email address."><Input type="email" defaultValue="sam@studio" /></Field></div>
      </Demo>
      <Demo name="Textarea"><Textarea aria-label="Notes" placeholder="Add notes for the recap..." className="max-w-80" /></Demo>
      <Demo name="Choices">
        <Checkbox label="Send me a recap" defaultChecked />
        <RadioGroup label="How often" options={["Every meeting", "Weekly"]} defaultValue="Every meeting" />
        <label className="flex items-center gap-2"><Switch defaultChecked /> Notifications</label>
      </Demo>
      <Demo name="Select and search">
        <div className="w-56"><Select label="How often" items={["Every meeting", "Daily", "Weekly"]} defaultValue="Every meeting" /></div>
        <SearchField label="Search tasks" />
      </Demo>
      <Demo name="Edit in place"><InlineEdit label="Speaker name" defaultValue="Speaker 2" /></Demo>
      <Demo name="Code input"><CodeInput /></Demo>
      <Demo name="Calendar and range"><Calendar /><Calendar range /></Demo>
    </>
  ),
  feedback: () => (
    <>
      <Demo name="Note"><Note>Recordings stay on this computer.</Note></Demo>
      <Demo name="Toast"><Button variant="secondary" onClick={() => toast("Recap sent", { description: "Sam and Alex will get it." })}>Show toast</Button></Demo>
      <Demo name="Spinner, progress and skeleton">
        <Spinner />
        <div className="w-56"><ProgressBar value={40} label="Upload" /></div>
        <Skeleton className="h-8 w-56" />
      </Demo>
      <Demo name="Empty"><Empty title="No tasks yet" detail="Action items from your meetings show up here." /></Demo>
    </>
  ),
  navigation: () => <NavigationDemo />,
  overlays: () => (
    <>
      <Demo name="Menu, dialog and drawers">
        <ActionMenu trigger="Open menu" items={[{ label: "Rename" }, { label: "Duplicate" }, { label: "Delete", destructive: true }]} />
        <ConfirmDialog trigger="Delete chat" title="Delete this chat?" description="This removes the chat and its files. You can’t undo it." />
        <SideDrawer trigger="Open side drawer" title="Details"><Timeline label="Trace" spans={spans} /></SideDrawer>
        <BottomSheet trigger="Open bottom sheet" title="Transaction">
          <p className="numeric text-center text-3xl leading-9 font-semibold">−$4.50</p>
          <p className="text-center text-muted-foreground">Cafe Olimpico</p>
        </BottomSheet>
        <ColorPicker />
      </Demo>
      <Demo name="Command">
        <CommandPalette groups={[{ label: "Actions", items: [{ label: "New chat", shortcut: "⌘N" }, { label: "Search files", shortcut: "⌘P" }, { label: "Settings", shortcut: "⌘," }] }]} />
      </Demo>
    </>
  ),
  data: () => (
    <>
      <Demo name="Book">
        <div className="flex flex-wrap items-end gap-8 py-2">
          <Book color="brand" title="How to make AI agents" width={120} variant="simple" />
          <Book color="green" title="Golang 101" icon={<Code aria-hidden className="size-4" />} />
          <Book color="purple" title="Crime and Punishment" width={180} variant="simple" textured />
          <Book color="orange" title="The design of everyday things" />
        </div>
      </Demo>
      <Demo name="Avatar">
        {([20, 24, 32, 40] as const).map((size) => <Avatar key={size} size={size} alt="Sergio" />)}
      </Demo>
      <Demo name="Chips and status">
        <Chip>report.pdf</Chip>
        <Chip tone="error">report.pdf</Chip>
        <StatusTag status="review" />
        <StatusTag status="reviewing" />
        <StatusTag status="reviewed" />
      </Demo>
      <Demo name="Collapsible"><Collapsible summary="Worked for 12s">Read two files and wrote a draft.</Collapsible></Demo>
      <Demo name="Stat card and charts">
        <StatCard label="Spent" value="$2,138" change="+8% vs November" />
        <BarChart title="Spend by day" total="$312.40" values={[9, 14, 13, 18, 16, 7, 5, 15, 20, 17, 22, 16]} />
        <LineChart title="Requests" total="12,480" series={[{ color: "accent-blue", values: [3, 5, 4, 8, 7, 10, 9, 13] }, { color: "muted-foreground", values: [2, 3, 2, 5, 4, 6, 5, 8] }]} />
      </Demo>
      <Demo name="Data table">
        <DataTable tasks={[
          { title: "Write release notes", owner: "Sam", status: "Done", due: "Thu" },
          { title: "Fix the upload bug", owner: "Sergio", status: "In progress", due: "Fri" },
          { title: "Send the follow-up", owner: "Alex", status: "Blocked", due: "Fri" },
        ]} />
      </Demo>
      <Demo name="Timeline and details">
        <Timeline label="Trace" spans={spans} />
        <DetailList rows={trace} />
      </Demo>
      <Demo name="Scroll area">
        <ScrollArea label="Chats" className="h-40 w-56">
          {["Weekly sync recap", "Fix the upload error", "Pricing page copy", "Trip to Montreal", "Release notes", "Onboarding import", "Q1 planning", "Design review", "Hiring loop"].map((chat) => (
            <p key={chat} className="h-8 px-2 leading-8 text-muted-foreground">{chat}</p>
          ))}
        </ScrollArea>
      </Demo>
    </>
  ),
  chat: () => <ChatDemo />,
  agent: () => (
    <>
      <Demo name="Tool call"><ToolCall verb="Ran" target="bun run test" /></Demo>
      <Demo name="Code block">
        <CodeBlock file="src/recap.ts" code={'const recap = await summarize(meeting)\nfor (const task of recap.tasks) {\n  await notify(task.owner, "Recap is ready")\n}'} />
      </Demo>
      <Demo name="Permission and question">
        <PermissionCard question="Run this command?" command="git push origin main" />
        <QuestionCard question="Who should get the follow-up?" options={["Everyone in the meeting", "Only the people with tasks", "Just me"]} />
      </Demo>
      <Demo name="Dropzone and files"><Dropzone /></Demo>
    </>
  ),
  meetings: () => (
    <>
      <Demo name="Transcript">
        <div className="flex max-w-120 flex-col gap-4">
          <TranscriptLine time="00:12" speaker="Sam">The composer ships on Friday.</TranscriptLine>
          <TranscriptLine time="00:31" speaker="Speaker 2">I will write the release notes.</TranscriptLine>
        </div>
      </Demo>
      <Demo name="Level bars">
        <LevelBars live levels={[0.2, 0.5, 0.9, 0.6, 0.3, 0.7, 1, 0.4, 0.2]} />
        <LevelBars levels={Array(9).fill(0)} />
      </Demo>
    </>
  ),
};

function NavigationDemo() {
  const [page, setPage] = useState("Home");
  return (
    <>
      <Demo name="Sidebar items">
        <div className="flex flex-col gap-0.5">
          {([["Home", House], ["Usage", ChartColumn], ["Activity", Activity], ["Settings", Settings]] as const).map(([label, icon]) => (
            <SidebarItem key={label} icon={icon} label={label} active={page === label} onClick={() => setPage(label)} />
          ))}
        </div>
      </Demo>
      <Demo name="Tabs">
        <TabBar label="Settings" tabs={[{ value: "General", content: "Name and appearance." }, { value: "Notifications", content: "When to send a summary." }, { value: "Models", content: "Which model answers." }]} />
      </Demo>
      <Demo name="Breadcrumbs and pagination">
        <Breadcrumbs path={["Work", "design-system", "notes.md"]} />
        <Pager pages={8} />
      </Demo>
      <Demo name="Navigation menu">
        <TopNav items={[{ label: "Meetings", links: [{ title: "Recordings", detail: "Everything captured on this computer" }, { title: "Recaps", detail: "Summaries and action items" }] }]} />
      </Demo>
      <Demo name="File tree">
        <FileTree label="Project files" nodes={[{ name: "design-system", children: [{ name: "app", children: [{ name: "page.tsx" }] }, { name: "design-system.fig" }] }]} />
      </Demo>
      <Demo name="Bottom navigation"><BottomNav /></Demo>
    </>
  );
}

function ChatDemo() {
  const [sent, setSent] = useState<string[]>([]);
  return (
    <div className="flex w-full max-w-120 flex-col gap-2">
      <MessageBubble reaction="👍 2">The new composer ships Friday.</MessageBubble>
      <MessageBubble from="me">Summarize the meeting and draft the follow-up.</MessageBubble>
      {sent.map((text, index) => <MessageBubble key={index} from="me">{text}</MessageBubble>)}
      <div><TypingIndicator /></div>
      <Composer onSend={(text) => setSent((now) => [...now, text])} />
    </div>
  );
}

export function SectionDemos({ section }: { section: Section }) {
  return <>{demos[section]()}</>;
}
