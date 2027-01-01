"use client";

import { Drawer, DrawerBackdrop, DrawerContent, DrawerTitle, DrawerTrigger } from "@ui-sdk/react/drawer";
import { mergeProps } from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { useControllable } from "@/lib/use-controllable";
import { triggerProps, type TriggerNode } from "./overlay-base";
import { useSwipeAway } from "./use-swipe";

export function BottomSheet({ trigger, title, children, open, defaultOpen = false, onOpenChange, ...props }: Omit<ComponentProps<typeof DrawerContent>, "title" | "children"> & {
  /** Leave it out to open the sheet with `open`. */
  trigger?: TriggerNode;
  /** Names the sheet to screen readers. It isn't shown. */
  title: React.ReactNode;
  children: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const swipe = useSwipeAway("down", () => setShown(false));
  return (
    <Drawer side="bottom" open={shown} onOpenChange={(next) => setShown(next)}>
      {trigger !== undefined && <DrawerTrigger {...triggerProps(trigger)} />}
      <DrawerBackdrop />
      <DrawerContent {...mergeProps({ ref: swipe, className: "sheet-bleed mx-auto w-full max-w-105 rounded-t-xl bg-sheet px-5 pt-3 pb-8 text-foreground" }, props)}>
        <div aria-hidden className="mx-auto mb-4 h-1 w-8 rounded-full bg-border" />
        <DrawerTitle className="sr-only">{title}</DrawerTitle>
        {children}
      </DrawerContent>
    </Drawer>
  );
}
