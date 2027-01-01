"use client";

import { useAsyncOptions } from "@ui-sdk/react/async-options";
import { Command, CommandEmpty, CommandGroup, CommandGroupLabel, CommandInput, CommandItem, CommandItemIcon, CommandList } from "@ui-sdk/react/command";
import { mergeProps } from "@ui-sdk/react/primitive";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { floating, row } from "./overlay-base";

export type CommandItemData = {
  label: React.ReactNode;
  /** Identifies the command, in `onAction`. Needed when two labels are the same, or a label isn't a string. */
  value?: string;
  icon?: React.ReactNode;
  /** Secondary text after the label. A string is searched too. */
  description?: React.ReactNode;
  /** The keys that do the same thing. Shown only, not bound. */
  shortcut?: string;
  /** More words the search matches. */
  keywords?: string[];
  disabled?: boolean;
  /** Runs when the command is chosen. A returned Promise keeps it pending until it settles. */
  onSelect?: ComponentProps<typeof CommandItem>["onSelect"];
};

export type CommandGroupData = { label: React.ReactNode; value?: string; items: CommandItemData[] };

export function CommandPaletteRoot(props: ComponentProps<typeof Command>) {
  return <Command {...mergeProps({ className: cn(floating, "w-105 max-w-full p-1") }, props)} />;
}

export function CommandPaletteInput(props: ComponentProps<typeof CommandInput>) {
  return <CommandInput {...mergeProps({ "aria-label": "Search", placeholder: "Search...", className: "h-10 w-full bg-transparent px-2 outline-none placeholder:text-muted-foreground" }, props)} />;
}

export const CommandPaletteList = CommandList;

export function CommandPaletteEmpty({ children = "Nothing matches.", ...props }: ComponentProps<typeof CommandEmpty>) {
  return <CommandEmpty {...mergeProps({ className: "px-2 text-muted-foreground not-empty:py-3" }, props)}>{children}</CommandEmpty>;
}

export function CommandPaletteGroup({ label, children, ...props }: Omit<ComponentProps<typeof CommandGroup>, "label" | "children"> & { label: React.ReactNode; children?: React.ReactNode }) {
  return (
    <CommandGroup {...props}>
      <CommandGroupLabel className="block px-2 py-1 text-xs text-muted-foreground">{label}</CommandGroupLabel>
      {children}
    </CommandGroup>
  );
}

export function CommandPaletteItem({ label, value, icon, description, shortcut, keywords, disabled, onSelect, ...props }: CommandItemData & Omit<ComponentProps<typeof CommandItem>, keyof CommandItemData | "children">) {
  const text = typeof label === "string" ? label : undefined;
  return (
    <CommandItem
      {...mergeProps({ className: cn(row, "data-pending:opacity-40") }, props)}
      value={value ?? text}
      label={text}
      keywords={typeof description === "string" ? [...(keywords ?? []), description] : keywords}
      disabled={disabled}
      onSelect={onSelect}
    >
      <span className="flex min-w-0 items-center gap-2">
        {icon && <CommandItemIcon className="grid size-4 shrink-0 place-items-center">{icon}</CommandItemIcon>}
        <span className="truncate">{label}</span>
        {description && <span className="truncate text-xs text-muted-foreground">{description}</span>}
      </span>
      {shortcut && <span className="shrink-0 text-xs text-muted-foreground">{shortcut}</span>}
    </CommandItem>
  );
}

const keyOf = (entry: { label: React.ReactNode; value?: string }, index: number) => entry.value ?? (typeof entry.label === "string" ? entry.label : index);

export function CommandPaletteGroups({ groups }: { groups: CommandGroupData[] }) {
  return groups.map((group, index) => (
    <CommandPaletteGroup key={keyOf(group, index)} label={group.label}>
      {group.items.map((item, at) => (
        <CommandPaletteItem key={keyOf(item, at)} {...item} />
      ))}
    </CommandPaletteGroup>
  ));
}

type PaletteProps = Omit<ComponentProps<typeof Command>, "children" | "items"> & { placeholder?: string };

export function CommandPalette({ groups, placeholder, ...props }: PaletteProps & { groups: CommandGroupData[] }) {
  return (
    <CommandPaletteRoot {...props}>
      <CommandPaletteInput placeholder={placeholder} />
      <CommandPaletteEmpty />
      <CommandPaletteList>
        <CommandPaletteGroups groups={groups} />
      </CommandPaletteList>
    </CommandPaletteRoot>
  );
}

/**
 * A command menu whose results come from a search. `load` runs once typing pauses, and a newer search cancels
 * the last one. The last results stay, faded, while the next ones load.
 */
export function AsyncCommandPalette({ load, placeholder, onQueryChange, ...props }: Omit<PaletteProps, "filter" | "status"> & {
  load: (query: string, options: { signal: AbortSignal }) => Promise<CommandGroupData[]>;
}) {
  const results = useAsyncOptions(load, { immediate: true });
  const busy = results.status === "loading";
  return (
    <CommandPaletteRoot
      {...props}
      filter={false}
      status={results.status}
      onQueryChange={(query, details) => {
        results.setQuery(query);
        onQueryChange?.(query, details);
      }}
    >
      <CommandPaletteInput placeholder={placeholder} />
      <p role="status" className="px-2 text-muted-foreground not-empty:py-3">
        {results.status === "error" ? "Couldn’t load the results" : busy && !results.items.length ? "Searching…" : !busy && !results.items.length ? "Nothing matches." : ""}
      </p>
      <CommandPaletteList className={cn(busy && "opacity-40")}>
        <CommandPaletteGroups groups={results.items} />
      </CommandPaletteList>
    </CommandPaletteRoot>
  );
}
