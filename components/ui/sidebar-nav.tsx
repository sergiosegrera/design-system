"use client";

import { Collapsible, CollapsiblePanel, CollapsibleTrigger } from "@ui-sdk/react/collapsible";
import { ChevronRight, type Folder } from "lucide-react";
import { useId, type ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type SidebarItemProps = Omit<React.HTMLAttributes<HTMLElement>, "children"> & {
  ref?: React.Ref<HTMLElement>;
  icon?: typeof Folder;
  label: React.ReactNode;
  active?: boolean;
  /** Makes the item a link. */
  href?: string;
  /** A router's link to render instead of `a`, such as Link from next/link. */
  linkAs?: React.ElementType;
  /** The same as `linkAs`. */
  as?: React.ElementType;
};

// Sidebar rows sit close and fold inside a clipping panel, so the focus ring is drawn inside them.
export function SidebarItem({ icon: Icon, label, active, href, linkAs, as, className, ...props }: SidebarItemProps) {
  const Tag: React.ElementType = href ? (linkAs ?? as ?? "a") : "button";
  return (
    <Tag type={href ? undefined : "button"} href={href} aria-current={active ? "page" : undefined} data-sound-hover {...props} className={cn("flex h-8 pointer-coarse:h-11 w-52 shrink-0 items-center gap-2 rounded-lg px-2 font-medium focus-visible:-outline-offset-2", active ? "bg-muted text-foreground" : "text-muted-foreground hover:bg-hover hover:text-foreground", className)}>
      {Icon && <Icon aria-hidden className="size-4" />}
      {label}
    </Tag>
  );
}

export type SidebarSectionProps = Omit<ComponentProps<"div">, "title" | "onChange" | "defaultValue" | "dir"> & {
  title: React.ReactNode;
  /** Lets the title fold the group away. The props below apply only then. */
  collapsible?: boolean;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
};

/** A title over a group of sidebar items. With `collapsible`, the title folds the group away. */
export function SidebarSection({ title, collapsible, open, defaultOpen = true, onOpenChange, children, ...props }: SidebarSectionProps) {
  const id = useId();
  const heading = "flex h-8 w-full items-center gap-1 rounded-lg px-2 text-xs text-muted-foreground/70 focus-visible:-outline-offset-2";
  const items = "flex flex-col gap-0.5";
  if (!collapsible) {
    return (
      <div role="group" aria-labelledby={id} {...props}>
        <p id={id} aria-hidden className={heading}>{title}</p>
        <div className={items}>{children}</div>
      </div>
    );
  }
  return (
    <Collapsible {...props} open={open} defaultOpen={defaultOpen} onOpenChange={(next: boolean) => onOpenChange?.(next)}>
      <CollapsibleTrigger className={cn(heading, "group pointer-coarse:h-11 hover:text-foreground")}>
        {title}
        <ChevronRight aria-hidden className="size-3 transition-transform group-data-open:rotate-90 motion-reduce:transition-none" />
      </CollapsibleTrigger>
      <CollapsiblePanel className="h-(--collapsible-panel-height) overflow-hidden transition-all duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none">
        <div className={items}>{children}</div>
      </CollapsiblePanel>
    </Collapsible>
  );
}
