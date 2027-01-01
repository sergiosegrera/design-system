"use client";

import { Activity, ChartColumn, Check, CircleAlert, Code, Coins, Download, Ellipsis, Search, House, Link2, LoaderCircle, MessageSquare, Plus, Route, Settings, Timer, FileCode, FileSpreadsheet, FileText, Terminal, LayoutDashboard, MessageCircle, ReceiptText, Wallet } from "lucide-react";
import { useState } from "react";
import { Dropzone, PermissionCard, QuestionCard, ToolCall } from "@/components/ui/agent";
import { CodeBlock } from "@/components/ui/code-block";
import { CardStack, FileCard } from "@/components/ui/files";
import { Markdown } from "@/components/ui/markdown";
import { useAppForm } from "@/components/ui/app-form";
import { TokenInput } from "@/components/ui/token-input";
import { TriggerMenu } from "@/components/ui/trigger-menu";
import { Book } from "@/components/ui/book";
import { Button, Kbd, buttonVariants } from "@/components/ui/button";
import { Composer, MessageBubble, TypingIndicator } from "@/components/ui/chat";
import { ActionItem, Avatar, Chip, Collapsible, DetailList, StatCard, StatusTag, Timeline } from "@/components/ui/data";
import { BarChart, BumpChart, Chart, ChartCard, LineChart, WaterfallChart } from "@/components/ui/chart";
import { columnHelper, DataTable } from "@/components/ui/data-table";
import { Board, SortableList } from "@/components/ui/dnd";
import { FilterChip } from "@/components/ui/filter-chip";
import { type Consent, CookieConsent } from "@/components/ui/consent";
import { Calendar, DateInput } from "@/components/ui/date";
import { Accordion } from "@/components/ui/accordion";
import { Footer, type FooterColumn } from "@/components/ui/footer";
import { LinkArrow } from "@/components/ui/link-arrow";
import { SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar-layout";
import { SidePanel } from "@/components/ui/side-panel";
import { Empty, Note, ProgressBar, Skeleton, Spinner, toast } from "@/components/ui/feedback";
import { AsyncSelect, CheckCircle, Checkbox, CodeInput, Field, InlineEdit, Input, RadioGroup, SearchField, SegmentedControl, Select, Switch, Textarea } from "@/components/ui/form";
import { LevelBars, TranscriptLine } from "@/components/ui/meetings";
import { BottomNav, Breadcrumbs, FileTree, Pager, SidebarItem, SidebarSection, TabBar, TopNav } from "@/components/ui/nav";
import { ActionMenu, BottomSheet, ColorPicker, AsyncCommandPalette, CommandPalette, ConfirmDialog, Dialog, Hint, SideDrawer } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Sparkline } from "@/components/ui/sparkline";
import { cn } from "@/lib/cn";
import { rules } from "@/lib/rules";
import type { Slug } from "@/lib/catalog";
import { onboarding } from "@/lib/prompt";
import { CopyPrompt } from "./copy-prompt";
import { PictureExamples } from "./pictures";
import { SoundDemo } from "./sound";
import { site } from "@/lib/sections";

function DialogDemo() {
  const [open, setOpen] = useState(false);
  return (
    <Row>
      <Dialog trigger="Rename chat" title="Rename chat" open={open} onOpenChange={setOpen}>
        <form
          className="mt-3 flex flex-col gap-3"
          onSubmit={(event) => {
            event.preventDefault();
            setOpen(false);
            toast("Chat renamed");
          }}
        >
          <Field label="Name"><Input defaultValue="Weekly sync recap" /></Field>
          <Button type="submit" className="self-end">Save</Button>
        </form>
      </Dialog>
      <ConfirmDialog destructive trigger="Delete chat" title="Delete this chat?" description="This removes the chat and its files. You cannot undo it." confirmLabel="Delete" action={() => new Promise((done) => setTimeout(done, 800))} />
    </Row>
  );
}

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
          {group === "Icon and illustration" && <PictureExamples />}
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

