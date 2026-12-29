"use client";

import { Archive, ArrowLeft, Clock, Inbox, Send, Sparkles, Star, Trash2 } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { ActionItem, Avatar, StatusTag, statuses } from "@/components/ui/data";
import { Empty } from "@/components/ui/feedback";
import { FileCard } from "@/components/ui/files";
import { SearchField, SegmentedControl, Textarea } from "@/components/ui/form";
import { SidebarItem, SidebarSection } from "@/components/ui/nav";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarLayout, SidebarTrigger } from "@/components/ui/sidebar-layout";
import { cn } from "@/lib/cn";

type Mail = { id: string; from: string; subject: string; body: string[]; time: string; status?: keyof typeof statuses; unread?: boolean; files?: string[] };

const mail: Mail[] = [
  { id: "contract", from: "Priya Shah", subject: "Contract for the Montreal offsite", time: "9:41", unread: true, status: "review", files: ["Contract.pdf", "Budget.xlsx"], body: ["Hi Sergio,", "The venue sent the contract this morning. The deposit is 30% and it can be refunded until January 15.", "Could you check the numbers against our budget and sign by Friday?"] },
  { id: "upload", from: "Jonas Weber", subject: "Uploads fail over 25 MB", time: "9:02", unread: true, status: "reviewing", body: ["Hello,", "Since yesterday our recordings stop at 25 MB with no message. We have a client session on Thursday and need this working before then."] },
  { id: "deck", from: "Maya Okafor", subject: "Pricing deck, second pass", time: "8:20", files: ["Deck.pptx"], body: ["I cut the deck in half and moved the comparison up front. Tell me if anything you liked is gone."] },
  { id: "invoice", from: "Accounts", subject: "December invoice is ready", time: "Mon", status: "reviewed", files: ["Invoice.pdf"], body: ["Your invoice for December is attached. It will be charged to the card on file on January 2."] },
  { id: "hiring", from: "Sam Lee", subject: "Two candidates for the design role", time: "Mon", body: ["Both did well. I lean to the second for the systems work. Notes are in the shared folder."] },
  { id: "visit", from: "Alex Kim", subject: "Lisbon visit in March", time: "Sun", body: ["Flights are cheapest the week of the 9th. Should I hold them?"] },
];

const drafts: Record<string, string> = {
  contract: "Hey Priya,\n\nThe deposit fits the budget, I will sign today.\n\nThanks,\nSergio",
  upload: "Hey Jonas,\n\nWe found the cause and a fix is in review. It will be live before Thursday.\n\nCheers,\nSergio",
};

const folders = [["Inbox", Inbox], ["Starred", Star], ["Snoozed", Clock], ["Sent", Send], ["Archive", Archive]] as const;

