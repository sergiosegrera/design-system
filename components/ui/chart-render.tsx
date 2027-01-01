// Charts without a framework: the house theme, the Vega-Lite spec and the Vega view. No React, so a
// plain page can draw the same charts. It is .tsx only so the registry picks it up.
import type { ChartAssemblyInput, ThemeSpec } from "flint-chart";

/** The series colors, in the order they are handed out. Grey comes last, for an eighth series. */
const accents = ["accent-blue", "accent-purple", "accent-green", "accent-orange", "accent-cyan", "accent-red", "accent-yellow", "muted-foreground"];

/** A lone series is purple unless told otherwise. */
export type ChartColor = "accent-blue" | "accent-purple" | "accent-green" | "accent-orange" | "accent-cyan" | "accent-red" | "accent-yellow" | "brand" | "foreground";

/** The design tokens as a Flint theme: no gridlines, axis lines or ticks, and accents for the data. */
export function chartTheme(color: (token: string) => string, font: string, single: ChartColor = "accent-purple"): ThemeSpec {
  const label = { family: font, size: 12, color: color("muted-foreground") };
  const axis = { line: "omit", ticks: "omit" } as const;
  return {
    id: "a5o",
    ink: {
      surface: { source: "house", canvas: color("muted"), plot: color("muted") },
      text: { primary: color("foreground"), secondary: color("muted-foreground"), muted: color("muted-foreground") },
      series: { single: color(single), categorical: accents.map(color), status: { positive: color("accent-green"), negative: color("accent-red"), neutral: color("muted-foreground") } },
      accent: color(single),
    },
    type: { minSize: 10, axisLabel: label, axisTitle: label, keyLabel: label, valueLabel: label },
    structure: {
      axis: { categorical: axis, measure: axis },
      grid: { measure: "omit", category: "omit", zero: "omit" },
      frame: "omit",
      baseline: "omit",
    },
    marks: { cornerRadius: 4, strokeWeight: 1.5, interpolation: "linear", point: { presence: "omit" } },
  };
}

const hex = (parts: number[]) => `#${parts.map((part) => Math.round(part).toString(16).padStart(2, "0")).join("")}`;

/**
 * Any CSS color as hex, which is all Vega and Flint need to understand. `rgb()` is read as it is.
 * Everything else, such as `oklch()` or `color-mix()`, is painted on one canvas pixel and read back.
 * `light-dark()` and variables must be resolved first, as `getComputedStyle` does.
 */
export function toHex(color: string, canvas?: CanvasRenderingContext2D | null): string {
  const rgb = /^rgba?\(([^)]*)\)$/.exec(color.trim());
  if (rgb) {
    const [r = 0, g = 0, b = 0, a = 1] = rgb[1]!.split(/[\s,/]+/).filter(Boolean).map((part) => (part.endsWith("%") ? parseFloat(part) / 100 : Number(part)));
    return hex(a < 1 ? [r, g, b, a * 255] : [r, g, b]);
  }
  const context = canvas ?? Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  if (!context) return color;
  context.clearRect(0, 0, 1, 1);
  context.fillStyle = color;
  context.fillRect(0, 0, 1, 1);
  const [r = 0, g = 0, b = 0, a = 255] = context.getImageData(0, 0, 1, 1).data;
  return hex(a < 255 ? [r, g, b, a] : [r, g, b]);
}

export type ResolvedTheme = { spec: ThemeSpec; background: string };

/** Vega can't read CSS variables, so the tokens are resolved to colors as they apply inside `root`. */
export function readTheme(single: ChartColor = "accent-purple", root: HTMLElement = document.body): ResolvedTheme {
  const probe = root.appendChild(document.createElement("span"));
  const canvas = Object.assign(document.createElement("canvas"), { width: 1, height: 1 }).getContext("2d", { willReadFrequently: true });
  const color = (token: string) => {
    probe.style.color = `var(--${token})`;
    return toHex(getComputedStyle(probe).color, canvas);
  };
  const theme = { spec: chartTheme(color, getComputedStyle(root).fontFamily, single), background: color("muted") };
  probe.remove();
  return theme;
}

/**
 * Calls back when the theme may have changed: `data-theme`, the `.dark` class or inline variables on
 * `<html>`, and the system setting. Returns the function that stops watching.
 */