type Task = { title: string; owner: string; status: "Done" | "In progress" | "Blocked"; due: string };

const tasks: Task[] = [
  { title: "Write release notes", owner: "Sam", status: "Done", due: "Thu" },
  { title: "Fix the upload bug", owner: "Sergio", status: "In progress", due: "Fri" },
  { title: "Send the follow-up", owner: "Alex", status: "Blocked", due: "Fri" },
  { title: "Draft the pricing page", owner: "Alex", status: "In progress", due: "Mon" },
  { title: "Review the onboarding", owner: "Sam", status: "In progress", due: "Tue" },
  { title: "Rotate the API keys", owner: "Sergio", status: "Done", due: "Wed" },
  { title: "Move the billing job", owner: "Sergio", status: "Blocked", due: "Mon" },
];

const taskIcons = { Done: Check, "In progress": LoaderCircle, Blocked: CircleAlert };

const taskFilters = [
  {
    id: "status",
    label: "Status",
    icon: (status: string) => {
      const Icon = taskIcons[status as Task["status"]];
      return <Icon aria-hidden className="size-3.5 text-muted-foreground" />;
    },
  },
  { id: "owner", label: "Owner", icon: (owner: string) => <Avatar size={20} alt="" initials={owner.slice(0, 2).toUpperCase()} /> },
  { id: "due", label: "Due" },
];

const taskColumn = columnHelper<Task>();
const taskColumns = [
  taskColumn.accessor("title", { header: "Task" }),
  taskColumn.accessor("owner", {
    header: "Owner",
    cell: ({ getValue }) => (
      <span className="flex items-center gap-2">
        <Avatar size={20} alt="" initials={getValue().slice(0, 2).toUpperCase()} />
        {getValue()}
      </span>
    ),
  }),
  taskColumn.accessor("status", {
    header: "Status",
    cell: ({ getValue }) => {
      const status = getValue();
      const Icon = taskIcons[status];
      return (
        <span className={cn("flex items-center gap-2", status === "Blocked" && "text-destructive", status === "Done" && "text-muted-foreground")}>
          <Icon aria-hidden className="size-3.5" />
          {status}
        </span>
      );
    },
  }),
  taskColumn.accessor("due", { header: "Due", cell: ({ getValue }) => <span className="numeric text-muted-foreground">{getValue()}</span> }),
  taskColumn.display({
    id: "actions",
    header: () => <span className="sr-only">Actions</span>,
    cell: ({ row }) => (
      <button type="button" aria-label={`More for ${row.original.title}`} className="touch-target relative ml-auto grid size-6 place-items-center rounded-sm text-muted-foreground">
        <Ellipsis className="size-4" />
      </button>
    ),
  }),
];

const spend = [9, 14, 13, 18, 16, 7, 5, 15, 20, 17, 22, 16].map((value, index) => ({ label: String(index + 1), value }));

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const byDay = (series: Record<string, number[]>) => Object.entries(series).flatMap(([name, values]) => values.map((y, i) => ({ x: days[i]!, y, series: name })));
const requests = byDay({ "This week": [3, 5, 4, 8, 7, 10, 9], "Last week": [2, 3, 2, 5, 4, 6, 5] });
const traffic = byDay({ Web: [12, 18, 15, 22, 24, 14, 11], Mobile: [8, 9, 12, 14, 19, 21, 17], API: [5, 6, 7, 6, 9, 4, 3] });

const models = [{ name: "Opus", value: 182 }, { name: "Sonnet", value: 96 }, { name: "Haiku", value: 34 }];
const latency = Array.from({ length: 40 }, (_, i) => ({ tokens: 200 + i * 110, seconds: Math.round((0.6 + i * 0.09 + ((i * 7) % 11) / 8) * 10) / 10 }));

