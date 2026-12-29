"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { toast } from "@/components/ui/feedback";
import { LevelBars } from "@/components/ui/meetings";
import { ScrollArea } from "@/components/ui/scroll-area";

const lines = [
  ["Maya", "12:11", "The new onboarding is ready. Should we ship it on Thursday?"],
  ["Jonas", "12:18", "I'd like one more day to test the import."],
  ["Sam", "12:23", "Friday works for me."],
  ["Jonas", "12:31", "Yes, I'll post them in the channel."],
  ["Maya", "12:36", "Great. Then I'll write the announcement."],
  ["Sam", "12:41", "Can we add the known limits to it?"],
  ["Jonas", "12:44", "Yes. Large imports are still slow."],
  ["Maya", "12:52", "I'll put that in the second paragraph."],
  ["Sam", "13:01", "I'll read it over after lunch."],
  ["Jonas", "13:05", "Then we're set for Thursday."],
];

export function MeetingsScreen() {
  const [recording, setRecording] = useState(true);
  return (
    <div className="flex h-dvh flex-col">
      <header className="flex h-13 items-center gap-2 px-4">
        <span aria-hidden className="mr-2 flex gap-2">
          {["#ff5f57", "#febc2e", "#28c840"].map((color) => (
            <span key={color} className="size-3 rounded-full" style={{ background: color }} />
          ))}
        </span>
        {recording && <span aria-label="Recording" className="size-2 rounded-full bg-destructive" />}
        <span className="numeric text-muted-foreground">12:48</span>
        {recording && <LevelBars live levels={[0.1, 0.2, 0.4, 0.7, 0.5, 0.8, 0.3, 0.1, 0.5, 0.9, 0.6, 0.4, 0.7, 0.2]} />}
        <span className="flex-1" />
        {!recording && (
          <Button variant="ghost" onClick={() => toast("Transcript copied")}>
            Copy
          </Button>
        )}
        <Button data-sound={recording ? undefined : "record"} onClick={() => setRecording((on) => !on)}>{recording ? "Stop" : "Start"}</Button>
      </header>
      <main className="flex min-h-0 flex-1 flex-col">
        <ScrollArea label="Transcript" className="flex-1" contentClassName="flex flex-col gap-4 px-4 py-4" stickToEnd>
        {lines.map(([who, time, text]) => (
          <div key={time}>
            <p className="flex justify-between text-xs text-muted-foreground">
              <span className="font-medium">{who}</span>
              <span className="numeric">{time}</span>
            </p>
            <p>{text}</p>
          </div>
        ))}
        </ScrollArea>
      </main>
    </div>
  );
}
