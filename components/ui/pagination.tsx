"use client";

import { Pagination, PaginationEllipsis, PaginationItem, PaginationLink, PaginationList, PaginationNext, PaginationPrevious } from "@ui-sdk/react/pagination";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ComponentProps } from "react";
import { useControllable } from "@/lib/use-controllable";

const step = "touch-target relative numeric grid size-8 place-items-center rounded-lg text-muted-foreground not-data-current:not-aria-disabled:hover:bg-hover data-current:bg-card data-current:text-foreground aria-disabled:opacity-40";

export type PagerProps = Omit<ComponentProps<"nav">, "children"> & {
  /** How many pages there are. */
  pages: number;
  /** Counts from 1. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
};

/** Moves between pages of results. */
export function Pager({ pages, page, defaultPage = 1, onPageChange, ...props }: PagerProps) {
  const [current, setCurrent] = useControllable(page, defaultPage, onPageChange);
  return (
    <Pagination aria-label="Pages" {...props} pageCount={pages} page={current} onPageChange={(next: number) => setCurrent(next)}>
      <PaginationList className="flex gap-1">
        {({ items }) => (
          <>
            <PaginationItem>
              <PaginationPrevious aria-label="Previous page" className={step}>
                <ChevronLeft className="size-4" />
              </PaginationPrevious>
            </PaginationItem>
            {items.map((item) => (
              <PaginationItem key={item}>
                {typeof item === "number" ? <PaginationLink page={item} className={step} /> : <PaginationEllipsis className={step} />}
              </PaginationItem>
            ))}
            <PaginationItem>
              <PaginationNext aria-label="Next page" className={step}>
                <ChevronRight className="size-4" />
              </PaginationNext>
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}
