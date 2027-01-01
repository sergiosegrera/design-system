"use client";

import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";

export type BottomNavItem = {
  /** Names the button for screen readers, and says which one is current. */
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  /** Makes the item a link. */
  href?: string;
};

export type BottomNavProps = Omit<ComponentProps<"nav">, "children"> & {
  items: BottomNavItem[];
  /** The label of the current item. `null` marks none. */
  current?: string | null;
  /** The first item when left out. */
  defaultCurrent?: string | null;
  onCurrentChange?: (label: string) => void;
  /** A router's link to render instead of `a`, such as Link from next/link. */
  linkAs?: React.ElementType;
};

/** The floating bar on phone screens. */
export function BottomNav({ items, current, defaultCurrent, onCurrentChange, linkAs = "a", className, ...props }: BottomNavProps) {
  const [active, setActive] = useControllable(current, defaultCurrent === undefined ? (items[0]?.label ?? null) : defaultCurrent);
  return (
    <nav aria-label="Primary" {...props} className={cn("inline-flex gap-1 rounded-xl bg-popover p-1 shadow-float", className)}>
      {items.map(({ label, icon: Icon, href }) => {
        const Tag: React.ElementType = href ? linkAs : "button";
        return (
          <Tag
            key={label}
            type={href ? undefined : "button"}
            href={href}
            aria-label={label}
            aria-current={active === label ? "page" : undefined}
            onClick={(event: React.MouseEvent) => {
              // A modified click opens the link elsewhere, and this page stays current.
              if (href && (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)) return;
              setActive(label);
              onCurrentChange?.(label);
            }}
            className="grid size-12 place-items-center rounded-lg text-muted-foreground hover:text-foreground aria-[current]:bg-border aria-[current]:text-foreground"
          >
            <Icon className="size-5" />
          </Tag>
        );
      })}
    </nav>
  );
}
