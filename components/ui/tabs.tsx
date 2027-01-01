"use client";

import { Tabs, TabsIndicator, TabsList, TabsPanel, TabsTab } from "@ui-sdk/react/tabs";
import type { ComponentProps } from "react";
import { cn, controlSizes, type ControlSize } from "@/lib/cn";

export type Tab = {
  value: string;
  /** What the tab says. The value when left out. */
  label?: React.ReactNode;
  content: React.ReactNode;
};

export type TabBarProps = Omit<ComponentProps<"div">, "children" | "defaultValue" | "onChange" | "dir"> & {
  tabs: Tab[];
  /** Names the row of tabs for screen readers. */
  label: string;
  size?: ControlSize;
  value?: string;
  /** The first tab when left out. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
};

/** Panels that share one place, chosen from a row of tabs. */
export function TabBar({ tabs, label, size = "md", value, defaultValue, onValueChange, ...props }: TabBarProps) {
  return (
    <Tabs {...props} value={value} defaultValue={defaultValue ?? tabs[0]?.value} onValueChange={(next: string | null) => next !== null && onValueChange?.(next)}>
      <TabsList aria-label={label} className="group relative flex gap-1">
        <TabsIndicator className="absolute top-(--active-tab-top) left-(--active-tab-left) h-(--active-tab-height) w-(--active-tab-width) rounded-lg bg-card transition-all duration-200 ease-out not-data-visible:hidden data-[activation-direction=none]:transition-none motion-reduce:transition-none" />
        {tabs.map((tab) => (
          <TabsTab key={tab.value} value={tab.value} className={cn(controlSizes[size], "touch-target relative rounded-lg px-3 text-muted-foreground hover:text-foreground data-selected:bg-card data-selected:text-foreground group-has-data-visible:data-selected:bg-transparent")}>
            {tab.label ?? tab.value}
          </TabsTab>
        ))}
      </TabsList>
      {tabs.map((tab) => (
        <TabsPanel key={tab.value} value={tab.value} className="p-3 text-muted-foreground">
          {tab.content}
        </TabsPanel>
      ))}
    </Tabs>
  );
}
