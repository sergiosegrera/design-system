"use client";

import { Calendar, ChartColumn, Flag, FolderKanban, Inbox, Maximize2, Settings, User } from "lucide-react";
import { useState } from "react";
import { BarChart } from "@/components/ui/chart";
import { Button } from "@/components/ui/button";
import { Composer, MessageBubble } from "@/components/ui/chat";
import { ActionItem, Avatar, DetailList, StatCard } from "@/components/ui/data";
import { columnHelper, DataTable } from "@/components/ui/data-table";
import { Board } from "@/components/ui/dnd";
import { ProgressBar } from "@/components/ui/feedback";
import { SegmentedControl } from "@/components/ui/form";
import { SidebarItem, SidebarSection } from "@/components/ui/nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidePanel } from "@/components/ui/side-panel";
import { SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar-layout";

type Task = { id: string; owner: string; tag: string; due: string };
const task = (id: string, owner: string, tag: string, due: string): Task => ({ id, owner, tag, due });

const columns: Record<string, Task[]> = {
  Backlog: [task("Offline drafts", "Maya Okafor", "Product", "Jan 20"), task("Keyboard map", "Alex Kim", "Design", "Jan 22"), task("Export to CSV", "Sam Lee", "Product", "Feb 3")],
  Todo: [task("Pricing page", "Alex Kim", "Design", "Jan 6"), task("Rotate API keys", "Sergio Segrera", "Platform", "Jan 7"), task("Onboarding review", "Sam Lee", "Design", "Jan 9")],
  "In progress": [task("Large uploads", "Sergio Segrera", "Platform", "Jan 2"), task("Faster search", "Maya Okafor", "Platform", "Jan 5")],
  Done: [task("Release notes", "Sam Lee", "Product", "Dec 26"), task("Dark mode audit", "Maya Okafor", "Design", "Dec 22")],
};

const initials = (name: string) => name.split(" ").map((part) => part[0]).join("");

const column = columnHelper<Task & { status: string }>();
const tableColumns = [
  column.accessor("id", { header: "Task" }),
  column.accessor("status", { header: "Status" }),
  column.accessor("owner", { header: "Owner" }),
  column.accessor("tag", { header: "Team" }),
  column.accessor("due", { header: "Due" }),
];

const burn = [34, 31, 30, 26, 22, 21, 17, 14, 12, 9].map((value, index) => ({ label: String(index + 1), value }));

export function ProjectScreen() {
  const [view, setView] = useState("Board");
  const [board, setBoard] = useState(columns);
  // The task stays chosen while its panel slides away.
  const [openId, setOpenId] = useState("Large uploads");
  const [panel, setPanel] = useState(false);
  const [comments, setComments] = useState<string[]>([]);
  const rows = Object.entries(board).flatMap(([status, tasks]) => tasks.map((item) => ({ ...item, status })));
  const current = rows.find((item) => item.id === openId) ?? rows[0]!;
  const done = board.Done?.length ?? 0;

  return (
    <SidebarLayout
      className="h-dvh"
      narrow="drawer"
      sidebar={
        <div className="flex flex-col gap-4 p-2">
          <p className="px-2 pt-2 font-semibold">a5o</p>
          <div className="flex flex-col gap-0.5">
            <SidebarItem icon={Inbox} label="Inbox" />
            <SidebarItem icon={User} label="My tasks" />
            <SidebarItem icon={ChartColumn} label="Insights" />
            <SidebarItem icon={Settings} label="Settings" />
          </div>
          <SidebarSection title="Projects" collapsible>
            <SidebarItem icon={FolderKanban} label="Launch 2.4" active />
            <SidebarItem icon={FolderKanban} label="Mobile app" />
            <SidebarItem icon={FolderKanban} label="Billing" />
          </SidebarSection>
        </div>
      }
    >
      <div className="relative flex min-h-0 min-w-0 flex-1 overflow-hidden">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col gap-3 p-4">
          <header className="flex flex-wrap items-center gap-3">
            <SidebarTrigger />
            <h1 className="flex-1 text-xl font-semibold">Launch 2.4</h1>
            <div className="flex w-40 items-center gap-2 max-md:order-2 max-md:w-full">
              <ProgressBar value={Math.round((done / rows.length) * 100)} label="Tasks done" />
              <span className="numeric text-xs whitespace-nowrap text-muted-foreground">{done} of {rows.length}</span>
            </div>
            <div className="max-md:order-1 max-md:w-full">
              <SegmentedControl label="View" items={["Board", "Table", "Insights"]} value={view} onValueChange={(next: string | null) => setView(next ?? "Board")} />
            </div>
            <Button>New task</Button>
          </header>
          <ScrollArea label={view} className="min-h-0 flex-1">
            {view === "Board" && (
              <Board columns={board} itemLabel={(item) => item.id} onChange={setBoard}>
                {(item) => (
                  <div className="flex min-w-0 flex-1 flex-col gap-2">
                    <div className="flex items-start gap-1">
                      <p className="min-w-0 flex-1 font-medium">{item.id}</p>
                      <button type="button" aria-label={`Open ${item.id}`} onClick={() => {
                      setOpenId(item.id);
                      setPanel(true);
                    }} className="touch-target relative grid size-5 shrink-0 place-items-center rounded-sm text-muted-foreground hover:text-foreground">
                        <Maximize2 aria-hidden className="size-3.5" />
                      </button>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="flex h-5 items-center rounded-sm bg-muted px-1.5 text-xs">{item.tag}</span>
                      <span className="numeric flex-1 text-xs text-muted-foreground">{item.due}</span>
                      <Avatar size={20} alt={item.owner} initials={initials(item.owner)} />
                    </div>
                  </div>
                )}
              </Board>
            )}
            {view === "Table" && <DataTable fill search="Search tasks" data={rows} columns={tableColumns} getRowId={(row) => row.id} />}
            {view === "Insights" && (
              <div className="flex flex-wrap gap-3">
                <StatCard label="Open tasks" value={String(rows.length - done)} change="3 fewer than last week" good />
                <StatCard label="Cycle time" value="3.2 d" change="0.4 d slower" />
                <BarChart title="Tasks left by day" total={String(rows.length - done)} data={burn} />
              </div>
            )}
          </ScrollArea>
        </main>
        <SidePanel
          title={current.id}
          open={panel}
          onOpenChange={setPanel}
          footer={<Composer fill placeholder="Comment..." onSend={(text) => setComments((now) => [...now, text])} />}
        >
          <DetailList
            rows={[
              { label: "Status", icon: FolderKanban, text: current.status },
              { label: "Owner", icon: User, text: current.owner },
              { label: "Team", icon: Flag, text: current.tag },
              { label: "Due", icon: Calendar, text: <span className="numeric">{current.due}</span> },
            ]}
          />
          <div key={current.id}>
            <p className="pb-1 text-xs text-muted-foreground">Checklist</p>
            <ActionItem title="Write down what done means" defaultChecked />
            <ActionItem title="Add tests" />
            <ActionItem title="Update the docs" />
          </div>
          <div className="flex flex-col gap-2">
            <p className="text-xs text-muted-foreground">Comments</p>
            <MessageBubble>Can we have this in before the client session?</MessageBubble>
            {comments.map((text, index) => (
              <MessageBubble key={index} from="me">
                {text}
              </MessageBubble>
            ))}
          </div>
        </SidePanel>
      </div>
    </SidebarLayout>
  );
}
