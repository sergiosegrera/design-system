import { expect, test } from "bun:test";
import type { ComponentProps } from "react";
import { renderToString } from "react-dom/server";
import { Footer } from "../components/ui/footer";
import { LinkArrow } from "../components/ui/link-arrow";
import { Markdown } from "../components/ui/markdown";
import { Breadcrumbs, SidebarItem } from "../components/ui/nav";

const Router = (props: ComponentProps<"a">) => <a data-router {...props} />;
const routed = (node: React.ReactNode) => expect(renderToString(node)).toMatch(/<a data-router[^>]*href="\/x"/);

test("links render as the router's link when given one", () => {
  routed(<LinkArrow as={Router} href="/x">Go</LinkArrow>);
  routed(<Footer linkAs={Router} columns={[{ title: "A", links: [{ title: "Go", href: "/x" }] }]} />);
  routed(<Breadcrumbs linkAs={Router} path={[{ title: "Go", href: "/x" }]} />);
  routed(<SidebarItem as={Router} href="/x" label="Go" />);
  routed(<Markdown linkAs={Router}>[Go](/x)</Markdown>);
});

test("a sidebar item without an address stays a button", () => {
  expect(renderToString(<SidebarItem label="Go" />)).toStartWith('<button type="button"');
});
