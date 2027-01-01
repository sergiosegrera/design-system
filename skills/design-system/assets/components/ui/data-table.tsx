"use client";

import { columnFilteringFeature, createColumnHelper, createFilteredRowModel, createPaginatedRowModel, createSortedRowModel, filterFn_includesString, functionalUpdate, globalFilteringFeature, rowPaginationFeature, rowSelectionFeature, rowSortingFeature, sortFns, tableFeatures, useTable, type ColumnDef, type RowData, type SortingState } from "@tanstack/react-table";
import { Menu, MenuCheckboxItem, MenuContent, MenuItemIndicator, MenuSub, MenuSubContent, MenuSubTrigger, MenuTrigger } from "@ui-sdk/react/menu";
import { ArrowDown, ArrowUp, Check, ChevronLeft, ChevronRight, ListFilter, Search } from "lucide-react";
import { type ComponentProps, useMemo } from "react";
import { cn, popupMotion } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { buttonClass } from "./button";
import { FilterChip } from "./filter-chip";
import { Checkbox, Input } from "./form";

const features = tableFeatures({
  columnFilteringFeature,
  globalFilteringFeature,
  rowPaginationFeature,
  rowSelectionFeature,
  rowSortingFeature,
  filteredRowModel: createFilteredRowModel(),
  sortedRowModel: createSortedRowModel(),
  paginatedRowModel: createPaginatedRowModel(),
  filterFns: { includesString: filterFn_includesString },
  sortFns,
});

const popup = cn("w-44 rounded-xl bg-popover p-1 text-foreground shadow-float", popupMotion);
const item = "flex h-8 items-center gap-2 rounded-lg px-2 data-highlighted:bg-border pointer-coarse:h-11";

/**
 * A column to filter by, named by its id. Its choices are the values found in the rows, unless
 * `options` lists them, which rows that come a page at a time need.
 */
export type Filter = { id: string; label: string; icon?: (value: string) => React.ReactNode; options?: string[] };

export type { SortingState } from "@tanstack/react-table";

/** The values each column is filtered to, by column id. A column without a filter is left out. */
export type FilterValues = Record<string, string[]>;

// The value type differs from column to column, so a list of them can't name one.
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export type Column<Row extends RowData> = ColumnDef<typeof features, Row, any>;

/** TanStack's column helper, set up with the table's features. */
export const columnHelper = <Row extends RowData>() => createColumnHelper<typeof features, Row>();

/** Things in a row that a click is meant for, so it does not also open the row. */
const controls = "a, button, input, select, textarea, label, summary, [contenteditable], [tabindex], [role=button], [role=checkbox], [role=switch], [role=radio], [role=menuitem], [role=option], [data-no-row-click]";

/** Whether a click or key press was on the row itself. */
function onRow(event: React.SyntheticEvent<HTMLElement>) {
  const row = event.currentTarget;
  const target = event.target as Element;
  // Menus and dialogs opened from a cell are portals: React passes their events up, but they are not in the row.
  if (!row.contains(target)) return false;
  const control = target.closest(controls);
  return control === row || !control || !row.contains(control);
}

const pagerButton = cn(buttonClass("secondary", "icon-sm"), "touch-target relative disabled:opacity-40");

/**
 * Which rows are showing, and buttons for the pages either side. `page` counts from 1.
 * Leave `rowCount` out if the total is unknown, and say whether there is more with `hasNext`.
 */
