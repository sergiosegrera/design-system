"use client";

import { Activity, Asterisk, Blocks, Calendar, ChartColumn, CircleGauge, CreditCard, House, KeyRound, LayoutGrid, Link2, MessageSquare, MessageSquareText, MessagesSquare, ReceiptText, RefreshCw, Route, Settings, SlidersHorizontal, Sparkles, Timer, Users } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { DetailList, StatusTag, Timeline, statuses } from "@/components/ui/data";
import { SidebarItem } from "@/components/ui/nav";
import { toast } from "@/components/ui/feedback";
import { SideDrawer } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { cn } from "@/lib/cn";
import { SidebarDrawer } from "@/components/ui/sidebar-layout";

const nav = [
  [["Home", House]],
  [["Activity", ChartColumn], ["Errors", Activity], ["Sessions", MessagesSquare], ["Annotations", MessageSquareText]],
  [["Credits", CreditCard], ["Limits", CircleGauge], ["BYOK", Blocks], ["Plans and billing", ReceiptText]],
  [["Organization", Settings], ["API keys", KeyRound], ["Apps", LayoutGrid], ["Members", Users]],
] as const;

type Status = keyof typeof statuses;

const rows: [string, Status | null, "Claude Opus 5.5" | "Gemini 3.8 Flash", number, number, string][] = [
  ["Show me net sales vs target by region", "reviewed", "Claude Opus 5.5", 8, 0, "08:43"],
  ["Plan 10 days in Egypt: Cairo, Luxor, Sharm", "review", "Gemini 3.8 Flash", 26, 2, "08:23"],
  ["china beijing", null, "Gemini 3.8 Flash", 6, 2, "07:59"],
  ["Show me customers by brand for lifetime value", "reviewed", "Claude Opus 5.5", 16, 0, "07:51"],
  ["Plan a trip to Hakone, Japan", "review", "Gemini 3.8 Flash", 2, 1, "07:43"],
  ["Four days in Kyoto", "reviewing", "Gemini 3.8 Flash", 12, 0, "07:43"],
  ["Five days in Hungary, Austria and Czechia", null, "Gemini 3.8 Flash", 6, 1, "07:15"],
  ["Show me top products by category for Q4", "reviewed", "Claude Opus 5.5", 4, 0, "06:32"],
  ["travel to japan", null, "Gemini 3.8 Flash", 8, 3, "06:08"],
  ["Compare refunds by channel this month", "reviewing", "Claude Opus 5.5", 10, 1, "05:24"],
  ["A weekend in Lisbon with two kids", null, "Gemini 3.8 Flash", 14, 0, "05:06"],
  ["Which stores missed target last week", "reviewed", "Claude Opus 5.5", 6, 0, "04:52"],
  ["Three days in Oaxaca", "review", "Gemini 3.8 Flash", 18, 1, "04:31"],
  ["Forecast January sales by region", null, "Claude Opus 5.5", 4, 0, "04:10"],
  ["Plan a food tour of Naples", null, "Gemini 3.8 Flash", 9, 0, "03:55"],
  ["Top sellers in Ontario last quarter", "reviewed", "Claude Opus 5.5", 7, 0, "03:40"],
  ["Road trip from Lima to Cusco", null, "Gemini 3.8 Flash", 11, 0, "03:12"],
  ["Which campaigns paid for themselves", "review", "Claude Opus 5.5", 5, 1, "02:48"],
  ["A week in Porto in the spring", "reviewed", "Gemini 3.8 Flash", 13, 0, "02:30"],
  ["Stock that has not moved since June", null, "Claude Opus 5.5", 3, 0, "01:57"],
];

const spans = [
  { value: "req", label: "/v1/chat/completions", kind: "REQ", color: "muted-foreground", start: 0, duration: 4650 },
  { value: "plan", label: "Plan", kind: "LLM", color: "accent-blue", start: 60, duration: 1320, level: 1 },
  { value: "tool", label: "search_stays", kind: "TOOL", color: "accent-orange", start: 1400, duration: 620, level: 1 },
  { value: "answer", label: "Answer", kind: "LLM", color: "accent-blue", start: 2050, duration: 2550, level: 1 },
  { value: "out", label: "Stream", kind: "OUT", color: "accent-purple", start: 2600, duration: 2010, level: 2 },
];

/** Three spans of a trace, one under the other. */
function Mark() {
  return (
    <svg aria-hidden viewBox="0 0 20 20" className="size-5" fill="currentColor">
      <rect x="2" y="3" width="11" height="3.5" rx="1.75" />
      <rect x="6" y="8.25" width="12" height="3.5" rx="1.75" opacity="0.55" />
      <rect x="4" y="13.5" width="8" height="3.5" rx="1.75" />
    </svg>
  );
}

