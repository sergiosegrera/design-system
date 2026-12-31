"use client";

import { ArrowLeft, Ellipsis, FileText, Pencil, Plus, Share } from "lucide-react";
import { useState } from "react";
import { InkBell, InkGlobe, InkMicrophone, InkNotebook, InkPerson } from "@/components/icons";
import { Button, buttonClass } from "@/components/ui/button";
import { Composer, MessageBubble } from "@/components/ui/chat";
import { Chip } from "@/components/ui/data";
import { toast } from "@/components/ui/feedback";
import { Checkbox, Input, RadioGroup, Select, Switch } from "@/components/ui/form";
import { SidebarItem } from "@/components/ui/nav";
import { ConfirmDialog } from "@/components/ui/overlay";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarDrawer } from "@/components/ui/sidebar-layout";

const chats = ["Weekly sync recap", "Fix the upload error", "Pricing page copy", "Trip to Montreal"];

export function ChatScreen() {
  const [chat, setChat] = useState(chats[0]!);
  const [sent, setSent] = useState<string[]>([]);
  const nav = (
    <>
    <div className="flex h-8 items-center justify-between px-2 text-xs text-muted-foreground">
      Work
      <Button variant="ghost" size="icon" aria-label="New chat">
        <Plus className="size-4" />
      </Button>
    </div>
    <p className="px-2 py-1 font-medium">Chats</p>
    {chats.map((name) => (
      <SidebarItem key={name} label={name} active={chat === name} onClick={() => setChat(name)} />
    ))}
    </>
  );
  return (
    <div className="flex h-dvh">
      <aside className="max-md:hidden flex w-56 shrink-0 flex-col gap-0.5 p-2">
        {nav}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 items-center gap-1 px-2 md:px-4">
          <SidebarDrawer title="Chats" className="md:hidden">
            <div className="flex flex-col gap-0.5 p-2">{nav}</div>
          </SidebarDrawer>
          <h1 className="min-w-0 flex-1 truncate font-medium">{chat}</h1>
          <Button variant="ghost" size="icon" aria-label="Share">
            <Share className="size-4 text-muted-foreground" />
          </Button>
          <Button variant="ghost" size="icon" aria-label="More">
            <Ellipsis className="size-4 text-muted-foreground" />
          </Button>
        </header>
        <ScrollArea label="Messages" className="flex-1" contentClassName="mx-auto flex max-w-128 flex-col gap-3 px-2 py-4" stickToEnd>
          <div className="flex justify-end">
            <Chip>weekly-sync.md</Chip>
          </div>
          <MessageBubble from="me">Summarize the last meeting and draft the follow-up</MessageBubble>
          {(
            [
              [FileText, "Read", "weekly-sync.md"],
              [Pencil, "Wrote", "follow-up.md"],
            ] as const
          ).map(([Icon, verb, file]) => (
            <p key={verb} className="flex items-center gap-2 text-xs text-muted-foreground">
              <Icon aria-hidden className="size-3.5" />
              <span className="font-medium">{verb}</span>
              {file}
            </p>
          ))}
          <p>The team agreed to ship the new composer on Friday. Sam owns the release notes, and the upload bug is still open.</p>
          <div className="flex gap-2">
            <ConfirmDialog variant="primary" trigger="Send follow-up" title="Send this follow-up?" description="It goes to everyone who was in the meeting." />
            <Button variant="ghost">Discard</Button>
          </div>
          {sent.map((text, index) => (
            <MessageBubble key={index} from="me">
              {text}
            </MessageBubble>
          ))}
        </ScrollArea>
        <div className="mx-auto flex w-full max-w-128 justify-center px-2 pb-3">
          <Composer placeholder="Work on a5o..." onSend={(text) => setSent((now) => [...now, text])} />
        </div>
      </main>
    </div>
  );
}

function Row({ icon: Icon, title, detail, children }: { icon: typeof InkBell; title: string; detail: string; children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3">
      <Icon size="xs" />
      <div className="min-w-0 flex-1">
        <p>{title}</p>
        <p className="text-xs text-muted-foreground">{detail}</p>
      </div>
      {children}
    </div>
  );
}

export function SettingsScreen() {
  const [tab, setTab] = useState("General");
  const nav = (
    <>
    <a href="/view/chat" className="flex h-8 items-center gap-2 px-2 font-medium">
      <ArrowLeft aria-hidden className="size-4 text-muted-foreground" />
      Settings
    </a>
    {["General", "Notifications", "Models"].map((name) => (
      <SidebarItem key={name} label={name} active={tab === name} onClick={() => setTab(name)} />
    ))}
    </>
  );
  return (
    <div className="flex h-dvh">
      <aside className="max-md:hidden flex w-56 shrink-0 flex-col gap-0.5 p-2">
        {nav}
      </aside>
      <main className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-12 shrink-0 items-center px-2 md:hidden">
          <SidebarDrawer title="Settings sections" className="md:hidden">
            <div className="flex flex-col gap-0.5 p-2">{nav}</div>
          </SidebarDrawer>
        </header>
        <ScrollArea label={tab} className="flex-1" contentClassName="px-4 pb-8 md:py-12">
        <form
          className="mx-auto flex max-w-108 flex-col gap-4"
          onSubmit={(event) => {
            event.preventDefault();
            toast("Settings saved");
          }}
        >
          <h1 className="font-serif text-3xl leading-9">{tab}</h1>
          <Row icon={InkPerson} title="Your name" detail="Shown in transcripts">
            <Input aria-label="Your name" defaultValue="Sam" className="max-w-44" />
          </Row>
          <Row icon={InkGlobe} title="Language" detail="For recaps and transcripts">
            <div className="w-44">
              <Select label="Language" items={["English", "French", "Spanish"]} defaultValue="English" />
            </div>
          </Row>
          <Row icon={InkNotebook} title="Meeting recaps" detail="When to send a summary">
            <div className="w-44">
              <Select label="Meeting recaps" items={["Every meeting", "Daily", "Weekly"]} defaultValue="Every meeting" />
            </div>
          </Row>
          <Row icon={InkMicrophone} title="Record system audio" detail="Captures the other side of a call">
            <Switch defaultChecked aria-label="Record system audio" />
          </Row>
          <Row icon={InkBell} title="Notifications" detail="When an agent replies">
            <Switch aria-label="Notifications" />
          </Row>
          <fieldset className="flex flex-col items-start gap-2 pt-2">
            <legend className="mb-2 text-xs font-medium text-muted-foreground">Include in recaps</legend>
            <Checkbox label="Decisions" defaultChecked />
            <Checkbox label="Action items" defaultChecked />
            <Checkbox label="Full transcript" />
          </fieldset>
          <div className="flex flex-col gap-2 pt-2">
            <p className="text-xs font-medium text-muted-foreground">Speech model</p>
            <RadioGroup label="Speech model" options={["Fast", "Accurate"]} defaultValue="Fast" />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="reset" className={buttonClass("ghost")}>Cancel</button>
            <button type="submit" className={buttonClass()}>Save</button>
          </div>
        </form>
        </ScrollArea>
      </main>
    </div>
  );
}
