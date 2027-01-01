"use client";

import { Accordion as AccordionBase, AccordionHeader, AccordionItem, AccordionPanel, AccordionTrigger } from "@ui-sdk/react/accordion";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type AccordionGroupProps = Omit<ComponentProps<"div">, "defaultValue" | "onChange" | "dir"> & {
  /** Lets any number of sections be open. */
  multiple?: boolean;
  /** The values of the open sections. */
  value?: string[];
  defaultValue?: string[];
  onValueChange?: (value: string[]) => void;
  /** The same as `defaultValue`. */
  defaultOpen?: string[];
  /** Keeps closed sections in the page, hidden, so server HTML has them for search engines. */
  keepMounted?: boolean;
  /** Takes the full width. */
  fill?: boolean;
};

/** Holds `AccordionSection`s and keeps which are open. One section in it makes a single disclosure. */
export function AccordionGroup({ value, defaultValue, defaultOpen, onValueChange, className, fill, ...props }: AccordionGroupProps) {
  return (
    <AccordionBase
      {...props}
      value={value}
      defaultValue={defaultValue ?? defaultOpen}
      onValueChange={(next: string[]) => onValueChange?.(next)}
      className={cn("flex w-full max-w-120 flex-col gap-1", fill && "max-w-none", className)}
    />
  );
}

export type AccordionSectionProps = Omit<ComponentProps<"div">, "title"> & {
  /** Names this section in the group's `value`. */
  value: string;
  title: React.ReactNode;
};

/** A heading that opens the content under it. Place it in an `AccordionGroup`. */
export function AccordionSection({ value, title, children, className, ...props }: AccordionSectionProps) {
  return (
    <AccordionItem {...props} value={value} className={cn("rounded-lg bg-muted", className)}>
      <AccordionHeader>
        <AccordionTrigger className="group flex min-h-8 w-full items-center justify-between gap-4 rounded-lg px-3 py-1.5 text-left font-medium pointer-coarse:min-h-11">
          {title}
          <ChevronDown aria-hidden className="size-4 shrink-0 text-muted-foreground transition-transform group-data-open:rotate-180 motion-reduce:transition-none" />
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionPanel className="h-(--accordion-panel-height) overflow-hidden transition-all duration-200 ease-out data-starting-style:h-0 data-ending-style:h-0 motion-reduce:transition-none">
        <div className="px-3 pb-3 text-xs leading-5 text-muted-foreground">{children}</div>
      </AccordionPanel>
    </AccordionItem>
  );
}

/** A title that is a string also names its section. Any other title needs a `value`. */
export type AccordionEntry = { children: React.ReactNode } & ({ title: string; value?: string } | { title: React.ReactNode; value: string });

/** Sections under headings, one open at a time, or any number with `multiple`. */
export function Accordion({ items, ...props }: Omit<AccordionGroupProps, "children"> & { items: AccordionEntry[] }) {
  return (
    <AccordionGroup {...props}>
      {items.map((item) => {
        const value = item.value ?? (item.title as string);
        return (
          <AccordionSection key={value} value={value} title={item.title}>
            {item.children}
          </AccordionSection>
        );
      })}
    </AccordionGroup>
  );
}