const sources = byDay({ Web: [12, 18, 15, 22, 24, 14, 11], iOS: [8, 9, 12, 14, 19, 21, 17], Android: [6, 8, 9, 11, 13, 15, 12], API: [5, 6, 7, 6, 9, 4, 3], Slack: [4, 6, 5, 8, 7, 2, 2], Email: [3, 4, 4, 3, 5, 1, 1], Zoom: [2, 3, 5, 4, 4, 1, 0], Other: [2, 2, 3, 2, 3, 2, 1] });
const teams = [{ name: "Design", value: 48 }, { name: "Product", value: 36 }, { name: "Platform", value: 30 }, { name: "Growth", value: 24 }, { name: "Sales", value: 18 }, { name: "Support", value: 12 }, { name: "Legal", value: 8 }];
const one = (values: number[]) => byDay({ Total: values });

const revenue = [{ label: "Q3", value: 120 }, { label: "New", value: 45 }, { label: "Upsell", value: 22 }, { label: "Churn", value: -28 }, { label: "Refunds", value: -9 }, { label: "Q4", value: 150 }];
const cash = [{ label: "Open", value: 80 }, { label: "Jan", value: 14 }, { label: "Feb", value: -22 }, { label: "Mar", value: 31 }, { label: "Apr", value: -8 }, { label: "May", value: 19 }, { label: "Jun", value: -27 }, { label: "Jul", value: 12 }, { label: "Aug", value: 26 }, { label: "Sep", value: -11 }, { label: "Close", value: 114 }];

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun"];
const ranks = Object.entries({ Opus: [3, 2, 1, 1, 2, 1], Sonnet: [1, 1, 2, 3, 1, 2], Haiku: [2, 3, 3, 2, 3, 4], Fable: [4, 4, 4, 4, 4, 3] }).flatMap(([series, places]) => places.map((rank, i) => ({ x: months[i]!, series, rank })));

/** The small size, one color each. */
function SmallCharts() {
  return (
    <>
      <BarChart size="sm" color="accent-green" title="Resolved" total="128" data={[14, 18, 16, 22, 20, 17, 21].map((value, i) => ({ label: days[i]!.slice(0, 2), value }))} />
      <LineChart size="sm" color="accent-orange" title="Latency" total="1.2 s" data={one([16, 14, 15, 11, 12, 9, 8]).map((row) => ({ ...row, x: row.x.slice(0, 2) }))} />
      <BarChart size="sm" color="brand" title="Signups" total="342" data={[30, 44, 52, 48, 66, 40, 62].map((value, i) => ({ label: days[i]!.slice(0, 2), value }))} />
    </>
  );
}

/** The large size, with every series color. */
function LargeCharts() {
  const x = { field: "x", title: null };
  const y = { field: "y", title: null };
  return (
    <ChartCard title="Requests by source" total="4,218" size="lg">
      <Chart height={240} label="Requests by source" spec={{ data: { values: sources }, semantic_types: { x: "Category", y: "Quantity", series: "Category" }, chart_spec: { chartType: "Stacked Bar Chart", encodings: { x, y, color: { field: "series" } } } }} />
    </ChartCard>
  );
}

