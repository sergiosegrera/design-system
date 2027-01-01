"use client";

import { Tooltip, TooltipContent, TooltipShortcut, TooltipTrigger } from "@ui-sdk/react/tooltip";
import { useEffect, useRef, type ComponentProps } from "react";
import { cn, popupMotion } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";

/** Touch has no hover, so holding a finger on a control shows its tip and doesn't press it. */
function useLongPress(show: () => void, hide: () => void) {
  const held = useRef(false);
  const timer = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);

  const end = () => {
    clearTimeout(timer.current);
    if (!held.current) return;
    // The click that follows the release must not reach the control. It arrives before the timer below.
    const swallow = (event: Event) => {
      event.preventDefault();
      event.stopPropagation();
    };
    document.addEventListener("click", swallow, { capture: true, once: true });
    setTimeout(() => document.removeEventListener("click", swallow, { capture: true }), 100);
    // Stays long enough to read after the finger lifts.
    timer.current = setTimeout(() => {
      held.current = false;
      hide();
    }, 1500);
  };

  return {
    held,
    props: {
      "data-hold": "",
      onPointerDown: (event: React.PointerEvent) => {
        clearTimeout(timer.current);
        held.current = false;
        if (event.pointerType !== "touch") return;
        timer.current = setTimeout(() => {
          held.current = true;
          show();
        }, 500);
      },
      onPointerUp: end,
      // A scroll takes the finger over.
      onPointerCancel: end,
      onContextMenu: (event: React.MouseEvent) => {
        if (window.matchMedia("(pointer: coarse)").matches) event.preventDefault();
      },
    },
  };
}

/** Wraps any control that passes its props on to the element it renders. */
export function Hint({ label, shortcut, side, open, defaultOpen = false, onOpenChange, children }: {
  label: React.ReactNode;
  shortcut?: string;
  side?: ComponentProps<typeof TooltipContent>["side"];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  children: React.ReactElement;
}) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const hold = useLongPress(() => setShown(true), () => setShown(false));
  return (
    <Tooltip
      open={shown}
      onOpenChange={(next, details) => {
        // Lifting the finger is not a press on the control, so it leaves the tip showing.
        if (!next && hold.held.current) details.cancel();
        else setShown(next);
      }}
    >
      <TooltipTrigger render={children} {...hold.props} />
      <TooltipContent side={side} className={cn(popupMotion, "flex items-center gap-2 rounded-lg bg-foreground px-2 py-1 text-xs text-background data-instant:transition-none")}>
        {label}
        {shortcut && <TooltipShortcut className="opacity-60">{shortcut}</TooltipShortcut>}
      </TooltipContent>
    </Tooltip>
  );
}
