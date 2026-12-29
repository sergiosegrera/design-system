"use client";

import { Hash, PenSquare, Search, Users, X } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Composer } from "@/components/ui/chat";
import { Avatar } from "@/components/ui/data";
import { cn } from "@/lib/cn";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarDrawer } from "@/components/ui/sidebar-layout";

const earlier = [
  ["Sam", "Mon", "Draft of the pricing page is in the folder."],
  ["Alex", "Mon", "Reading it now."],
  ["Maya", "Mon", "The second section is much clearer."],
  ["Sam", "Mon", "I cut it in half."],
  ["Alex", "Mon", "Ship it after the release."],
  ["Maya", "8:02", "Morning. The build is green again."],
  ["Sam", "8:10", "Nice. I will start on the release notes after standup."],
  ["Alex", "8:14", "I am looking at the upload reports from last night."],
  ["Maya", "8:31", "Two more came in, both large files."],
  ["Sam", "8:45", "Standup in five."],
  ["Maya", "9:05", "Notes from standup are in the channel doc."],
] as const;

function Message({ who, time, children }: { who: string; time: string; children: React.ReactNode }) {
  return (
    <div className="flex gap-3">
      <Avatar alt={who} initials={who.slice(0, 2).toUpperCase()} />
      <div>
        <p>
          <span className="font-semibold">{who}</span> <span className="numeric text-xs text-muted-foreground">{time}</span>
        </p>
        {children}
      </div>
    </div>
  );
}

const reactions = (items: string[]) => (
  <div className="mt-1 flex gap-1">
    {items.map((item) => (
      <span key={item} className="numeric rounded-lg bg-muted px-2 text-xs leading-6">
        {item}
      </span>
    ))}
  </div>
);

export function TeamScreen() {
  const [channel, setChannel] = useState("release");
  // Until someone chooses, the thread shows where there is room for it beside the channel.
  const [thread, setThread] = useState<boolean | null>(null);
  const [sent, setSent] = useState<string[]>([]);
  const nav = (
    <>
    <div className="flex h-8 items-center justify-between px-2 font-semibold">
      a5o
      <Button variant="ghost" size="icon" aria-label="New message">
        <PenSquare className="size-4" />
      </Button>
    </div>
    <p className="px-2 py-2 text-xs text-muted-foreground">Channels</p>
    {["release", "design", "general", "random"].map((name) => (
      <button key={name} type="button" data-sound-hover onClick={() => setChannel(name)} aria-current={channel === name ? "page" : undefined} className={cn("flex h-8 pointer-coarse:h-11 items-center gap-2 rounded-lg px-2 text-muted-foreground aria-[current]:bg-card aria-[current]:text-foreground", name === "design" && "font-semibold text-foreground")}>
        <Hash aria-hidden className="size-4" />
        <span className="flex-1 text-left">{name}</span>
        {name === "design" && <span className="numeric rounded-full bg-foreground px-1.5 text-xs leading-4 text-background">3</span>}
      </button>
    ))}
    </>
  );
  return (
    <div className="relative flex h-dvh">
      <aside className="max-md:hidden flex w-56 shrink-0 flex-col gap-0.5 p-2">
        {nav}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col px-4 pb-3">
        <header className="flex h-12 items-center gap-1">
          <SidebarDrawer title="Channels" className="md:hidden">
            <div className="flex flex-col gap-0.5 p-2">{nav}</div>
          </SidebarDrawer>
          <h1 className="flex flex-1 items-center gap-1 font-semibold">
            <Hash aria-hidden className="size-4 text-muted-foreground" />
            {channel}
          </h1>
          <Button variant="ghost" size="icon" aria-label="Members">
            <Users className="size-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="Search">
            <Search className="size-4 text-muted-foreground" />
          </Button>
        </header>
        <ScrollArea label="Messages" className="flex-1" contentClassName="flex min-h-full flex-col justify-end gap-4 pb-4" stickToEnd>
          {earlier.map(([who, time, text]) => (
            <Message key={text} who={who} time={time}>
              <p>{text}</p>
            </Message>
          ))}
          <Message who="Sam" time="9:12">
            <p>Release notes are up for review.</p>
            {reactions(["👍 3", "👀 5"])}
          </Message>
          <Message who="Alex" time="9:18">
            <p>The upload bug is still open. I can take it this morning.</p>
            <button type="button" onClick={() => setThread(true)} className="touch-target relative text-xs">
              <span className="font-semibold">2 replies</span> <span className="text-muted-foreground">Last reply at 9:30</span>
            </button>
          </Message>
          <Message who="Maya" time="9:41">
            <p>Sounds good. Let's ship Friday if it's fixed.</p>
            {reactions(["❤️ 2"])}
          </Message>
          {sent.map((text, index) => (
            <Message key={index} who="You" time="now">
              <p>{text}</p>
            </Message>
          ))}
        </ScrollArea>
        <Composer placeholder={`Message #${channel}`} onSend={(text) => setSent((now) => [...now, text])} />
      </main>
      {thread !== false && (
        <aside aria-label="Thread" className={cn("flex w-80 shrink-0 flex-col gap-4 px-4 max-md:absolute max-md:inset-0 max-md:z-10 max-md:w-full max-md:bg-background max-md:pb-3", thread === null && "max-md:hidden")}>
          <div className="flex h-12 items-center justify-between">
            <h2 className="font-semibold">Thread</h2>
            <Button variant="ghost" size="icon" aria-label="Close thread" onClick={() => setThread(false)}>
              <X className="size-4" />
            </Button>
          </div>
          <Message who="Alex" time="9:18">
            <p>The upload bug is still open. I can take it this morning.</p>
          </Message>
          <p className="text-xs text-muted-foreground">2 replies</p>
          <Message who="Sam" time="9:24">
            <p>Thanks. It only happens over 25 MB.</p>
          </Message>
          <Message who="Alex" time="9:30">
            <p>Found it. Fix coming before lunch.</p>
          </Message>
          <Composer placeholder="Reply..." />
        </aside>
      )}
    </div>
  );
}
