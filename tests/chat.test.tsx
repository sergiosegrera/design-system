import { expect, test } from "bun:test";
import { renderToStaticMarkup } from "react-dom/server";
import { Dropzone, PermissionCard, QuestionCard, ToolCall } from "../components/ui/agent";
import { Composer, MessageBubble, TypingIndicator } from "../components/ui/chat";
import { Markdown } from "../components/ui/markdown";

const html = (node: React.ReactNode) => renderToStaticMarkup(node);
const stream = (source: string) => html(<Markdown streaming>{source}</Markdown>);
const plain = (source: string) => html(<Markdown>{source}</Markdown>);

/** The half-written source renders as the finished one does. */
const renders = (cases: [string, string][]) => {
  for (const [half, whole] of cases) expect([half, stream(half)]).toEqual([half, plain(whole)]);
};

test("streaming closes emphasis, code and strikethrough", () => {
  renders([
    ["a **bold", "a **bold**"],
    ["a **bold*", "a **bold**"],
    ["a *soft", "a *soft*"],
    ["a _soft", "a _soft_"],
    ["a ~~gone", "a ~~gone~~"],
    ["a ***both", "a ***both***"],
    ["**a _b", "**a _b_**"],
    ["run `bun te", "run `bun te`"],
    ["run ``a ` b`", "run ``a ` b``"],
    ["**run `bun", "**run `bun`**"],
    ["a **bold ", "a **bold**"],
    ["a **", "a"],
    ["a `", "a"],
    ["- one\n- **two", "- one\n- **two**"],
    ["* **two", "* **two**"],
    ["> a **b", "> a **b**"],
    ["## A **b", "## A **b**"],
    ["| a |\n|---|\n| **b", "| a |\n|---|\n| **b**"],
    ["```\ncode\n```\n\nthen **b", "```\ncode\n```\n\nthen **b**"],
  ]);
});

test("streaming holds links and images back until they are whole", () => {
  renders([
    ["see [the do", "see the do"],
    ["see [the docs](https://example.c", "see the docs"],
    ["**see [docs](http://x", "**see docs**"],
    ["[**bold", "**bold**"],
    ["look ![a cat](https://example.com/c", "look"],
    ["look ![a ca", "look"],
  ]);
});

test("streaming leaves code and finished text alone", () => {
  for (const source of [
    "```\n**not bold\n",
    "```ts\nconst a = `x",
    "~~~\n[not](a",
    "- item\n\n  ```\n  **x",
    "    **indented code",
    "use `**` here",
    "`a[0` and `_x`",
    "5 * 3 = 15",
    "2*3",
    "snake_case and a_b",
    "https://example.com/_next/a*b",
    "done **bold** and [a](https://example.com/x_(y)) end",
    "text\n\n***",
    "\\*literal",
  ]) {
    expect([source, stream(source)]).toEqual([source, plain(source)]);
  }
});

test("without streaming nothing is completed", () => {
  expect(plain("a **bold")).toContain("a **bold");
});

test("images={false} shows alt text and asks for nothing", () => {
  const out = html(<Markdown images={false}>{"![a cat](https://tracker.test/p.png) [![linked](https://tracker.test/q.png)](/x)"}</Markdown>);
  expect(out).toContain("a cat");
  expect(out).toContain("linked");
  expect(out).not.toContain("tracker.test");
  expect(out).not.toContain("<img");
  expect(out).not.toContain("preload");
  expect(plain("![a cat](https://tracker.test/p.png)")).toContain("<img");
});

test("a tool call takes any nodes, its own icon and details", () => {
  expect(html(<ToolCall verb={<b>Ran</b>} target="x" icon={<i />} />)).toContain("<i></i>");
  expect(html(<ToolCall verb="Ran" icon={null} />)).not.toContain("<svg");
  const open = html(<ToolCall verb="Ran" defaultOpen>output here</ToolCall>);
  expect(open).toContain('aria-expanded="true"');
  expect(open).toContain("output here");
});

test("a permission card shows the app's answer, actions and body", () => {
  const asking = html(<PermissionCard question="Delete?" actions={[{ value: "no", label: "Keep" }, { value: "yes", label: "Delete it", done: "Deleted" }]} answer={null}>3 files</PermissionCard>);
  expect(asking).toContain("Keep");
  expect(asking).toContain("3 files");
  expect(asking).not.toContain("<pre");
  expect(html(<PermissionCard question="Run?" command="ls" answer="always" />)).toContain("Always allowed");
});

test("a question card follows its value, listed or typed", () => {
  const options = ["One", { value: "2", label: "Two" }];
  expect(html(<QuestionCard question="Which?" options={options} />)).toMatch(/checked="" value="One"/);
  expect(html(<QuestionCard question="Which?" options={options} value="2" />)).toMatch(/checked="" value="2"/);
  expect(html(<QuestionCard question="Which?" options={options} value="Three" />)).toMatch(/<input[^>]*value="Three"/);
  expect(html(<QuestionCard question="Which?" options={options} allowOther={false} />)).not.toContain("Type instead");
});

test("a dropzone passes the file input's options through", () => {
  expect(html(<Dropzone accept="image/*" name="files" title="Photos" />)).toContain('accept="image/*"');
});

test("a composer can be filled, stopped and stripped of Attach", () => {
  expect(html(<Composer defaultValue="hello" />)).toMatch(/<textarea[^>]*>hello<\/textarea>/);
  expect(html(<Composer />)).not.toContain('aria-label="Attach"');
  expect(html(<Composer onAttach={() => {}} />)).toContain('aria-label="Attach"');
  expect(html(<Composer leading={null} />)).not.toContain('aria-label="Attach"');
  expect(html(<Composer busy onStop={() => {}} />)).toContain('aria-label="Stop"');
  expect(html(<Composer busy />)).toContain('aria-label="Send"');
});

test("the chat parts render", () => {
  expect(html(<MessageBubble from="me" id="m">Hi</MessageBubble>)).toContain('id="m"');
  expect(html(<TypingIndicator />)).toContain('aria-label="Typing"');
});
