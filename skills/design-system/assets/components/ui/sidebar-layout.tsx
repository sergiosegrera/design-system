"use client";

import { useId, useLayoutEffect, useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { useSwipe } from "./use-swipe";

const narrow = "(max-width: 767px)";

function watchWidth(notify: () => void) {
  const query = window.matchMedia(narrow);
  query.addEventListener("change", notify);
  return () => query.removeEventListener("change", notify);
}

/**
 * A sidebar beside the page, opened and closed with the small handle at its edge or a two-finger swipe sideways.
 * On narrow screens the sidebar sits above the page and stays.
 */
export function SidebarLayout({ sidebar, children, saveAs, className }: {
  sidebar: React.ReactNode;
  children: React.ReactNode;
  /** Remembers whether it was closed, under this name. */
  saveAs?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(true);
  // Off until someone opens or closes it, so a sidebar saved as closed doesn't slide shut on load.
  const [animated, setAnimated] = useState(false);
  const stacked = useSyncExternalStore(watchWidth, () => window.matchMedia(narrow).matches, () => false);
  const id = useId();

  const toggle = (next: boolean) => {
    setAnimated(true);
    setOpen(next);
    if (!saveAs) return;
    try {
      localStorage.setItem(saveAs, next ? "open" : "closed");
    } catch {
      // Storage is blocked, so the choice lasts as long as the page.
    }
  };

  // Before the browser draws, so arriving from another page shows no open sidebar first.
  useLayoutEffect(() => {
    if (!saveAs) return;
    try {
      setOpen(localStorage.getItem(saveAs) !== "closed");
    } catch {
      // Blocked storage has nothing to restore.
    }
  }, [saveAs]);

  const swipe = useSwipe({
    directions: stacked ? [] : [open ? "left" : "right"],
    onSwipe: () => toggle(!open),
  });

  const closed = !open && !stacked;
  const slide = animated && "transition-all duration-200 ease-out motion-reduce:transition-none";

  return (
    <div ref={swipe} className={cn("flex min-h-0 min-w-0 flex-col md:flex-row", className)}>
      <div id={id} inert={closed} data-closed={open ? undefined : ""} suppressHydrationWarning className={cn("flex shrink-0 flex-col overflow-hidden md:w-56 md:data-closed:w-0", slide)}>
        {/* Keeps its width while closing, so rows are covered instead of reflowing. */}
        <div className="flex min-h-0 flex-1 flex-col md:w-56">{sidebar}</div>
      </div>
      {/* A loaded page draws before React runs, so this closes a sidebar saved as closed first. The server
          sends it as a script; on the client it is plain text, which React accepts without running. */}
      {saveAs && (
        <script
          type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
          suppressHydrationWarning
          dangerouslySetInnerHTML={{ __html: `try{if(localStorage.getItem(${JSON.stringify(saveAs).replace(/</g, "\\u003c")})==="closed")document.currentScript.previousElementSibling.setAttribute("data-closed","")}catch{}` }}
        />
      )}
      <button
        type="button"
        aria-label={open ? "Close sidebar" : "Open sidebar"}
        aria-expanded={open}
        aria-controls={id}
        onClick={() => toggle(!open)}
        className="group/handle touch-target relative z-10 -mx-1 flex h-14 w-4 shrink-0 items-center justify-center self-center rounded-full max-md:hidden"
      >
        <span aria-hidden className="h-8 w-1 rounded-full bg-border group-hover/handle:bg-muted-foreground" />
      </button>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col">{children}</div>
    </div>
  );
}