export function SessionsScreen() {
  const [filter, setFilter] = useState<Status | "all">("all");
  const filters = [["all", "All", 290], ["review", "Needs review", 12], ["reviewing", "In review", 3], ["reviewed", "Reviewed", 41]] as const;
  const sections = (
    <ScrollArea label="Sections" className="flex-1" contentClassName="flex flex-col gap-4 p-2">
    <p className="flex items-center gap-2 px-2 pt-2 font-semibold">
      <Mark /> Tracewell
    </p>
    {nav.map((group, index) => (
      <div key={index} className="flex flex-col gap-0.5">
        {group.map(([label, icon]) => (
          <SidebarItem key={label} icon={icon} label={label} active={label === "Sessions"} />
        ))}
      </div>
    ))}
    </ScrollArea>
  );
  return (
    <div className="flex h-dvh">
      <aside className="max-md:hidden flex w-56 shrink-0 flex-col">
        {sections}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col gap-3 p-4">
        <div className="flex items-center gap-2">
          <SidebarDrawer title="Sections" className="md:hidden">{sections}</SidebarDrawer>
          <h1 className="flex-1 text-xl font-semibold">Sessions</h1>
          <Button variant="secondary" icon={<Calendar aria-hidden className="size-4" />}>
            30d
          </Button>
          <Button variant="secondary" size="icon" aria-label="Columns" className="max-sm:hidden">
            <SlidersHorizontal className="size-4" />
          </Button>
          <Button variant="secondary" size="icon" aria-label="Refresh">
            <RefreshCw className="size-4" />
          </Button>
          <SideDrawer trigger="Open trace" title="Trace" onExpand={() => toast("Expanded")} onShare={() => toast("Link copied")}>
            <div className="flex flex-col gap-6">
              <Timeline label="Trace" spans={spans} />
              <DetailList
                rows={[
                  { label: "Prompt", icon: MessageSquare, text: "Plan 10 days in Egypt" },
                  { label: "Endpoint", icon: Route, text: <code className="font-mono text-xs">/v1/chat/completions</code> },
                  { label: "Duration", icon: Timer, text: <span className="numeric">4.65 s</span> },
                  { label: "Tokens", icon: Link2, text: <span className="numeric">7,083 in, 526 out</span> },
                ]}
              />
            </div>
          </SideDrawer>
        </div>
        <div role="group" aria-label="Filter by status" className="flex flex-wrap gap-2">
          {filters.map(([value, label, count]) => {
            const status = value === "all" ? null : statuses[value];
            const Icon = status?.icon;
            return (
              <button key={value} type="button" aria-pressed={filter === value} onClick={() => setFilter(value)} className={cn("flex h-8 items-center gap-2 rounded-lg px-3 font-medium", status?.class ?? "bg-card", filter !== "all" && filter !== value && "opacity-40")}>
                {Icon && <Icon aria-hidden className="size-4" />}
                {label}
                <span className="numeric font-normal opacity-70">{count}</span>
              </button>
            );
          })}
        </div>
        <ScrollArea label="Sessions" className="min-h-0 flex-1">
          {/* A phone keeps what a session is and where its review stands. */}
          <table className="w-full text-left whitespace-nowrap max-md:[&_tr>*:nth-child(n+3)]:hidden max-md:[&_th:nth-child(2)]:rounded-r-lg">
            <thead className="text-xs text-muted-foreground">
              <tr className="[&>th]:h-8 [&>th]:bg-muted [&>th]:px-3 [&>th]:font-normal [&>th:first-child]:rounded-l-lg [&>th:last-child]:rounded-r-lg">
                <th>Sessions</th>
                <th>Status</th>
                <th>Models</th>
                <th className="text-right">Messages</th>
                <th className="text-right">Errors</th>
                <th className="text-right">Last message</th>
              </tr>
            </thead>
            <tbody>
              {rows
                .filter((row) => filter === "all" || row[1] === filter)
                .map(([title, status, model, messages, errors, time]) => {
                  const Mark = model.startsWith("Claude") ? Asterisk : Sparkles;
                  return (
                    <tr key={title} className="[&>td]:h-10 [&>td]:px-3">
                      <td className="max-w-80 truncate max-md:w-full max-md:max-w-0">
                        <MessageSquare aria-hidden className="mr-2 inline size-4 text-muted-foreground" />
                        {title}
                      </td>
                      <td>{status ? <StatusTag status={status} /> : <span className="text-muted-foreground">None</span>}</td>
                      <td className="text-muted-foreground">
                        <span className="flex items-center gap-2">
                          <span className={cn("grid size-6 place-items-center rounded-lg bg-muted", model.startsWith("Claude") ? "text-accent-orange" : "text-accent-blue")}>
                            <Mark aria-hidden className="size-4" />
                          </span>
                          {model}
                        </span>
                      </td>
                      <td className="numeric text-right">{messages}</td>
                      <td className={cn("numeric text-right", errors ? "text-destructive" : "text-muted-foreground")}>{errors}</td>
                      <td className="numeric text-right">
                        Dec 6 <span className="text-muted-foreground">{time}</span>
                      </td>
                    </tr>
                  );
                })}
            </tbody>
          </table>
        </ScrollArea>
      </main>
    </div>
  );
}
