import { expect, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { Button } from "../components/ui/button";
import { ActionMenu, BottomSheet, ColorPicker, CommandPalette, ConfirmDialog, Dialog, Hint, SideDrawer } from "../components/ui/overlay";

const triggers = (trigger: string | React.ReactElement) => [
  <Dialog trigger={trigger}>Body</Dialog>,
  <ConfirmDialog trigger={trigger} title="Delete?" />,
  <SideDrawer trigger={trigger} title="Details">Body</SideDrawer>,
  <BottomSheet trigger={trigger} title="Details">Body</BottomSheet>,
  <ActionMenu trigger={trigger} items={[{ label: "Rename" }]} />,
];

test("a string trigger becomes a house button", () => {
  for (const node of triggers("Open")) expect(renderToString(node)).toMatch(/^<button[^>]*class="[^"]*rounded-lg[^"]*"[^>]*>Open<\/button>/);
});

test("an element is used as the trigger itself", () => {
  for (const node of triggers(<Button aria-label="More">+</Button>)) {
    const html = renderToString(node);
    expect(html.match(/<button/g)).toHaveLength(1);
    expect(html).toMatch(/<button[^>]*aria-label="More"[^>]*>/);
    expect(html).toContain('aria-haspopup="');
  }
});

test("without a trigger, a closed overlay renders nothing", () => {
  expect(renderToString(<Dialog open={false} title="T" />)).toBe("");
  expect(renderToString(<BottomSheet open={false} title="T">Body</BottomSheet>)).toBe("");
});

test("command items take an icon, secondary text and a label that isn't a string", () => {
  const html = renderToString(
    <CommandPalette
      data-mine
      groups={[{ label: <b>Actions</b>, value: "actions", items: [{ label: <em>New chat</em>, value: "new", icon: <i data-icon />, description: "Start over", shortcut: "⌘N" }] }]}
    />,
  );
  for (const part of ["<b>Actions</b>", "<em>New chat</em>", "data-icon", "Start over", "⌘N", "data-mine"]) expect(html).toContain(part);
});

test("the color picker shows its value, and takes any CSS color", () => {
  expect(renderToString(<ColorPicker />)).toContain("var(--accent-purple)");
  expect(renderToString(<ColorPicker value="#123456" />)).toContain("background:#123456");
  expect(renderToString(<ColorPicker defaultValue={null} />)).toContain("var(--background)");
});

test("a hint wraps its control without adding another", () => {
  expect(renderToString(<Hint label="New chat"><Button>+</Button></Hint>).match(/<button/g)).toHaveLength(1);
});
