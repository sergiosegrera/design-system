"use client";

import { ScrollArea as Base, ScrollAreaContent, ScrollAreaScrollbar, ScrollAreaThumb, ScrollAreaViewport } from "@ui-sdk/react/scroll-area";
import { cn } from "@/lib/cn";

/** Everything that scrolls uses this. The fade shows only where there is more. */
export function ScrollArea({ label, className, children }: { label: string; className?: string; children: React.ReactNode }) {
  return (
    <Base className={cn("relative", className)}>
      <ScrollAreaViewport role="region" aria-label={label} className="fade size-full">
        <ScrollAreaContent>{children}</ScrollAreaContent>
      </ScrollAreaViewport>
      <ScrollAreaScrollbar orientation="vertical" className="w-1 opacity-0 data-visible:opacity-100">
        <ScrollAreaThumb className="w-1 rounded-full bg-border" />
      </ScrollAreaScrollbar>
    </Base>
  );
}