/** One of each kind of chart that `Chart` takes, beyond the two shortcuts. */
function ChartExamples() {
  const x = { field: "x", title: null };
  const y = { field: "y", title: null };
  const series = { field: "series" };
  const byDayTypes = { x: "Category", y: "Quantity", series: "Category" };
  const days = (title: string, chartType: string) => (
    <ChartCard title={title}>
      <Chart label={title} spec={{ data: { values: traffic }, semantic_types: byDayTypes, chart_spec: { chartType, encodings: { x, y, color: series } } }} />
    </ChartCard>
  );
  return (
    <>
      {days("Stacked bar", "Stacked Bar Chart")}
      {days("Grouped bar", "Grouped Bar Chart")}
      {days("Area", "Area Chart")}
      <ChartCard title="Donut">
        <Chart label="Spend by model" spec={{ data: { values: models }, semantic_types: { name: "Category", value: "Quantity" }, chart_spec: { chartType: "Donut Chart", encodings: { color: { field: "name" }, size: { field: "value" } } } }} />
      </ChartCard>
      <ChartCard title="Scatter">
        <Chart label="Latency by tokens" spec={{ data: { values: latency }, semantic_types: { tokens: "Quantity", seconds: "Quantity" }, chart_spec: { chartType: "Scatter Plot", encodings: { x: { field: "tokens" }, y: { field: "seconds" } } } }} />
      </ChartCard>
      <ChartCard title="Heatmap">
        <Chart label="Requests by day and source" spec={{ data: { values: traffic }, semantic_types: byDayTypes, chart_spec: { chartType: "Heatmap", encodings: { x, y: { field: "series", title: null }, color: { field: "y" } } } }} />
      </ChartCard>
      <ChartCard title="Histogram">
        <Chart label="Latency spread" spec={{ data: { values: latency }, semantic_types: { seconds: "Quantity" }, chart_spec: { chartType: "Histogram", encodings: { x: { field: "seconds" } } } }} />
      </ChartCard>
    </>
  );
}

const trends = [
  { name: "Requests", value: "12,480", color: "blue", values: [3, 5, 4, 8, 7, 10, 9, 13] },
  { name: "Resolved", value: "128", color: "green", values: [14, 18, 16, 22, 20, 21, 24, 27] },
  { name: "Latency", value: "1.2 s", color: "orange", values: [16, 14, 15, 11, 12, 9, 10, 8] },
  { name: "Errors", value: "37", color: "red", values: [4, 3, 6, 5, 9, 7, 12, 11] },
  { name: "Spend", value: "$312.40", color: "purple", values: [9, 14, 13, 18, 16, 7, 15, 20] },
] as const;

function SparklineDemo() {
  return (
    <div className="flex w-full max-w-120 flex-col gap-6">
      <dl className="flex flex-col gap-2">
        {trends.map(({ name, value, color, values }) => (
          <div key={name} className="flex items-center gap-4">
            <dt className="flex-1">{name}</dt>
            <dd className="numeric text-muted-foreground">{value}</dd>
            <dd className="flex"><Sparkline label={`${name} trend`} color={color} values={[...values]} /></dd>
          </div>
        ))}
      </dl>
      <div className="flex flex-wrap items-end justify-center gap-6">
        <Sparkline label="Default trend" values={[...trends[0].values]} />
        <Sparkline label="Quiet trend" color="muted" values={[...trends[1].values]} />
        <Sparkline label="Filled trend" color="cyan" area values={[...trends[4].values]} />
        <Sparkline label="Large filled trend" color="blue" area className="h-12 w-48" values={[...trends[0].values]} />
      </div>
    </div>
  );
}

const chips = [
  { label: "Owner", values: ["Sam"] },
  { label: "Status", values: ["Blocked", "Done"] },
  { label: "Due", values: ["Mon", "Tue", "Wed"] },
];

function FilterChipDemo() {
  const [shown, setShown] = useState(chips);
  return (
    <Row>
      {shown.map(({ label, values }) => (
        <FilterChip key={label} label={label} values={values} onRemove={() => setShown(shown.filter((chip) => chip.label !== label))} />
      ))}
      {shown.length < chips.length && <Button variant="ghost" size="sm" onClick={() => setShown(chips)}>Reset</Button>}
    </Row>
  );
}

const card = (id: string, owner: string) => ({ id, owner });
const boardColumns = {
  Todo: [card("Draft the pricing page", "AL"), card("Review the onboarding", "SA"), card("Rotate the API keys", "SE")],
  "In progress": [card("Fix the upload bug", "SE")],
  Done: [card("Write release notes", "SA")],
};
const agenda = ["Last week", "Pricing", "Onboarding", "Open questions"].map((id) => ({ id }));