export function DataTablePager({ page, pageSize, rowCount, hasNext, onPageChange, className, ...props }: ComponentProps<"nav"> & { page: number; pageSize: number; rowCount?: number; hasNext?: boolean; onPageChange: (page: number) => void }) {
  const last = rowCount === undefined ? undefined : Math.max(1, Math.ceil(rowCount / pageSize));
  const first = (page - 1) * pageSize + 1;
  return (
    <nav aria-label="Pages" className={cn("flex items-center justify-end gap-2", className)} {...props}>
      <span role="status" className="numeric mr-auto px-2 text-xs text-muted-foreground">
        {rowCount === undefined ? `Page ${page}` : `${Math.min(first, rowCount)} to ${Math.min(page * pageSize, rowCount)} of ${rowCount}`}
      </span>
      <button type="button" aria-label="Previous page" disabled={page <= 1} onClick={() => onPageChange(page - 1)} className={pagerButton}>
        <ChevronLeft aria-hidden className="size-3.5" />
      </button>
      <button type="button" aria-label="Next page" disabled={last === undefined ? !hasNext : page >= last} onClick={() => onPageChange(page + 1)} className={pagerButton}>
        <ChevronRight aria-hidden className="size-3.5" />
      </button>
    </nav>
  );
}

export type DataTableProps<Row extends RowData> = Omit<ComponentProps<"div">, "children"> & {
  data: Row[];
  columns: Column<Row>[];
  getRowId?: (row: Row) => string;
  rowName?: (row: Row) => string;
  search?: string;
  filters?: Filter[];
  /** Takes all the width it is given. */
  fill?: boolean;
  /**
   * For rows from a server: `data` is already sorted, filtered and cut to one page, so the table
   * only reports what was asked for. Give `getRowId` so a selection survives new rows.
   */
  manual?: boolean;
  sorting?: SortingState;
  defaultSorting?: SortingState;
  onSortingChange?: (sorting: SortingState) => void;
  /** What is typed in the search field. */
  query?: string;
  defaultQuery?: string;
  onQueryChange?: (query: string) => void;
  filterValues?: FilterValues;
  defaultFilterValues?: FilterValues;
  onFilterValuesChange?: (values: FilterValues) => void;
  /** The ids of the selected rows. */
  selected?: string[];
  defaultSelected?: string[];
  onSelectedChange?: (ids: string[]) => void;
  /** Rows to a page. Without it every row shows and there is no pager. */
  pageSize?: number;
  /** Counts from 1. It goes back to 1 when the sorting, search or filters are changed. */
  page?: number;
  defaultPage?: number;
  onPageChange?: (page: number) => void;
  /** With `manual`, how many rows there are across all pages. */
  rowCount?: number;
  /** Makes rows open: by click, or by Enter when a row has focus. Controls in a row keep their own clicks. */
  onRowClick?: (row: Row) => void;
  /** Gathers rows under a heading for each value this returns. With pages, each page is grouped by itself. */
  groupBy?: (row: Row) => string;
  groupHeading?: (group: string, rows: Row[]) => React.ReactNode;
  /** On a phone each row becomes a block, with every value beside its column's name. */
  reflow?: boolean;
  /** Shown when there are no rows. */
  empty?: React.ReactNode;
};

/**
 * Rows have no fill. Only the header does. Columns with a value sort from their header.
 * Keep `data` and `columns` stable (module scope, state or a memo).
 * Give `rowName` to make rows selectable: it names each checkbox for screen readers.
 * `search` names a search field over every column. `filters` adds a filter menu, and a chip for each filter in use.
 * Sorting, search, filters, selection and page can each be controlled.
 */
