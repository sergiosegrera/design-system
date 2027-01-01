"use client";

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import { ChevronDown, Terminal } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type ToolCallProps = Omit<ComponentProps<"div">, "children"> & {
  verb: React.ReactNode;
  target?: React.ReactNode;
  /** A terminal by default. Pass null to leave it out. */
  icon?: React.ReactNode;
  /** Details, such as the output. The line then opens and closes them, so keep links out of `verb` and `target`. */
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

export function ToolCall({ verb, target, icon = <Terminal aria-hidden className="size-3.5" />, children, open, defaultOpen, onOpenChange, className, ...props }: ToolCallProps) {
  const line = (
    <>
      {icon}
      <span className="font-medium">{verb}</span>
      <span>{target}</span>
    </>
  );
  if (!children) {
    return (
      <div {...props} className={cn("flex items-center gap-2 text-xs text-muted-foreground", className)}>
        {line}
      </div>
    );
  }
  return (
    <Collapsible {...props} open={open} defaultOpen={defaultOpen} onOpenChange={(next: boolean) => onOpenChange?.(next)} className={cn("text-xs text-muted-foreground", className)}>
      <CollapsibleTrigger className="touch-target group relative flex items-center gap-2 text-left hover:text-foreground">
        {line}
        <ChevronDown aria-hidden className="size-3 transition-transform group-data-panel-open:rotate-180 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsiblePanel className="h-(--collapsible-panel-height) overflow-hidden transition-all duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none">
        {/* Padding sits inside, so the panel can close to nothing. */}
        <div className="pt-1 pl-5.5">{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