function DragAndDropDemo() {
  return (
    <div className="flex w-full flex-col items-center gap-8">
      <SortableList label="Agenda" items={agenda} itemLabel={(item) => item.id}>
        {(item) => <span>{item.id}</span>}
      </SortableList>
      <Board columns={boardColumns} itemLabel={(item) => item.id}>
        {(item) => (
          <>
            <span className="flex-1">{item.id}</span>
            <Avatar size={20} alt="" initials={item.owner} />
          </>
        )}
      </Board>
    </div>
  );
}

const recap = `// Send everyone what they owe.
const recap = await summarize(meeting)
for (const task of recap.tasks) {
  await notify(task.owner, "Recap is ready")
}`;

const recapDiff = ` const recap = await summarize(meeting)
-for (const task of recap.tasks) {
-  notify(task.owner, "Done")
+const open = recap.tasks.filter((task) => !task.done)
+for (const task of open) {
+  await notify(task.owner, "Recap is ready")
 }`;

const notes = `# Weekly sync

We agreed to ship on **Friday**. The full notes are in [the recap](#recap).

## Action items

- Sam writes the release notes
- Sergio fixes the upload bug in \`upload.ts\`

## Numbers

| Metric | This week | Last week |
| --- | ---: | ---: |
| Requests | 12,480 | 9,310 |
| Errors | 37 | 52 |

> Ship small, and ship often.

\`\`\`ts
const recap = await summarize(meeting)
\`\`\``;

const cities = ["Amsterdam", "Berlin", "Bogotá", "Lisbon", "London", "Madrid", "Mexico City", "Montreal", "New York", "Paris", "Tokyo", "Toronto"];
const people = ["Alex", "Sam", "Sergio", "Noor", "Priya"].map((name) => ({ value: name.toLowerCase(), label: name, avatar: { initials: name[0] } }));
const commands = ["recap", "remind", "search", "summarize"].map((name) => ({ value: name, label: name }));

// Stands in for a request to a server, which is slow and can be cancelled.
function later<T>(value: T, signal: AbortSignal) {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => resolve(value), 500);
    signal.addEventListener("abort", () => {
      clearTimeout(timer);
      reject(signal.reason);
    });
  });
}
const searchCities = (query: string, { signal }: { signal: AbortSignal }) => later(cities.filter((city) => city.toLowerCase().includes(query.trim().toLowerCase())), signal);
const searchFiles = (query: string, { signal }: { signal: AbortSignal }) => later(["notes.md", "recap.ts", "budget.xlsx", "contract.pdf"].filter((file) => file.includes(query.toLowerCase())).map((file) => ({ value: file, label: file })), signal);

const fileIcon = ({ label }: { label: string }) => (label.endsWith(".ts") ? FileCode : label.endsWith(".xlsx") ? FileSpreadsheet : FileText);
const mentions = [{ char: "@", type: "mention", items: people }, { char: "#", type: "file", items: searchFiles, icon: fileIcon }];

const tabs = [
  { label: "Chat", icon: MessageCircle },
  { label: "Dashboard", icon: LayoutDashboard },
  { label: "Transactions", icon: ReceiptText },
  { label: "Accounts", icon: Wallet },
  { label: "More", icon: Ellipsis },
];

const questions = [
  { title: "What happens to my recordings?", children: "They stay in your workspace and are deleted after 90 days unless you keep them." },
  { title: "Can I change who sees a recap?", children: "Yes. Open the recap, choose Share and pick the people or teams." },
  { title: "How do I cancel?", children: "Go to Settings, then Billing. Your plan runs until the end of the month." },
];

const searchCommands = (query: string, { signal }: { signal: AbortSignal }) => {
  const found = ["Q3 planning recap", "Design review", "Budget sync", "Hiring panel"].filter((title) => title.toLowerCase().includes(query.trim().toLowerCase()));
  return later(found.length ? [{ label: "Meetings", items: found.map((label) => ({ label })) }] : [], signal);
};

