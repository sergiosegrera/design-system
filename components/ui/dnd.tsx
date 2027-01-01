"use client";

import { ScrollArea } from "./scroll-area";
import { move } from "@dnd-kit/helpers";
import { DragDropProvider, useDroppable } from "@dnd-kit/react";
import { useSortable } from "@dnd-kit/react/sortable";
import { GripVertical } from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";

type Item = { id: string };

const surfaces = { muted: "bg-muted", sheet: "bg-sheet", card: "bg-card", none: "" };
const paddings = { none: "", sm: "px-2 py-1", md: "px-3 py-2", lg: "p-4" };

/** How a row looks. */
export type SortableLook = {
  /** Which end of the row the grip sits at. */
  grip?: "start" | "end";
  /** The row's fill. */
  surface?: keyof typeof surfaces;
  padding?: keyof typeof paddings;
  className?: string;
};

/**
 * One thing that can be dragged to a new place. Put it inside a `DragDropProvider`.
 * With `handle` only the grip drags, so the rest of the row stays free for text and controls. Without it the whole card does.
 * From the keyboard: Space picks up, arrows move, Space drops, Escape puts it back.
 */
export function SortableItem({ id, index, group, handle, label, grip = "start", surface = "muted", padding = "md", className, children, ref: outer, ...props }: SortableLook & Omit<ComponentProps<"li">, "id"> & { id: string; index: number; group?: string; handle?: boolean; label: string }) {
  const { ref, handleRef, isDragSource } = useSortable({ id, index, group, type: "item", accept: "item" });
  const both = (node: HTMLLIElement | null) => {
    ref(node);
    if (typeof outer === "function") outer(node);
    else if (outer) outer.current = node;
  };
  const gripButton = handle && (
    // A finger on the grip drags. Without this it would scroll the page.
    <button ref={handleRef} type="button" aria-label={`Move ${label}`} className={cn("touch-target relative grid size-5 shrink-0 cursor-grab touch-none place-items-center rounded-sm text-muted-foreground", grip === "start" ? "-ml-1" : "-mr-1 ml-auto")}>
      <GripVertical aria-hidden className="size-4" />
    </button>
  );
  // While it is carried, dnd kit leaves a copy of it where it would land. It shows as an empty tinted slot.
  return (
    <li {...props} ref={both} className={cn("flex items-center gap-2 rounded-lg", surfaces[surface], paddings[padding], !handle && "cursor-grab", isDragSource && "cursor-grabbing shadow-float", "data-dnd-placeholder:visible! data-dnd-placeholder:bg-tint-blue! data-dnd-placeholder:shadow-none! data-dnd-placeholder:*:invisible", className)}>
      {grip === "start" && gripButton}
      {children}
      {grip === "end" && gripButton}
    </li>
  );
}

/** A list that takes dragged items, even while it has none. `id` is the `group` of the items in it. */
export function DropList({ id, className, ...props }: ComponentProps<"ul"> & { id: string }) {
  const { ref, isDropTarget } = useDroppable({ id, type: "list", accept: "item", collisionPriority: -1 });
  return <ul ref={ref} className={cn("flex min-h-12 flex-col gap-1 rounded-lg", isDropTarget && "bg-hover", className)} {...props} />;
}

/**
 * The order on screen. While something is carried it follows the drag. On drop it is handed to the
 * app, and a drag that is called off leaves things as they were.
 */
function useOrder<T>(value: T | undefined, initial: T, onValueChange?: (next: T) => void, onChange?: (next: T) => void) {
  const [saved, save] = useControllable(value, initial, onValueChange);
  const [draft, setDraft] = useState<{ order: T }>();
  const latest = useRef(saved);
  return {
    value: draft ? draft.order : saved,
    handlers: {
      onDragStart: () => {
        latest.current = saved;
      },
      // The move helper takes both a single list and lists by name.
      onDragOver: (event: Parameters<typeof move>[1]) => {
        latest.current = move(latest.current as Parameters<typeof move>[0], event) as T;
        setDraft({ order: latest.current });
      },
      onDragEnd: (event: { canceled: boolean }) => {
        setDraft(undefined);
        if (event.canceled) return;
        save(latest.current);
        onChange?.(latest.current);
      },
    },
  };
}

/**
 * One list to put in order. `items` is where it starts. Pass `value` to own the order instead.
 * `onValueChange` and `onChange` get the new order once it is dropped.
 */
export function SortableList<T extends Item>({ items, value, defaultValue, onValueChange, label, itemLabel, onChange, itemProps, children, fill, className, ...props }: Omit<ComponentProps<"ul">, "children" | "onChange"> & {
  items?: T[];
  value?: T[];
  defaultValue?: T[];
  onValueChange?: (items: T[]) => void;
  label: string;
  itemLabel: (item: T) => string;
  onChange?: (items: T[]) => void;
  /** How every row looks. */
  itemProps?: SortableLook;
  children: (item: T) => React.ReactNode;
  fill?: boolean;
}) {
  const order = useOrder<T[]>(value, defaultValue ?? items ?? [], onValueChange, onChange);
  return (
    <DragDropProvider {...order.handlers}>
      <ul aria-label={label} className={cn("flex w-full max-w-100 flex-col gap-1", fill && "max-w-none", className)} {...props}>
        {order.value.map((item, index) => (
          <SortableItem key={item.id} {...itemProps} id={item.id} index={index} label={itemLabel(item)} handle>
            {children(item)}
          </SortableItem>
        ))}
      </ul>
    </DragDropProvider>
  );
}

/**
 * Columns of cards, moved within a column or between them. The keys of `columns` are their titles.
 * `columns` is where it starts. Pass `value` to own the order instead.
 */
export function Board<T extends Item>({ columns, value, defaultValue, onValueChange, itemLabel, onChange, itemProps, children, className, ...props }: Omit<ComponentProps<"div">, "children" | "onChange"> & {
  columns?: Record<string, T[]>;
  value?: Record<string, T[]>;
  defaultValue?: Record<string, T[]>;
  onValueChange?: (columns: Record<string, T[]>) => void;
  itemLabel: (item: T) => string;
  onChange?: (columns: Record<string, T[]>) => void;
  /** How every card looks. */
  itemProps?: SortableLook;
  children: (item: T) => React.ReactNode;
}) {
  const order = useOrder<Record<string, T[]>>(value, defaultValue ?? columns ?? {}, onValueChange, onChange);
  return (
    <DragDropProvider {...order.handlers}>
      <div {...props} className="w-full">
        <ScrollArea label="Board" contentClassName={cn("flex gap-3 p-1", className)}>
        {Object.entries(order.value).map(([name, items]) => (
          <section key={name} aria-label={name} className="flex min-w-48 flex-1 flex-col gap-2 rounded-xl bg-muted p-2">
            <h3 className="flex gap-2 px-2 pt-1 text-xs text-muted-foreground">
              {name}
              <span className="numeric">{items.length}</span>
            </h3>
            <DropList id={name} className="flex-1">
              {items.map((item, index) => (
                <SortableItem key={item.id} surface="sheet" {...itemProps} id={item.id} index={index} group={name} label={itemLabel(item)}>
                  {children(item)}
                </SortableItem>
              ))}
            </DropList>
          </section>
        ))}
      </ScrollArea>
      </div>
    </DragDropProvider>
  );
}
