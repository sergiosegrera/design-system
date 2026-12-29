"use client";

import { Coins, GitBranch, Link2, PanelRight, PenSquare, Share2, Timer } from "lucide-react";
import { useState } from "react";
import { PermissionCard, ToolCall } from "@/components/ui/agent";
import { Button } from "@/components/ui/button";
import { Composer, MessageBubble, TypingIndicator } from "@/components/ui/chat";
import { CodeBlock } from "@/components/ui/code-block";
import { DetailList, Timeline } from "@/components/ui/data";
import { ProgressBar } from "@/components/ui/feedback";
import { SegmentedControl } from "@/components/ui/form";
import { Markdown } from "@/components/ui/markdown";
import { FileTree, SidebarItem, SidebarSection } from "@/components/ui/nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarDrawer, SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar-layout";

const threads = {
  Today: ["Fix the upload limit", "Release notes for 2.4", "Flaky billing test"],
  "This week": ["Onboarding import", "Speed up search", "Rotate the API keys", "Dark mode audit"],
};

const change = ` export async function upload(file: File) {
-  if (file.size > 25 * MB) throw new Error("Too large");
-  return put(file);
+  if (file.size > 2 * GB) throw new Error("Files can be up to 2 GB.");
+  return file.size > 25 * MB ? putInParts(file, { size: 8 * MB }) : put(file);
 }`;

const plan = `The limit is checked before the upload is split, so anything over **25 MB** fails.

1. Send large files in 8 MB parts
2. Retry a part that fails instead of the whole file
3. Say what the limit is when a file is over it`;

const files = [
  { name: "lib", children: [{ name: "upload.ts" }, { name: "upload.test.ts" }, { name: "storage.ts" }] },
  { name: "app", children: [{ name: "api", children: [{ name: "upload.ts" }] }, { name: "page.tsx" }] },
  { name: "package.json" },
];

const spans = [
  { value: "run", label: "Fix the upload limit", kind: "RUN", color: "muted-foreground", start: 0, duration: 42000 },
  { value: "read", label: "Read 6 files", kind: "TOOL", color: "accent-orange", start: 900, duration: 4200, level: 1 },
  { value: "plan", label: "Plan", kind: "LLM", color: "accent-blue", start: 5200, duration: 8800, level: 1 },
  { value: "edit", label: "Edit upload.ts", kind: "TOOL", color: "accent-orange", start: 14100, duration: 6100, level: 1 },
  { value: "test", label: "bun test", kind: "TOOL", color: "accent-orange", start: 20500, duration: 21400, level: 1 },
];

export function AgentScreen() {
  const [thread, setThread] = useState("Fix the upload limit");
  const [panel, setPanel] = useState("Changes");
  const [sent, setSent] = useState<string[]>([]);
  const details = (
    <>
      <SegmentedControl label="Details" items={["Changes", "Files", "Trace"]} value={panel} onValueChange={(next: string | null) => setPanel(next ?? "Changes")} />
      <ScrollArea label={panel} className="min-h-0 flex-1" contentClassName="flex flex-col gap-4">
        {panel === "Changes" && (
          <>
            <div className="flex flex-col gap-2 rounded-xl bg-muted p-3">
              <p className="flex justify-between font-medium">
                Tests <span className="numeric text-muted-foreground">18 of 21</span>
              </p>
              <ProgressBar value={86} label="Tests passing" />
            </div>
            {[["lib/upload.ts", "+2", "−2"], ["lib/upload.test.ts", "+34", "−0"], ["lib/storage.ts", "+18", "−3"]].map(([name, added, removed]) => (
              <p key={name} className="flex items-center gap-2 px-1">
                <span className="min-w-0 flex-1 truncate">{name}</span>
                <span className="numeric text-xs text-accent-green">{added}</span>
                <span className="numeric text-xs text-accent-red">{removed}</span>
              </p>
            ))}
            <Button>Open pull request</Button>
          </>
        )}
        {panel === "Files" && <FileTree label="Project files" nodes={files} />}
        {panel === "Trace" && (
          <>
            <Timeline label="Trace" spans={spans} />
            <DetailList
              rows={[
                { label: "Duration", icon: Timer, text: <span className="numeric">42.0 s</span> },
                { label: "Tokens", icon: Link2, text: <span className="numeric">48,210 in, 3,904 out</span> },
                { label: "Cost", icon: Coins, text: <span className="numeric">$0.21</span> },
              ]}
            />
          </>
        )}
      </ScrollArea>
    </>
  );
  return (
    <SidebarLayout
      className="h-dvh"
      narrow="drawer"
      title="Threads"
      sidebar={
        <ScrollArea label="Threads" className="min-h-0 flex-1" contentClassName="flex flex-col gap-3 p-2">
          <div className="flex h-8 items-center justify-between px-2 font-semibold">
            Workbench
            <Button variant="ghost" size="icon" aria-label="New thread">
              <PenSquare className="size-4" />
            </Button>
          </div>
          {Object.entries(threads).map(([title, names]) => (
            <SidebarSection key={title} title={title}>
              {names.map((name) => (
                <SidebarItem key={name} label={name} active={thread === name} onClick={() => setThread(name)} />
              ))}
            </SidebarSection>
          ))}
        </ScrollArea>
      }
    >
      <div className="flex min-h-0 min-w-0 flex-1">
        <main className="flex min-h-0 min-w-0 flex-1 flex-col px-4 pb-3">
          <header className="flex h-12 items-center gap-2">
            <SidebarTrigger />
            <h1 className="min-w-0 flex-1 truncate font-semibold">{thread}</h1>
            <span className="flex h-6 items-center gap-1 rounded-lg bg-muted px-2 text-xs font-medium max-sm:hidden">
              <GitBranch aria-hidden className="size-3.5" />
              large-uploads
            </span>
            <Button variant="ghost" size="icon" aria-label="Share">
              <Share2 className="size-4" />
            </Button>
            <SidebarDrawer title="Details" icon={PanelRight} side="right" className="lg:hidden">
              <div className="flex min-h-0 flex-1 flex-col gap-3 p-3">{details}</div>
            </SidebarDrawer>
          </header>
          <ScrollArea label="Conversation" className="min-h-0 flex-1" contentClassName="mx-auto flex w-full max-w-140 flex-col gap-3 pb-4" stickToEnd>
            <MessageBubble from="me">Uploads over 25 MB fail. Find out why and fix it.</MessageBubble>
            <ToolCall verb="Searched" target="“25 * MB” in 214 files" />
            <ToolCall verb="Read" target="lib/upload.ts" />
            <Markdown>{plan}</Markdown>
            <ToolCall verb="Edited" target="lib/upload.ts +2 −2" />
            <CodeBlock fill file="upload.ts" code={change} diff />
            <PermissionCard question="Run the tests?" command="bun test lib/upload.test.ts" />
            {sent.map((message, index) => (
              <MessageBubble key={index} from="me">
                {message}
              </MessageBubble>
            ))}
            {sent.length > 0 && <TypingIndicator />}
          </ScrollArea>
          <div className="mx-auto flex w-full max-w-140 justify-center">
            <Composer placeholder="Ask for a change..." onSend={(text) => setSent((now) => [...now, text])} />
          </div>
        </main>
        <aside aria-label="Details" className="flex min-h-0 w-96 shrink-0 flex-col gap-3 p-3 max-lg:hidden">
          {details}
        </aside>
      </div>
    </SidebarLayout>
  );
}