function FormDemo() {
  const form = useAppForm({
    defaultValues: { name: "", start: "", about: "", role: "", plan: "Free", updates: true, terms: false },
    onSubmit: async () => {
      await new Promise((done) => setTimeout(done, 1000));
      toast("Saved");
    },
  });
  return (
    <form
      noValidate
      className="flex w-full max-w-80 flex-col gap-3"
      onSubmit={(event) => {
        event.preventDefault();
        void form.handleSubmit();
      }}
    >
      <form.AppField name="name" validators={{ onChange: ({ value }) => (value.trim() ? undefined : "Enter your name") }}>
        {(field) => <field.TextField label="Name" />}
      </form.AppField>
      <form.AppField name="role" validators={{ onChange: ({ value }) => (value ? undefined : "Choose a role") }}>
        {(field) => <field.SelectField label="Role" items={["Design", "Engineering", "Product"]} placeholder="Choose one" />}
      </form.AppField>
      <form.AppField name="start">{(field) => <field.DateField label="Start date" />}</form.AppField>
      <form.AppField name="about">{(field) => <field.TextareaField label="About" help="A line or two." />}</form.AppField>
      <form.AppField name="plan">{(field) => <field.SegmentedField label="Plan" items={["Free", "Pro", "Team"]} />}</form.AppField>
      <form.AppField name="updates">{(field) => <field.SwitchField label="Send me updates" />}</form.AppField>
      <form.AppField name="terms" validators={{ onChange: ({ value }) => (value ? undefined : "Accept the terms to continue") }}>
        {(field) => <field.CheckboxField label="I accept the terms" />}
      </form.AppField>
      <form.AppForm>
        <form.SubmitButton>Save</form.SubmitButton>
      </form.AppForm>
    </form>
  );
}

// A stand-in for a real thumbnail.
const picture = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 140 92"><rect width="140" height="92" fill="#bfd7ea"/><circle cx="108" cy="24" r="10" fill="#fff3c4"/><ellipse cx="35" cy="97" rx="65" ry="45" fill="#6e8f72"/><ellipse cx="125" cy="107" rx="70" ry="45" fill="#4f7358"/></svg>')}`;
const files = [{ name: "Offsite.jpg", src: picture }, { name: "Dashboard.png", src: picture }, { name: "Notes.md" }, { name: "recap.ts" }, { name: "Contract.pdf" }, { name: "Budget.xlsx" }, { name: "Deck.pptx" }, { name: "Team.jpg", src: picture }];

function SidebarDemo() {
  const [page, setPage] = useState("Home");
  const item = ([label, icon]: readonly [string, typeof House]) => <SidebarItem key={label} icon={icon} label={label} active={page === label} onClick={() => setPage(label)} />;
  return (
    <div className="flex w-52 flex-col gap-2">
      <SidebarSection title="Workspace">{([["Home", House], ["Usage", ChartColumn], ["Activity", Activity]] as const).map(item)}</SidebarSection>
      <SidebarSection title="Account" collapsible>{([["Settings", Settings]] as const).map(item)}</SidebarSection>
    </div>
  );
}

