"use client";

import {
  Calendar as CalendarBase,
  CalendarDay,
  CalendarGrid,
  CalendarHeading,
  CalendarNext,
  CalendarPrevious,
  CalendarWeekday,
  CalendarWeekdays,
  CalendarWeeks,
} from "@ui-sdk/react/calendar";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { buttonClass } from "./button";

export function Calendar({ range }: { range?: boolean }) {
  return (
    <CalendarBase
      {...(range ? { mode: "range" as const, defaultValue: ["2026-12-01", "2026-12-28"] as [string, string] } : { defaultValue: "2026-12-28" })}
      today="2026-12-28"
      className="numeric grid w-64 pointer-coarse:w-76 grid-cols-[28px_1fr_28px] items-center gap-y-2 rounded-xl bg-popover p-3 shadow-float"
    >
      <CalendarPrevious className={buttonClass("ghost", "icon-sm")}>
        <ChevronLeft className="size-4" />
      </CalendarPrevious>
      <CalendarHeading className="text-center font-medium" />
      <CalendarNext className={buttonClass("ghost", "icon-sm")}>
        <ChevronRight className="size-4" />
      </CalendarNext>
      <CalendarGrid className="col-span-3 w-full border-collapse text-center text-xs">
        <CalendarWeekdays>{(index) => <CalendarWeekday index={index} className="h-7 font-normal text-muted-foreground" />}</CalendarWeekdays>
        <CalendarWeeks>
          {(cell) => (
            <CalendarDay
              value={cell.date}
              className="size-8 pointer-coarse:size-10 rounded-lg hover:bg-hover data-outside:invisible data-range-middle:rounded-none data-range-middle:bg-border data-range-middle:text-foreground data-selected:not-data-range-middle:bg-foreground data-selected:not-data-range-middle:text-background"
            />
          )}
        </CalendarWeeks>
      </CalendarGrid>
    </CalendarBase>
  );
}
