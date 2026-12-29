"use client";

import { Play } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Checkbox, SegmentedControl, Switch } from "@/components/ui/form";
import { play, setSound, type SoundName, useSound } from "@/components/ui/sound";

const uses: Record<SoundName, string> = {
  hover: "The pointer moving onto a choice in a sidebar, menu, list or tabs.",
  press: "A button.",
  tick: "A tab, menu item, option or checkbox.",
  on: "A switch turning on.",
  off: "A switch turning off.",
  success: "Something was saved or sent. Call it yourself.",
  error: "Something failed. Call it yourself.",
  message: "A new message arrived, even in a background tab. Call it yourself.",
  record: "Recording started. Play it before the microphone opens.",
};

export function SoundDemo() {
  const on = useSound();
  return (
    <div className="flex w-full max-w-120 flex-col gap-6">
      <label className="flex items-center gap-2">
        <Switch
          checked={on}
          onCheckedChange={(next) => {
            setSound(next);
            if (next) play("on");
          }}
        />
        Interface sounds
      </label>
      <ul className="flex flex-col gap-0.5">
        {Object.entries(uses).map(([name, use]) => (
          <li key={name} className="flex min-h-14 items-center justify-between gap-4 rounded-xl bg-muted px-3 py-2">
            <div>
              <p className="font-mono">{name}</p>
              <p className="text-xs leading-5 text-muted-foreground">{use}</p>
            </div>
            {/* Plays even while sounds are off, and without the button's own sound on top. */}
            <Button size="icon" variant="ghost" aria-label={`Play ${name}`} data-sound="none" onClick={() => play(name as SoundName, { always: true })}>
              <Play aria-hidden className="size-4" />
            </Button>
          </li>
        ))}
      </ul>
      <div className="flex flex-col gap-3">
        <p className="text-xs leading-5 text-muted-foreground">Turn sounds on to hear them on real controls.</p>
        <div className="flex flex-wrap items-center gap-4">
          <Button>Button</Button>
          <Button data-sound="success">Save</Button>
          <Button variant="destructive" data-sound="error">Fail</Button>
          <SegmentedControl label="View" items={["List", "Board"]} defaultValue="List" />
          <Checkbox label="Checkbox" />
          <label className="flex items-center gap-2"><Switch /> Switch</label>
        </div>
      </div>
    </div>
  );
}