function SidePanelDemo() {
  const [open, setOpen] = useState(true);
  return (
    <div className="relative flex h-80 w-full items-start overflow-hidden rounded-xl bg-background p-3">
      <Button variant="secondary" onClick={() => setOpen(!open)}>{open ? "Close panel" : "Open panel"}</Button>
      <SidePanel title="Details" open={open} onOpenChange={setOpen} defaultWidth={280} minWidth={220} maxWidth={420}>
        <p className="text-muted-foreground">Drag the handle to size it. Click it, press Escape or swipe right to close.</p>
        <DetailList rows={trace} />
      </SidePanel>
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

const links = (...titles: string[]) => titles.map((title) => ({ title, href: "#" }));

const footer: FooterColumn[] = [
  { title: "Company", links: links("About", "Brand", "Mission", "Blog", "Careers") },
  { title: "Product", links: links("Features", "AI agents", "Integrations", "Roadmap", "Download", "Pricing") },
  { title: "Who we serve", links: links("Software and AI", "Agencies and services", "Research and education"), more: links("Coding agents", "Agent teams", "Alerts and incidents") },
  { title: "Compare", links: links("Before and after", "Moving your workspace over", "All comparisons") },
  { title: "Guides", links: links("Getting a team started on chat and meetings", "All guides") },
  { title: "Resources", links: links("FAQ", "Support", "Status", "Glossary") },
];

export const demos: Record<Slug, () => React.ReactNode> = {
  footer: () => <Footer columns={footer} />,
  "side-panel": () => <SidePanelDemo />,
  "sidebar-layout": () => (
    <SidebarLayout
      className="h-80 w-full"
      narrow="drawer"
      sidebar={
        <div className="flex flex-col gap-0.5 p-2">
          <SidebarItem label="Home" active />
          <SidebarItem label="Usage" />
          <SidebarItem label="Activity" />
        </div>
      }
    >
      <SidebarTrigger className="m-2" />
      <p className="p-3 text-xs leading-5 text-muted-foreground max-md:hidden">Click the handle, or swipe sideways with two fingers.</p>
      <p className="p-3 text-xs leading-5 text-muted-foreground md:hidden">On a phone the sidebar opens from the button.</p>
    </SidebarLayout>
  ),
  "link-arrow": () => <LinkArrow href="#">Download</LinkArrow>,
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
  "bottom-navigation": () => <BottomNav items={tabs} />,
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
    <div className="flex w-full flex-wrap items-center justify-center gap-3">
      <BarChart title="Spend by day" total="$312.40" data={spend} />
      <LineChart title="Requests" total="12,480" data={requests} />
      <SmallCharts />
      <LargeCharts />
      <WaterfallChart title="Revenue bridge" total="$150k" data={revenue} />
      <WaterfallChart size="lg" title="Cash over the year" total="$114k" data={cash} />
      <BumpChart title="Model rank by usage" data={ranks} />
      <BumpChart size="lg" title="Model rank by usage" data={ranks} />
      <ChartExamples />
      <ChartCard title="Seats by team">
        <Chart label="Seats by team" spec={{ data: { values: teams }, semantic_types: { name: "Category", value: "Quantity" }, chart_spec: { chartType: "Donut Chart", encodings: { color: { field: "name" }, size: { field: "value" } } } }} />
      </ChartCard>
    </div>
  ),
  // Their 44px tap areas need the centres 44px apart, or the later circle takes the earlier one's taps.
  "check-circle": () => <div className="flex items-center gap-6"><CheckCircle label="Not done" /><CheckCircle label="Done" defaultChecked /><CheckCircle label="Unavailable" disabled /></div>,
  checkbox: () => <Checkbox label="Send me a recap" defaultChecked />,
  chip: () => <Row><Chip>report.pdf</Chip><Chip tone="error">report.pdf</Chip></Row>,
  "card-stack": () => (
    <div className="flex w-full flex-col items-center gap-6">
      <CardStack files={files} label="8 files" />
      <CardStack files={files} label="8 files" defaultOpen />
      <CardStack files={files} label="Viewed 8 files" read />
    </div>
  ),
  "file-card": () => (
    <div className="flex w-full flex-col items-center gap-6">
      <Row>
        {files.slice(0, 7).map((file) => <FileCard key={file.name} {...file} />)}
        <FileCard {...files[0]!} more={3} />
      </Row>
      <Row>
        {files.slice(0, 7).map((file) => <FileCard key={file.name} {...file} size="sm" />)}
      </Row>
    </div>
  ),
  form: () => <FormDemo />,
  markdown: () => <Markdown>{notes}</Markdown>,
  "token-input": () => <TokenInput label="Message" placeholder="Type @ for people or # for files" triggers={mentions} defaultValue={["Ask ", { type: "mention", value: "sam", label: "Sam", data: { avatar: { initials: "S" } } }, " about ", { type: "file", value: "recap.ts", label: "recap.ts" }]} />,
  "trigger-menu": () => <TriggerMenu label="Note" placeholder="Type @ for people, # for files or / for commands" triggers={[...mentions, { char: "/", boundary: "start" as const, items: commands, icon: () => Terminal }]} />,
  accordion: () => <Accordion items={questions} defaultOpen={[questions[0]!.title]} />,
  "date-input": () => (
    <div className="flex w-full max-w-60 flex-col gap-3">
      <DateInput label="Start date" defaultValue="2026-11-02" />
      <DateInput label="End date" />
    </div>
  ),
  "code-block": () => (
    <div className="flex w-full max-w-140 flex-col gap-4">
      <CodeBlock fill file="recap.ts" code={recap} />
      <CodeBlock fill file="recap.ts" code={recap} lineNumbers />
      <CodeBlock fill file="recap.ts" code={recapDiff} diff />
      <CodeBlock fill file="recap.ts" code={recapDiff} diff lineNumbers />
    </div>
  ),
  "code-input": () => <CodeInput />,
  collapsible: () => <Collapsible summary="Worked for 12s">Read two files and wrote a draft.</Collapsible>,
  "color-picker": () => <ColorPicker />,
  command: () => (
    <div className="flex w-full max-w-105 flex-col gap-3">
      <CommandPalette groups={[{ label: "Actions", items: [{ label: "New chat", shortcut: "⌘N" }, { label: "Search files", shortcut: "⌘P" }, { label: "Settings", shortcut: "⌘," }] }]} />
      <AsyncCommandPalette load={searchCommands} />
    </div>
  ),
  composer: () => <ChatDemo />,
  "cookie-consent": () => <ConsentDemo />,
  "data-table": () => <div className="w-full"><DataTable search="Search tasks" filters={taskFilters} data={tasks} columns={taskColumns} getRowId={(task) => task.title} rowName={(task) => task.title} /></div>,
  "detail-list": () => <DetailList rows={trace} />,
  dialog: () => <DialogDemo />,
  "drag-and-drop": () => <DragAndDropDemo />,
  "dropdown-menu": () => <ActionMenu trigger="Open menu" items={[{ label: "Rename" }, { label: "Duplicate" }, { label: "Delete", destructive: true }]} />,
  dropzone: () => <Dropzone />,
  empty: () => <Empty art="/illustrations/folders.png" title="No tasks yet" detail="Action items from your meetings show up here." />,
  "file-tree": () => <FileTree label="Project files" nodes={[{ name: "design-system", children: [{ name: "app", children: [{ name: "page.tsx" }] }, { name: "design-system.fig" }] }]} />,
  "filter-chip": () => <FilterChipDemo />,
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
  pagination: () => <Pager pages={8} defaultPage={2} />,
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
  select: () => (
    <div className="flex w-full max-w-56 flex-col gap-3">
      <Select label="How often" items={["Every meeting", "Daily", "Weekly"]} defaultValue="Every meeting" />
      <AsyncSelect label="City" placeholder="Search for a city" searchLabel="Search cities" load={searchCities} />
    </div>
  ),
  "side-drawer": () => <SideDrawer trigger="Open side drawer" title="Details" onExpand={() => toast("Expanded")} onShare={() => toast("Link copied")}><Timeline label="Trace" spans={spans} /></SideDrawer>,
  sidebar: () => <SidebarDemo />,
  skeleton: () => <Skeleton className="h-8 w-56" />,
  sparkline: () => <SparklineDemo />,
  sound: () => <SoundDemo />,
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
