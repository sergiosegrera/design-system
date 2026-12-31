"use client";

import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandList } from "@ui-sdk/react/command";
import { Dialog, DialogBackdrop, DialogContent, DialogShortcut, DialogTitle, DialogTrigger } from "@ui-sdk/react/dialog";
import { Search } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { catalog } from "@/lib/catalog";
import { cn, popupMotion } from "@/lib/cn";
import { screens } from "@/lib/sections";

const groups = [
  { label: "Docs", items: [{ href: "/", title: "Overview", about: "Components and screens in one page" }, { href: "/docs", title: "Foundations", about: "Color, type, spacing, rules, install, onboarding prompt" }, { href: "/illustrations", title: "Illustrations", about: "Hand-drawn illustrations and their prompt" }, { href: "/icons", title: "Icons", about: "Hand-drawn SVG icons and how to draw more" }] },
  { label: "Components", items: catalog.map((item) => ({ href: `/components/${item.slug}`, title: item.title, about: item.about })) },
  { label: "Screens", items: screens.map((screen) => ({ href: `/screens/${screen.name}`, title: screen.title, about: "screen" })) },
];

/** Tab and Shift+Tab move through the results, like the arrow keys, and focus stays in the field. */
function tabMovesHighlight(event: React.KeyboardEvent<HTMLElement>) {
  if (event.key !== "Tab") return;
  event.preventDefault();
  event.stopPropagation();
  const input = event.currentTarget.querySelector("input");
  input?.focus();
  input?.dispatchEvent(new KeyboardEvent("keydown", { key: event.shiftKey ? "ArrowUp" : "ArrowDown", bubbles: true, cancelable: true }));
}

/** The search bar in the header, and the ⌘K menu it opens. */
export function SiteSearch() {
  const router = useRouter();
  const [open, setOpen] = useState(false);
  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger
        shortcut="mod+k"
        aria-label="Search"
        className="touch-target relative flex size-8 shrink-0 items-center justify-center gap-2 rounded-lg bg-muted text-muted-foreground sm:w-48 sm:justify-start sm:px-2 lg:w-40 xl:w-64"
      >
        <Search aria-hidden className="size-4" />
        <span className="hidden flex-1 text-left sm:block">Search...</span>
        <DialogShortcut className="hidden rounded-sm bg-card px-1 font-sans text-xs leading-5 sm:block" />
      </DialogTrigger>
      <DialogBackdrop />
      <DialogContent onKeyDownCapture={tabMovesHighlight} className={cn(popupMotion, "fixed inset-x-0 top-[12dvh] z-50 mx-auto h-fit w-120 max-w-[calc(100vw-32px)] rounded-xl bg-popover p-1 text-foreground shadow-float")}>
        <DialogTitle className="sr-only">Search components and screens</DialogTitle>
        <Command
          onAction={(href) => {
            setOpen(false);
            router.push(href);
          }}
        >
          <CommandInput aria-label="Search" placeholder="Search components and screens..." className="h-10 w-full bg-transparent px-2 outline-none placeholder:text-muted-foreground" />
          <CommandEmpty className="px-2 text-muted-foreground not-empty:py-3">Nothing matches.</CommandEmpty>
          <ScrollArea label="Results" className="max-h-[50dvh] [&_[data-slot=scroll-area-viewport]]:scroll-py-8">
            <CommandList>
              {groups.map((group) => (
                <CommandGroup key={group.label}>
                  <CommandGroupLabel className="block px-2 py-1 text-xs text-muted-foreground">{group.label}</CommandGroupLabel>
                  {group.items.map((item) => (
                    <CommandItem key={item.href} value={item.href} keywords={[item.title]} className="flex h-8 items-center rounded-lg px-2 data-highlighted:bg-border pointer-coarse:h-11">
                      {item.title}
                    </CommandItem>
                  ))}
                </CommandGroup>
              ))}
            </CommandList>
          </ScrollArea>
        </Command>
      </DialogContent>
    </Dialog>
  );
}