export function watchTheme(onChange: () => void) {
  const attributes = new MutationObserver(onChange);
  attributes.observe(document.documentElement, { attributeFilter: ["data-theme", "class", "style"] });
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  system.addEventListener("change", onChange);
  return () => {
    attributes.disconnect();
    system.removeEventListener("change", onChange);
  };
}

/** What an app may change about a chart's axes. */
export type ChartTuning = {
  /** A title beside the axis. `null` takes one away. */
  xTitle?: string | null;
  yTitle?: string | null;
  /**
   * For crowded category labels along the bottom: turn them (`angle` in degrees), choose what happens
   * when they collide (`overlap`) and cut them off at a width in pixels (`limit`).
   */
  labels?: { angle?: number; overlap?: boolean | "parity" | "greedy"; limit?: number };
  /** More Vega-Lite config, laid over the house one. Nested objects are merged. */
  config?: Record<string, unknown>;
};

const isObject = (value: unknown): value is Record<string, unknown> => typeof value === "object" && value !== null && !Array.isArray(value);

function merge(base: Record<string, unknown>, over: Record<string, unknown>): Record<string, unknown> {
  const out = { ...base };
  for (const [key, value] of Object.entries(over)) {
    const before = out[key];
    out[key] = isObject(before) && isObject(value) ? merge(before, value) : value;
  }
  return out;
}

/** Names the x and y axes, in the chart and in each of its layers. */
function setTitles(chart: Record<string, any>, titles: { x?: string | null; y?: string | null }) {
  for (const channel of ["x", "y"] as const) {
    const title = titles[channel];
    const encoding = chart.encoding?.[channel];
    if (title !== undefined && encoding) chart.encoding = { ...chart.encoding, [channel]: { ...encoding, title, ...(encoding.axis && { axis: { ...encoding.axis, title } }) } };
  }
  chart.layer = chart.layer?.map((layer: Record<string, any>) => {
    const copy = { ...layer };
    setTitles(copy, titles);
    return copy;
  });
  if (!chart.layer) delete chart.layer;
}

// Set after compiling, because Flint puts gridlines back whatever the theme says.
const flatAxis = { grid: false, domain: false, ticks: false };

export type ChartBuildOptions = ChartTuning & { width: number; height: number; theme: ResolvedTheme };

