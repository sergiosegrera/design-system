import { expect, test } from "bun:test";
import type { ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { Accordion, AccordionGroup, AccordionSection } from "../components/ui/accordion";
import { BottomNav, FileTree, Pager, SidebarItem, SidebarSection, TabBar } from "../components/ui/nav";
import { SidebarLayout } from "../components/ui/sidebar-layout";

const Router = (props: ComponentProps<"a">) => <a data-router {...props} />;
const Dot = () => <i />;
const questions = [{ title: "First", children: "closed answer" }];

test("closed accordion content is in server HTML only with keepMounted", () => {
  expect(renderToString(<Accordion items={questions} />)).not.toContain("closed answer");
  expect(renderToString(<Accordion items={questions} keepMounted />)).toContain("closed answer");
  expect(renderToString(<AccordionGroup keepMounted><AccordionSection value="a" title="A">alone</AccordionSection></AccordionGroup>)).toContain("alone");
});

test("accordion opens by value, with any node as the title", () => {
  const items = [{ value: "a", title: <b>Icon title</b>, children: "open answer" }];
  for (const props of [{ defaultOpen: ["a"] }, { defaultValue: ["a"] }, { value: ["a"] }]) {
    expect(renderToString(<Accordion items={items} {...props} />)).toContain("open answer");
  }
});

test("tabs take a label and a chosen value", () => {
  const tabs = [{ value: "a", label: <b>Alpha</b>, content: "first panel" }, { value: "b", content: "second panel" }];
  expect(renderToString(<TabBar label="T" tabs={tabs} />)).toContain("first panel");
  expect(renderToString(<TabBar label="T" tabs={tabs} value="b" />)).toContain("second panel");
  expect(renderToString(<TabBar label="T" tabs={tabs} />)).toContain("<b>Alpha</b>");
});

test("the pager starts on page 1 unless told otherwise", () => {
  const current = (node: React.ReactNode) => renderToString(node).match(/<[^>]*aria-current="page"[^>]*>(\d+)/)?.[1];
  expect(current(<Pager pages={8} />)).toBe("1");
  expect(current(<Pager pages={8} page={3} />)).toBe("3");
});

test("the bottom bar marks the current item and uses the router's link", () => {
  const items = [{ label: "Chat", icon: Dot, href: "/chat" }, { label: "More", icon: Dot }];
  const html = renderToString(<BottomNav items={items} current="More" linkAs={Router} />);
  expect(html).toMatch(/<a data-router[^>]*href="\/chat"/);
  expect(html).toMatch(/<button[^>]*aria-label="More"[^>]*aria-current="page"/);
});

test("the file tree opens and selects what it is told to", () => {
  const nodes = [{ name: "app", children: [{ name: "page.tsx" }] }];
  expect(renderToString(<FileTree label="F" nodes={nodes} expanded={[]} />)).not.toContain("page.tsx");
  expect(renderToString(<FileTree label="F" nodes={nodes} value="/app/page.tsx" />)).toContain('aria-selected="true"');
});

test("sidebar items take linkAs, and a section can be held closed", () => {
  expect(renderToString(<SidebarItem linkAs={Router} href="/x" label="Go" />)).toContain("data-router");
  expect(renderToString(<SidebarSection title="S" collapsible open={false}>hidden row</SidebarSection>)).not.toContain("hidden row");
  expect(renderToString(<SidebarSection title="S" collapsible>shown row</SidebarSection>)).toContain("shown row");
});

test("a sidebar the app holds closed is drawn closed, with no storage script", () => {
  const html = renderToString(<SidebarLayout open={false} saveAs="k" sidebar="s">page</SidebarLayout>);
  expect(html).toContain('data-closed=""');
  expect(html).toContain('aria-expanded="false"');
  expect(html).not.toContain("<script");
});

test("a saved sidebar still restores before React runs", () => {
  const html = renderToString(<SidebarLayout saveAs="k" sidebar="s">page</SidebarLayout>);
  expect(html).toContain('localStorage.getItem("k")');
  expect(html).not.toContain("data-closed=");
});