export function InboxScreen() {
  const [folder, setFolder] = useState("Inbox");
  const [filter, setFilter] = useState("All");
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState("contract");
  const [read, setRead] = useState<string[]>(["contract"]);
  const [gone, setGone] = useState<string[]>([]);
  const [reply, setReply] = useState("");
  const [reading, setReading] = useState(false);
  const unread = (item: Mail) => item.unread && !read.includes(item.id);
  const shown = folder === "Inbox"
    ? mail.filter((item) => !gone.includes(item.id) && (filter === "All" || unread(item)) && `${item.from} ${item.subject}`.toLowerCase().includes(query.toLowerCase()))
    : folder === "Archive" ? mail.filter((item) => gone.includes(item.id)) : [];
  const current = shown.find((item) => item.id === open);

  // On a phone the list and the message take turns.
  const inMessage = reading && !!current;

  return (
    <SidebarLayout
      className="h-dvh"
      narrow="drawer"
      title="Folders"
      sidebar={
        <div className="flex flex-col gap-4 p-2">
          <p className="flex items-center gap-2 px-2 pt-2 font-semibold">
            <Avatar size={24} alt="" initials="SS" /> Sergio
          </p>
          <div className="flex flex-col gap-0.5">
            {folders.map(([name, icon]) => (
              <SidebarItem key={name} icon={icon} label={name} active={folder === name} onClick={() => setFolder(name)} />
            ))}
          </div>
          <SidebarSection title="Labels">
            <div className="flex flex-wrap gap-1 px-2 py-1">
              <span className="flex h-6 items-center rounded-lg bg-muted px-2 text-xs font-medium">Clients</span>
              <span className="flex h-6 items-center rounded-lg bg-muted px-2 text-xs font-medium">Finance</span>
              <span className="flex h-6 items-center rounded-lg bg-muted px-2 text-xs font-medium">Travel</span>
            </div>
          </SidebarSection>
        </div>
      }
    >
      <div className="flex min-h-0 min-w-0 flex-1">
        <section aria-label={folder} className={cn("flex min-h-0 w-full shrink-0 flex-col gap-2 p-2 md:w-72 lg:w-96", inMessage && "max-md:hidden")}>
          <div className="flex items-center justify-between gap-2">
            <SidebarTrigger />
            <SearchField label="Search mail" value={query} onValueChange={setQuery} />
            <SegmentedControl label="Show" items={["All", "Unread"]} value={filter} onValueChange={(next: string | null) => setFilter(next ?? "All")} />
          </div>
          <ScrollArea label="Messages" className="min-h-0 flex-1" contentClassName="flex flex-col gap-0.5">
            {shown.map((item) => (
              <button
                key={item.id}
                type="button"
                data-sound-hover
                aria-current={open === item.id ? "true" : undefined}
                onClick={() => {
                  setOpen(item.id);
                  setRead((now) => [...now, item.id]);
                  setReply("");
                  setReading(true);
                }}
                className="flex gap-3 rounded-xl p-3 text-left hover:bg-hover aria-[current]:bg-muted"
              >
                <Avatar alt="" initials={item.from.slice(0, 2).toUpperCase()} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-baseline gap-2">
                    <span className={cn("min-w-0 flex-1 truncate", unread(item) && "font-semibold")}>{item.from}</span>
                    <span className="numeric text-xs text-muted-foreground">{item.time}</span>
                  </span>
                  <span className={cn("block truncate", unread(item) ? "font-medium" : "text-muted-foreground")}>{item.subject}</span>
                  <span className="block truncate text-xs text-muted-foreground">{item.body.at(-1)}</span>
                </span>
              </button>
            ))}
            {!shown.length && <Empty art="/illustrations/folders.png" title="Nothing here" detail="Messages you move here show up in this list." />}
          </ScrollArea>
        </section>
        <main className={cn("flex min-h-0 min-w-0 flex-1 flex-col p-2", !inMessage && "max-md:hidden")}>
          {current ? (
            <>
              <header className="flex h-10 items-center gap-2 px-1 md:px-3">
                <Button variant="ghost" size="icon" aria-label="Back to the list" className="md:hidden" onClick={() => setReading(false)}>
                  <ArrowLeft className="size-4" />
                </Button>
                <h1 className="min-w-0 flex-1 truncate text-xl font-semibold">{current.subject}</h1>
                {current.status && <span className="max-sm:hidden"><StatusTag status={current.status} /></span>}
                <Button variant="ghost" size="icon" aria-label="Archive" onClick={() => setGone((now) => [...now, current.id])}>
                  <Archive className="size-4" />
                </Button>
                <Button variant="ghost" size="icon" aria-label="Delete" onClick={() => setGone((now) => [...now, current.id])}>
                  <Trash2 className="size-4" />
                </Button>
              </header>
              <ScrollArea key={current.id} label="Message" className="min-h-0 flex-1" contentClassName="flex max-w-160 flex-col gap-3 p-3">
                <p className="text-xs text-muted-foreground">{current.from} to you, {current.time}</p>
                {current.body.map((line) => <p key={line}>{line}</p>)}
                {current.files && (
                  <div className="flex flex-wrap gap-3 py-2">
                    {current.files.map((name) => <FileCard key={name} name={name} />)}
                  </div>
                )}
                {current.id === "contract" && (
                  <div className="rounded-xl bg-muted p-3">
                    <p className="flex items-center gap-2 pb-1 text-xs text-muted-foreground">
                      <Sparkles aria-hidden className="size-3.5" /> Found in this message
                    </p>
                    <ActionItem title="Check the contract against the budget" />
                    <ActionItem title="Sign and return it by Friday" />
                  </div>
                )}
              </ScrollArea>
              <form
                className="flex max-w-160 flex-col gap-2 p-3"
                onSubmit={(event) => {
                  event.preventDefault();
                  setReply("");
                }}
              >
                <Textarea aria-label="Reply" placeholder={`Reply to ${current.from}...`} value={reply} onValueChange={setReply} />
                <div className="flex justify-between gap-2">
                  <Button type="button" variant="secondary" icon={<Sparkles aria-hidden className="size-4" />} onClick={() => setReply(drafts[current.id] ?? "Thanks, I will take a look today.\n\nSergio")}>
                    Draft a reply
                  </Button>
                  <Button type="submit" disabled={!reply.trim()} data-sound="success">
                    Send
                  </Button>
                </div>
              </form>
            </>
          ) : (
            <Empty art="/illustrations/envelopes.png" title="No message open" detail="Pick one from the list to read it." />
          )}
        </main>
      </div>
    </SidebarLayout>
  );
}
