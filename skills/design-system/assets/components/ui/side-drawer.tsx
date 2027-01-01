"use client";

import { Drawer, DrawerBackdrop, DrawerClose, DrawerContent, DrawerTitle, DrawerTrigger } from "@ui-sdk/react/drawer";
import { mergeProps } from "@ui-sdk/react/primitive";
import { Maximize2, Share, X } from "lucide-react";
import type { ComponentProps } from "react";
import { useControllable } from "@/lib/use-controllable";
import { Button, buttonClass } from "./button";
import { triggerProps, type TriggerNode } from "./overlay-base";
import { ScrollArea } from "./scroll-area";
import { useSwipeAway } from "./use-swipe";

export function SideDrawer({ trigger, title, header, children, onExpand, onShare, open, defaultOpen = false, onOpenChange, ...props }: Omit<ComponentProps<typeof DrawerContent>, "title" | "children"> & {
  /** Leave it out to open the drawer with `open`. */
  trigger?: TriggerNode;
  title: React.ReactNode;
  header?: React.ReactNode;
  children: React.ReactNode;
  /** Each shows its button in the header. */
  onExpand?: () => void;
  onShare?: () => void;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  const swipe = useSwipeAway("right", () => setShown(false));
  return (
    <Drawer side="right" open={shown} onOpenChange={(next) => setShown(next)}>
      {trigger !== undefined && <DrawerTrigger {...triggerProps(trigger)} />}
      <DrawerBackdrop />
      <DrawerContent {...mergeProps({ ref: swipe, className: "m-2 flex h-[calc(100%-16px)] w-140 max-w-[calc(100vw-16px)] flex-col gap-4 rounded-xl bg-sheet p-4 text-foreground shadow-float" }, props)}>
        <div className="flex items-center gap-2">
          <DrawerTitle className="font-medium">{title}</DrawerTitle>
          <div className="flex-1">{header}</div>
          {onExpand && (
            <Button variant="secondary" size="icon" aria-label="Expand" onClick={() => onExpand()}>
              <Maximize2 className="size-4" />
            </Button>
          )}
          {onShare && (
            <Button variant="secondary" size="icon" aria-label="Share" onClick={() => onShare()}>
              <Share className="size-4" />
            </Button>
          )}
          <DrawerClose aria-label="Close" className={buttonClass("secondary", "icon")}>
            <X className="size-4" />
          </DrawerClose>
        </div>
        <ScrollArea label={typeof title === "string" ? title : "Details"} className="flex-1">{children}</ScrollArea>
      </DrawerContent>
    </Drawer>
  );
}
