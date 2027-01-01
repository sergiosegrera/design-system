import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { buildChartSpec, chartTheme, createChartView, toHex } from "../components/ui/chart-render";
import { columnHelper, DataTable } from "../components/ui/data-table";
import { Board, SortableList } from "../components/ui/dnd";

type Task = { title: string; status: string; points: number };
const column = columnHelper<Task>();
const columns = [column.accessor("title", { header: "Task" }), column.accessor("status", { header: "Status" }), column.accessor("points", { header: "Points" })];
const tasks: Task[] = [
  { title: "Alpha", status: "Open", points: 3 },
  { title: "Bravo", status: "Done", points: 1 },
  { title: "Charlie", status: "Open", points: 2 },
];
const render = (props: Partial<React.ComponentProps<typeof DataTable<Task>>> = {}) => renderToString(<DataTable data={tasks} columns={columns} getRowId={(task) => task.title} {...props} />).replaceAll("<!-- -->", "");
const order = (html: string) => [...html.matchAll(/>(Alpha|Bravo|Charlie)</g)].map((match) => match[1]);

test("the table sorts, searches and filters by what it is told", () => {
  expect(order(render())).toEqual(["Alpha", "Bravo", "Charlie"]);
  expect(order(render({ sorting: [{ id: "points", desc: false }] }))).toEqual(["Bravo", "Charlie", "Alpha"]);
  expect(order(render({ query: "brav" }))).toEqual(["Bravo"]);
  expect(order(render({ filterValues: { status: ["Open"] } }))).toEqual(["Alpha", "Charlie"]);
});

test("in manual mode rows are left as they came", () => {
  const html = render({ manual: true, sorting: [{ id: "points", desc: false }], query: "brav", filterValues: { status: ["Done"] }, pageSize: 3, page: 2, rowCount: 9 });
  expect(order(html)).toEqual(["Alpha", "Bravo", "Charlie"]);
  expect(html).toContain("4 to 6 of 9");
});

test("pages are cut by the table, and a page past the end shows the last one", () => {
  expect(order(render({ pageSize: 2 }))).toEqual(["Alpha", "Bravo"]);
  expect(order(render({ pageSize: 2, page: 2 }))).toEqual(["Charlie"]);
  const past = render({ pageSize: 2, page: 9 });
  expect(order(past)).toEqual(["Charlie"]);
  expect(past).toContain("3 to 3 of 3");
  expect(render()).not.toContain('aria-label="Pages"');
});

test("group headings, openable rows, selection and reflow", () => {
  const html = render({ groupBy: (task) => task.status, onRowClick: () => {}, reflow: true, rowName: (task) => task.title, selected: ["Bravo"] });
  expect(order(html)).toEqual(["Alpha", "Charlie", "Bravo"]);
  expect(html.match(/scope="rowgroup"/g)).toHaveLength(2);
  expect(html.match(/<tr tabindex="0"/gi)).toHaveLength(3);
  expect(html).toContain("sm:hidden");
  expect(html.match(/aria-checked="true"/g)).toHaveLength(1);
  expect(render()).not.toMatch(/tabindex="0"|max-sm:flex-col/i);
});

test("lists and boards show a controlled order", () => {
  const items = [{ id: "one" }, { id: "two" }];
  const list = renderToString(
    <SortableList label="List" value={[...items].reverse()} itemLabel={(item) => item.id} itemProps={{ grip: "end", surface: "card" }}>
      {(item) => <b>{item.id}</b>}
    </SortableList>,
  );
  expect(list.indexOf(">two<")).toBeLessThan(list.indexOf(">one<"));
  expect(list.indexOf("<b>")).toBeLessThan(list.indexOf("<button"));
  expect(list).toContain("bg-card");
  expect(renderToString(<Board columns={{ Todo: items }} itemLabel={(item) => item.id}>{(item) => item.id}</Board>)).toContain("bg-sheet");
});

const theme = { spec: chartTheme((token) => (token === "muted" ? "#f4f4f4" : "#8844cc"), "Inter"), background: "#f4f4f4" };
const bars = {
  data: { values: [{ label: "Monday", value: 3 }, { label: "Tuesday", value: 5 }] },
  semantic_types: { label: "Category", value: "Quantity" },
  chart_spec: { chartType: "Bar Chart", encodings: { x: { field: "label", title: null }, y: { field: "value", title: null } } },
};

test("axis titles, labels and config reach the spec", async () => {
  const spec = await buildChartSpec(bars, { width: 320, height: 144, theme, xTitle: "Day", yTitle: "Requests", labels: { angle: -45, limit: 40 }, config: { axisX: { labelPadding: 7 } } });
  expect(spec.config).toMatchObject({ axisX: { labelAngle: -45, labelLimit: 40, labelPadding: 7, grid: false } });
  expect(spec.encoding.x.title).toBe("Day");
  expect(spec.encoding.y.title).toBe("Requests");
});

test("a chart draws without compiling code from strings", async () => {
  const specs = await Promise.all(
    ["Bar Chart", "Waterfall Chart"].map((chartType) => buildChartSpec({ ...bars, chart_spec: { ...bars.chart_spec, chartType } }, { width: 320, height: 144, theme })),
  );
  const original = globalThis.Function;
  // What a Content Security Policy without unsafe-eval does to `Function(...)`.
  globalThis.Function = new Proxy(original, {
    apply: () => { throw new EvalError("unsafe-eval"); },
    construct: () => { throw new EvalError("unsafe-eval"); },
  });
  try {
    for (const spec of specs) {
      const view = await createChartView(spec, { renderer: "none" });
      expect(await (await view.runAsync()).toSVG()).toContain("Tuesday");
      view.finalize();
    }
  } finally {
    globalThis.Function = original;
  }
});

test("colors become hex", () => {
  expect(toHex("rgb(255, 0, 128)")).toBe("#ff0080");
  expect(toHex("rgb(255 0 128 / 50%)")).toBe("#ff008080");
  const canvas = { clearRect() {}, fillRect() {}, getImageData: () => ({ data: [10, 20, 30, 255] }) } as unknown as CanvasRenderingContext2D;
  expect(toHex("oklch(0.6 0.2 250)", canvas)).toBe("#0a141e");
});
