"use client";

import { Menu, MenuContent, MenuItem, MenuItemIcon, MenuTrigger } from "@ui-sdk/react/menu";
import { mergeProps } from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { popup, row, triggerProps, type TriggerNode } from "./overlay-base";

export type ActionMenuItemData = {
  label: React.ReactNode;
  /** Identifies the item, in `onAction`. Needed when two labels are the same, or a label isn't a string. */
  value?: string;
  icon?: React.ReactNode;
  /** The keys that do the same thing. Shown only, not bound. */
  shortcut?: string;
  destructive?: boolean;
  disabled?: boolean;
  /** Runs when the item is chosen. A returned Promise keeps the item pending and the menu open until it settles. */
  onSelect?: ComponentProps<typeof MenuItem>["onSelect"];
};

export function ActionMenuItem({ label, value, icon, shortcut, destructive, disabled, onSelect, ...props }: ActionMenuItemData & Omit<ComponentProps<typeof MenuItem>, keyof ActionMenuItemData | "children">) {
  const text = typeof label === "string" ? label : undefined;
  return (
    <MenuItem {...mergeProps({ className: cn(row, "justify-start gap-2 data-pending:opacity-40", destructive && "text-destructive") }, props)} value={value ?? text} label={text} disabled={disabled} onSelect={onSelect}>
      {icon && (
        <MenuItemIcon className="grid size-4 shrink-0 place-items-center">{icon}</MenuItemIcon>
      )}
      <span className="min-w-0 flex-1 truncate">{label}</span>
      {shortcut && <span aria-hidden className="text-xs text-muted-foreground">{shortcut}</span>}
    </MenuItem>
  );
}

export function ActionMenu({ trigger, items = [], open, defaultOpen = false, onOpenChange, onAction, className, children, ...props }: Omit<ComponentProps<typeof MenuContent>, "children"> & {
  trigger: TriggerNode;
  items?: ActionMenuItemData[];
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** Hears the `value` of whichever item was chosen. */
  onAction?: ComponentProps<typeof Menu>["onAction"];
  /** More of the menu, after the items. */
  children?: React.ReactNode;
}) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Menu open={shown} onOpenChange={(next) => setShown(next)} onAction={onAction}>
      <MenuTrigger {...triggerProps(trigger)} />
      <MenuContent {...mergeProps({ className: cn(popup, "w-44 p-1") }, props, { className })}>
        {items.map((item, index) => (
          <ActionMenuItem key={item.value ?? (typeof item.label === "string" ? item.label : index)} {...item} />
        ))}
        {children}
      </MenuContent>
    </Menu>
  );
}