/** The finished Vega-Lite spec for a Flint chart, in the house theme, at an exact size. */
export async function buildChartSpec(input: ChartAssemblyInput, { width, height, theme, xTitle, yTitle, labels, config }: ChartBuildOptions) {
  const flint = await import("flint-chart/vegalite");
  const chart = flint.assembleVegaLite({
    ...input,
    chart_spec: { ...input.chart_spec, baseSize: { width, height } },
    theme_spec: theme.spec,
    options: { addTooltips: true, ...input.options },
  });
  // Flint scales text up with the chart. Every size reads at the same 12px.
  const text = { labelFontSize: 12, titleFontSize: 12 };
  const house = {
    ...chart.config,
    view: { ...chart.config?.view, stroke: null },
    axisX: { ...chart.config?.axisX, ...flatAxis, ...text, labelAngle: labels?.angle ?? 0, labelOverlap: labels?.overlap ?? true, labelLimit: labels?.limit ?? 120 },
    axisY: { ...chart.config?.axisY, ...flatAxis, ...text },
    legend: { ...chart.config?.legend, ...text },
  };
  const flat = {
    ...chart,
    width,
    height,
    // A title along the bottom needs room for the tails of its letters.
    padding: xTitle ? { left: 0, top: 0, right: 0, bottom: 4 } : 0,
    // The labels and legend count towards the size, so nothing hangs outside it.
    autosize: { type: "fit", contains: "padding" },
    background: "transparent",
    config: config ? merge(house, config) : house,
  };
  // Flint puts its own label settings on the encoding, where they would win over the config.
  if (labels && flat.encoding?.x?.axis) {
    const { labelAngle, labelOverlap, labelLimit, ...axis } = flat.encoding.x.axis;
    flat.encoding = {
      ...flat.encoding,
      x: { ...flat.encoding.x, axis: { ...axis, ...(labels.angle === undefined && { labelAngle }), ...(labels.overlap === undefined && { labelOverlap }), ...(labels.limit === undefined && { labelLimit }) } },
    };
  }
  // One row above the plot. A donut keeps its radius, so its key goes beside it.
  const color = flat.encoding?.color;
  if (color && color.legend !== null) {
    const side = flat.encoding.theta ? { orient: "right", direction: "vertical" } : { orient: "top", direction: "horizontal", columns: Math.max(2, Math.floor(width / 72)) };
    color.legend = { ...side, title: null, offset: 12, padding: 0, symbolType: color.legend?.symbolType, format: color.legend?.format, labelFontSize: 12 };
  }
  // Flint widens a donut with many slices past a short chart, which would cut it off.
  const arc = flat.mark;
  if (typeof arc === "object" && arc.outerRadius > height / 2) {
    flat.mark = { ...arc, outerRadius: height / 2, innerRadius: ((arc.innerRadius ?? 0) * height) / 2 / arc.outerRadius };
  }
  // A waterfall picks its colors by position in the series, so they are set by meaning here.
  const status = theme.spec.ink?.series?.status;
  // Its connector lines are left out: each bar already starts where the one before ends.
  if (flat.layer && input.chart_spec.chartType === "Waterfall Chart") flat.layer = flat.layer.filter((layer: { mark?: { type?: string } }) => layer.mark?.type !== "rule");
  for (const layer of flat.layer ?? []) {
    if (layer.encoding?.color?.field === "__wf_color") {
      layer.encoding.color = { ...layer.encoding.color, scale: { domain: ["total", "increase", "decrease"], range: [status?.neutral, status?.positive, status?.negative] }, legend: null };
      // Rounded like the other bars.
      layer.mark = { type: "bar", cornerRadius: 4 };
    }
  }
  // Flint 1.2 puts first place at the bottom of a bump chart.
  const rank = flat.encoding?.y;
  if (input.chart_spec.chartType === "Bump Chart" && rank?.scale) rank.scale = { ...rank.scale, reverse: false };
  // Points are ringed in the fill behind them, not in white.
  const mark = flat.mark;
  if (typeof mark === "object" && typeof mark.point === "object") flat.mark = { ...mark, point: { ...mark.point, size: 48, stroke: theme.background, strokeWidth: 1.5 } };
  setTitles(flat, { x: xTitle, y: yTitle });
  return flat;
}

export type ChartViewOptions = { container?: Element; renderer?: "svg" | "canvas" | "none" };

/**
 * Runs a Vega-Lite spec. Expressions are interpreted, not compiled to functions, so it works under a
 * Content Security Policy without `unsafe-eval`.
 */
export async function createChartView(spec: Awaited<ReturnType<typeof buildChartSpec>>, { container, renderer = "svg" }: ChartViewOptions = {}) {
  // Vega is large, so it only loads where a chart is drawn.
  const [lite, vega, tooltip, { expressionInterpreter }] = await Promise.all([import("vega-lite"), import("vega"), import("vega-tooltip"), import("vega-interpreter")]);
  return new vega.View(vega.parse(lite.compile(spec as Parameters<typeof lite.compile>[0]).spec, undefined, { ast: true }), {
    expr: expressionInterpreter,
    renderer,
    container,
    // Styled by the theme's CSS, not by the library.
    ...(container && { tooltip: new tooltip.Handler({ disableDefaultStyle: true }).call }),
    hover: true,
  });
}

export type DrawChartOptions = ChartTuning & {
  /** The plot's height. The width is the container's unless given. */
  height?: number;
  width?: number;
  color?: ChartColor;
  /** Read from the page unless given. */
  theme?: ResolvedTheme;
  /** Abort it to stop a draw in progress or to remove the finished view. */
  signal?: AbortSignal;
};

/**
 * Draws a Flint chart into `container`. To follow the theme in a plain page, draw again from
 * `watchTheme`, aborting the draw before.
 */
export async function drawChart(container: HTMLElement, input: ChartAssemblyInput, { height = 144, width = container.clientWidth, color, theme = readTheme(color), signal, ...tuning }: DrawChartOptions = {}) {
  const spec = await buildChartSpec(input, { ...tuning, width, height, theme });
  if (signal?.aborted) return;
  const view = await createChartView(spec, { container });
  if (signal?.aborted) return void view.finalize();
  signal?.addEventListener("abort", () => view.finalize(), { once: true });
  await view.runAsync();
  return view;
}
