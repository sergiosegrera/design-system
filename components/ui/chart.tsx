"use client";

import type { ChartAssemblyInput } from "flint-chart";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import { drawChart, readTheme, watchTheme, type ChartColor, type ChartTuning, type ResolvedTheme } from "./chart-render";

export type { ChartColor, ChartTuning } from "./chart-render";

const sizes = { sm: { card: "w-52", height: 72 }, md: { card: "w-80", height: 144 }, lg: { card: "w-162", height: 240 } };
export type ChartSize = keyof typeof sizes;

/** The page's theme as Vega needs it, read again when the theme changes. */
function useChartTheme(single: ChartColor) {
  const [theme, setTheme] = useState<ResolvedTheme>();
  useEffect(() => {
    // Classes on <html> change for other reasons too, so the same colors keep the same object and nothing redraws.
    const read = () => {
      const next = readTheme(single);
      setTheme((before) => (JSON.stringify(before) === JSON.stringify(next) ? before : next));
    };
    read();
    return watchTheme(read);
  }, [single]);
  return theme;
}

/**
 * Any Flint chart, in the house theme, drawn to fill its container's width exactly, so the plot
 * and its labels line up with the text around it. Put it on a `bg-muted` fill.
 */
export function Chart({ spec, label, height = 144, color = "accent-purple", xTitle, yTitle, labels, config, className, style, ...props }: ChartTuning & Omit<ComponentProps<"div">, "children" | "color" | "ref"> & { spec: ChartAssemblyInput; label: string; height?: number; color?: ChartColor }) {
  const theme = useChartTheme(color);
  const box = useRef<HTMLDivElement>(null);
  const [width, setWidth] = useState(0);
  // A spec written inline is a new object on every render, so its content is what redraws.
  const input = JSON.stringify(spec);
  const tuning = JSON.stringify({ xTitle, yTitle, labels, config });

  useEffect(() => {
    const observer = new ResizeObserver(([entry]) => setWidth(Math.floor(entry?.contentRect.width ?? 0)));
    observer.observe(box.current!);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!theme || !width) return;
    const drawing = new AbortController();
    // JSON drops `undefined` and keeps `null`, which is what takes a title away.
    drawChart(box.current!, JSON.parse(input), { ...JSON.parse(tuning), width, height, theme, signal: drawing.signal });
    return () => drawing.abort();
  }, [theme, width, height, input, tuning]);

  // The height is held while the chart loads, so nothing below it moves.
  // Inline size is contained, so a drawn chart never widens what holds it and can shrink again.
  return <div {...props} ref={box} role="img" aria-label={label} className={cn("w-full overflow-hidden [contain:inline-size]", className)} style={{ height, ...style }} />;
}

export function ChartCard({ title, total, size = "md", className, children, ...props }: Omit<ComponentProps<"figure">, "title"> & { title: React.ReactNode; total?: React.ReactNode; size?: ChartSize }) {
  return (
    <figure className={cn("max-w-full rounded-xl bg-muted p-3", sizes[size].card, className)} {...props}>
      <figcaption className="mb-3">
        <span className="block text-xs text-muted-foreground">{title}</span>
        {total && <span className="numeric text-xl font-semibold">{total}</span>}
      </figcaption>
      {children}
    </figure>
  );
}

type CardProps = ChartTuning & Omit<ComponentProps<"figure">, "title" | "color"> & { title: string; total: string; size?: ChartSize };

export function BarChart({ title, total, data, size = "md", color, xTitle, yTitle, labels, config, ...card }: CardProps & { data: { label: string; value: number }[]; color?: ChartColor }) {
  return (
    <ChartCard title={title} total={total} size={size} {...card}>
      <Chart
        {...{ xTitle, yTitle, labels, config }}
        height={sizes[size].height}
        color={color}
        label={`${title}: ${data.map((row) => `${row.label} ${row.value}`).join(", ")}`}
        spec={{
          data: { values: data },
          semantic_types: { label: "Category", value: "Quantity" },
          chart_spec: { chartType: "Bar Chart", encodings: { x: { field: "label", title: null }, y: { field: "value", title: null } } },
        }}
      />
    </ChartCard>
  );
}

/** `x` is a name for each step, such as a day, in the order to draw them. `color` is for a single series. */
export function LineChart({ title, total, data, size = "md", color, xTitle, yTitle, labels, config, ...card }: CardProps & { data: { x: string; y: number; series: string }[]; color?: ChartColor }) {
  const several = new Set(data.map((row) => row.series)).size > 1;
  return (
    <ChartCard title={title} total={total} size={size} {...card}>
      <Chart
        {...{ xTitle, yTitle, labels, config }}
        height={sizes[size].height}
        color={color}
        label={title}
        spec={{
          data: { values: data },
          semantic_types: { x: "Category", y: "Quantity", series: "Category" },
          chart_spec: { chartType: "Line Chart", encodings: { x: { field: "x", title: null }, y: { field: "y", title: null }, ...(several && { color: { field: "series" } }) } },
        }}
      />
    </ChartCard>
  );
}

/** How a total was reached: each step rises or falls from the one before. A first and a last step that add up are drawn as totals. */
export function WaterfallChart({ title, total, data, size = "md", xTitle, yTitle, labels, config, ...card }: CardProps & { data: { label: string; value: number }[] }) {
  return (
    <ChartCard title={title} total={total} size={size} {...card}>
      <Chart
        {...{ xTitle, yTitle, labels, config }}
        height={sizes[size].height}
        label={`${title}: ${data.map((row) => `${row.label} ${row.value}`).join(", ")}`}
        spec={{
          data: { values: data },
          semantic_types: { label: "Category", value: "Quantity" },
          chart_spec: { chartType: "Waterfall Chart", encodings: { x: { field: "label", title: null }, y: { field: "value", title: null } } },
        }}
      />
    </ChartCard>
  );
}

/** Who leads over time: one line for each series, through its rank at each step, with first place on top. */
export function BumpChart({ title, total, data, size = "md", xTitle, yTitle, labels, config, ...card }: Omit<CardProps, "total"> & { total?: string; data: { x: string; series: string; rank: number }[] }) {
  return (
    <ChartCard title={title} total={total} size={size} {...card}>
      <Chart
        {...{ xTitle, yTitle, labels, config }}
        height={sizes[size].height}
        label={`${title}: ${data.map((row) => `${row.x} ${row.series} ${row.rank}`).join(", ")}`}
        spec={{
          data: { values: data },
          semantic_types: { x: "Category", rank: "Rank", series: "Category" },
          chart_spec: { chartType: "Bump Chart", encodings: { x: { field: "x", title: null }, y: { field: "rank", title: null }, color: { field: "series" } } },
        }}
      />
    </ChartCard>
  );
}