export function DataTable<Row extends RowData>({
  data,
  columns,
  getRowId,
  rowName,
  search,
  filters,
  fill,
  manual,
  sorting: sortingProp,
  defaultSorting = [],
  onSortingChange,
  query: queryProp,
  defaultQuery = "",
  onQueryChange,
  filterValues: filterValuesProp,
  defaultFilterValues = {},
  onFilterValuesChange,
  selected: selectedProp,
  defaultSelected = [],
  onSelectedChange,
  pageSize,
  page: pageProp,
  defaultPage = 1,
  onPageChange,
  rowCount,
  onRowClick,
  groupBy,
  groupHeading,
  reflow,
  empty = "Nothing matches",
  className,
  ...props
}: DataTableProps<Row>) {
  const [sorting, setSorting] = useControllable(sortingProp, defaultSorting, onSortingChange);
  const [query, setQuery] = useControllable(queryProp, defaultQuery, onQueryChange);
  const [filterValues, setFilterValues] = useControllable(filterValuesProp, defaultFilterValues, onFilterValuesChange);
  const [selected, setSelected] = useControllable(selectedProp, defaultSelected, onSelectedChange);
  const [wanted, setPage] = useControllable(pageProp, defaultPage, onPageChange);

  // The table takes any new object as a change, so state written inline must keep its identity by content.
  const sortingKey = JSON.stringify(sorting);
  const filterKey = JSON.stringify(filterValues);
  const selectedKey = JSON.stringify(selected);
  const sortingState = useMemo<SortingState>(() => JSON.parse(sortingKey), [sortingKey]);
  const columnFilters = useMemo(() => Object.entries(JSON.parse(filterKey) as FilterValues).flatMap(([id, value]) => (value.length ? [{ id, value }] : [])), [filterKey]);
  const rowSelection = useMemo(() => Object.fromEntries((JSON.parse(selectedKey) as string[]).map((id) => [id, true as const])), [selectedKey]);

  // A new order or a new search starts again from the first page.
  const restart = () => {
    if (wanted !== 1) setPage(1);
  };

  // A filtered column holds the list of values to keep.
  const table = useTable({
    features,
    data,
    columns,
    getRowId,
    globalFilterFn: "includesString",
    defaultColumn: { filterFn: (row, id, keep: string[]) => keep.includes(String(row.getValue(id))) },
    manualSorting: manual,
    manualFiltering: manual,
    manualPagination: manual || !pageSize,
    rowCount,
    // The page is reset where sorting and filtering change, so new rows from a server don't lose it.
    autoResetPageIndex: false,
    state: { sorting: sortingState, globalFilter: query, columnFilters, rowSelection, pagination: { pageIndex: Math.max(0, wanted - 1), pageSize: pageSize ?? Number.MAX_SAFE_INTEGER } },
    onSortingChange: (update) => {
      restart();
      setSorting(functionalUpdate(update, sortingState));
    },
    onGlobalFilterChange: (update) => {
      restart();
      setQuery(String(functionalUpdate(update, query) ?? ""));
    },
    onColumnFiltersChange: (update) => {
      restart();
      setFilterValues(Object.fromEntries(functionalUpdate(update, columnFilters).map(({ id, value }) => [id, value as string[]])));
    },
    onRowSelectionChange: (update) => {
      const next = functionalUpdate(update, rowSelection);
      setSelected(Object.keys(next).filter((id) => next[id]));
    },
  });
  const chosen = (id: string) => filterValues[id] ?? [];
  const choose = (id: string, values: string[]) => table.getColumn(id)?.setFilterValue(values.length ? values : undefined);
  const active = filters?.filter(({ id }) => chosen(id).length) ?? [];

  // Rows can go away under a later page, so the page shown is held within what is there.
  const total = pageSize ? (manual ? rowCount : table.getPrePaginatedRowModel().rows.length) : undefined;
  const page = pageSize && total !== undefined ? Math.min(Math.max(1, wanted), Math.max(1, Math.ceil(total / pageSize))) : Math.max(1, wanted);
  const model = table.getRowModel().rows;
  const rows = pageSize && !manual && page !== wanted ? table.getPrePaginatedRowModel().rows.slice((page - 1) * pageSize, page * pageSize) : model;

  const groups = new Map<string, typeof rows>();
  if (groupBy) {
    for (const row of rows) {
      const name = groupBy(row.original);
      const group = groups.get(name);
      if (group) group.push(row);
      else groups.set(name, [row]);
    }
  }

  const leaves = table.getHeaderGroups().at(-1)?.headers ?? [];
  const width = (rows[0]?.getAllCells().length ?? leaves.length) + (rowName ? 1 : 0);

  const line = (row: (typeof rows)[number]) => (
    <tr
      key={row.id}
      tabIndex={onRowClick ? 0 : undefined}
      onClick={
        onRowClick &&
        ((event) => {
          // Dragging over text to copy it ends in a click, which should not open the row.
          if (onRow(event) && !window.getSelection()?.toString()) onRowClick(row.original);
        })
      }
      onKeyDown={
        onRowClick &&
        ((event) => {
          if (event.key !== "Enter" || event.target !== event.currentTarget) return;
          event.preventDefault();
          onRowClick(row.original);
        })
      }
      className={cn(
        "[&>td]:px-2 [&_label]:flex",
        reflow ? "max-sm:flex max-sm:flex-col max-sm:py-1 max-sm:[&>td]:min-h-8 sm:[&>td]:h-8 sm:pointer-coarse:[&>td]:h-11" : "[&>td]:h-8 pointer-coarse:[&>td]:h-11",
        onRowClick && "cursor-pointer rounded-lg hover:[&>td]:bg-hover [&>td:first-child]:rounded-l-lg [&>td:last-child]:rounded-r-lg",
      )}
    >
      {rowName && (
        <td data-no-row-click className={cn(reflow && "max-sm:flex max-sm:items-center")}>
          <Checkbox label={<span className="sr-only">Select {rowName(row.original)}</span>} checked={row.getIsSelected()} onCheckedChange={(on) => row.toggleSelected(on === true)} />
        </td>
      )}
      {row.getAllCells().map((cell) => {
        const header = reflow ? leaves.find((leaf) => leaf.column.id === cell.column.id) : undefined;
        return (
          <td key={cell.id} className={cn(reflow && "max-sm:flex max-sm:items-center max-sm:justify-between max-sm:gap-4")}>
            {header && (
              <span className="text-xs text-muted-foreground sm:hidden">
                <table.FlexRender header={header} />
              </span>
            )}
            <table.FlexRender cell={cell} />
          </td>
        );
      })}
    </tr>
  );

  const body = cn(reflow && "max-sm:flex max-sm:flex-col max-sm:gap-2");

  const grid = (
    <table className={cn("w-full text-left", reflow && "max-sm:block")}>
      <thead className={cn("text-xs text-muted-foreground", reflow && "max-sm:block")}>
        {table.getHeaderGroups().map((group, depth, all) => (
          // On a phone the header is a bar of the columns that sort.
          <tr
            key={group.id}
            className={cn(
              "[&>th]:h-8 [&>th]:bg-muted [&>th]:px-2 [&>th]:font-normal [&>th:first-child]:rounded-l-lg [&>th:last-child]:rounded-r-lg [&_label]:flex",
              reflow && "max-sm:flex max-sm:flex-wrap max-sm:items-center max-sm:rounded-lg max-sm:bg-muted",
              reflow && depth < all.length - 1 && "max-sm:hidden",
            )}
          >
            {rowName && (
              <th className={cn("w-8", reflow && "max-sm:flex max-sm:items-center")}>
                <Checkbox label={<span className="sr-only">Select all</span>} checked={table.getIsAllRowsSelected()} onCheckedChange={(on) => table.toggleAllRowsSelected(on === true)} />
              </th>
            )}
            {group.headers.map((header) => {
              const sorted = header.column.getIsSorted();
              const Arrow = sorted === "desc" ? ArrowDown : ArrowUp;
              const sortable = !header.isPlaceholder && header.column.getCanSort();
              return (
                <th key={header.id} colSpan={header.colSpan} aria-sort={sorted ? (sorted === "asc" ? "ascending" : "descending") : undefined} className={cn(reflow && (sortable ? "max-sm:flex max-sm:items-center" : "max-sm:hidden"))}>
                  {header.isPlaceholder ? null : sortable ? (
                    <button type="button" onClick={header.column.getToggleSortingHandler()} className="touch-target relative inline-flex items-center gap-1">
                      <table.FlexRender header={header} />
                      {/* Always there, so sorting never moves the columns. */}
                      <Arrow aria-hidden className={cn("size-3", !sorted && "invisible")} />
                    </button>
                  ) : (
                    <table.FlexRender header={header} />
                  )}
                </th>
              );
            })}
          </tr>
        ))}
      </thead>
      {groupBy ? (
        [...groups].map(([name, members]) => (
          <tbody key={name} className={body}>
            <tr className={cn(reflow && "max-sm:block")}>
              <th scope="rowgroup" colSpan={width} className={cn("h-8 px-2 pt-2 text-xs font-medium text-muted-foreground", reflow && "max-sm:block")}>
                {groupHeading ? groupHeading(name, members.map((row) => row.original)) : name}
              </th>
            </tr>
            {members.map(line)}
          </tbody>
        ))
      ) : (
        <tbody className={body}>{rows.map(line)}</tbody>
      )}
    </table>
  );

  return (
    <div className={cn("flex w-full max-w-160 flex-col gap-2", fill && "max-w-none", className)} {...props}>
      {(search || filters) && (
        <div className="flex flex-wrap items-center gap-2">
          {filters && (
            <Menu>
              <MenuTrigger className={buttonClass("secondary", "sm")}>
                <ListFilter aria-hidden className="size-3.5" />
                Filter
              </MenuTrigger>
              <MenuContent className={popup}>
                {filters.map((filter) => (
                  <MenuSub key={filter.id}>
                    <MenuSubTrigger className={cn(item, "justify-between")}>
                      {filter.label}
                      <ChevronRight aria-hidden className="size-3.5 text-muted-foreground" />
                    </MenuSubTrigger>
                    <MenuSubContent className={popup}>
                      {(filter.options ?? [...new Set(table.getCoreRowModel().rows.map((row) => String(row.getValue(filter.id))))].sort()).map((value) => (
                        <MenuCheckboxItem
                          key={value}
                          value={`${filter.id}:${value}`}
                          checked={chosen(filter.id).includes(value)}
                          onCheckedChange={(on) => choose(filter.id, on === true ? [...chosen(filter.id), value] : chosen(filter.id).filter((other) => other !== value))}
                          className={item}
                        >
                          {filter.icon?.(value)}
                          <span className="flex-1">{value}</span>
                          <MenuItemIndicator keepMounted className="data-unchecked:invisible">
                            <Check aria-hidden className="size-3.5" />
                          </MenuItemIndicator>
                        </MenuCheckboxItem>
                      ))}
                    </MenuSubContent>
                  </MenuSub>
                ))}
              </MenuContent>
            </Menu>
          )}
          {active.map(({ id, label }) => (
            <FilterChip key={id} label={label} values={chosen(id)} onRemove={() => choose(id, [])} />
          ))}
          {active.length > 0 && (
            <button type="button" onClick={() => table.resetColumnFilters(true)} className={buttonClass("ghost", "sm")}>
              Clear
            </button>
          )}
          {search && (
            <div className="relative ml-auto w-48 max-sm:w-full">
              <Search aria-hidden className="pointer-events-none absolute inset-y-0 left-2 my-auto size-3.5 text-muted-foreground" />
              <Input size="sm" aria-label={search} placeholder={search} value={query} onValueChange={(value) => table.setGlobalFilter(value)} className="w-full pl-7" />
            </div>
          )}
        </div>
      )}
      {grid}
      {!rows.length && <p role="status" className="py-6 text-center text-muted-foreground">{empty}</p>}
      {pageSize && (total === undefined || total > pageSize || page > 1) && <DataTablePager page={page} pageSize={pageSize} rowCount={total} hasNext={rows.length >= pageSize} onPageChange={setPage} />}
    </div>
  );
}
