import { describe, expect, mock, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { ComponentDemo, Foundations } from "../components/demos";
import { Overview } from "../components/demos/overview";
import { rules } from "../lib/rules";
import { copies, guides, withPictureRules } from "../scripts/sync-skill";
import { catalog, groups } from "../lib/catalog";
import { icons } from "../lib/sections";
import { registry, serialize } from "../scripts/registry";
import { drawings } from "../skills/icons/scripts/drawings";
import { ink } from "../skills/icons/scripts/pen";
import { component, componentName, index, isIcon } from "../skills/icons/scripts/react";
import * as inkIcons from "../components/icons";

mock.module("next/navigation", () => ({ usePathname: () => "/" }));

describe("every page renders on the server", () => {
  test("overview", () => {
    expect(renderToString(<Overview />).length).toBeGreaterThan(200);
  });
  test("foundations", () => {
    expect(renderToString(<Foundations />).length).toBeGreaterThan(200);
  });
  for (const { slug, file, use } of catalog) {
    test(slug, async () => {
      expect(renderToString(<ComponentDemo slug={slug} />).length).toBeGreaterThan(0);
      // The import shown on the page must exist.
      const module = await import(`../components/ui/${file}`);
      for (const name of use.split(", ")) expect(module[name], name).toBeDefined();
    });
  }
});

test("every component is in one sidebar group", () => {
  expect(groups.flatMap((group) => group.slugs).sort()).toEqual(catalog.map((item) => item.slug).sort());
});

describe("icons", () => {
  test("every drawing is on the page, and the other way around", () => {
    expect(icons.flatMap((group) => group.items.map((item) => item.name as string)).sort()).toEqual(Object.keys(drawings).sort());
  });
  test("the SVGs are current", async () => {
    expect([...new Bun.Glob("*.svg").scanSync("public/icons")].sort()).toEqual(Object.keys(drawings).map((name) => `${name}.svg`).sort());
    for (const [name, strokes] of Object.entries(drawings)) expect(await Bun.file(`public/icons/${name}.svg`).text(), `run bun run icons: ${name}`).toBe(ink(name, strokes));
  });
  test("the components are current", async () => {
    expect([...new Bun.Glob("*.tsx").scanSync("components/icons")].sort()).toEqual([...Object.keys(drawings), "ink-icon"].map((name) => `${name}.tsx`).sort());
    for (const [name, strokes] of Object.entries(drawings)) expect(await Bun.file(`components/icons/${name}.tsx`).text(), `run bun run icons: ${name}`).toBe(component(name, ink(name, strokes)));
    expect(await Bun.file("components/icons/index.ts").text(), "run bun run icons").toBe(index(Object.keys(drawings)));
  });
  test("the guide gives the line the component uses at 24 and 32px", async () => {
    const guide = await Bun.file("skills/icons/SKILL.md").text();
    for (const [size, px] of [["xs", 24], ["sm", 32]] as const) {
      const line = renderToString(<inkIcons.InkBell size={size} />).match(/stroke-\[([\d.]+)\]/)![1];
      expect(guide).toContain(`| \`${size}\` | ${px}px | \`${line}\` |`);
      expect(guide).toContain(`.icon-${px} path { stroke-width: ${line}; }`);
    }
  });
  test("an icon installed by shadcn, which drops the top comment, still counts as one", () => {
    expect(isIcon("arrow-left", component("arrow-left", ink("arrow-left", drawings["arrow-left"]!)).replace(/^.*\n/, ""))).toBe(true);
  });
  test("each component draws the same lines as its SVG", () => {
    const lines = (svg: string) => svg.match(/<path.*<\/svg>/)![0].replaceAll("></path>", "/>");
    for (const [name, strokes] of Object.entries(drawings)) {
      const Icon = inkIcons[componentName(name) as keyof typeof inkIcons];
      expect(lines(renderToString(<Icon />)), name).toBe(lines(ink(name, strokes)));
    }
  });
});

describe("house rules", () => {
  const files = [...new Bun.Glob("{app,components,lib}/**/*.{ts,tsx,css}").scanSync(".")];

  test("no borders and no middle dots", async () => {
    for (const file of files) {
      const text = await Bun.file(file).text();
      expect(text, file).not.toMatch(/(?<=[ "'`:])border(-[trblxy])?(-\d+)?(?= )|(?<= )border(-[trblxy])?(-\d+)?(?=["'`])/);
      expect(text, file).not.toContain("·");
    }
  });

  test("registry.json is current", async () => {
    expect(await Bun.file("registry.json").text(), "run bun run registry").toBe(serialize(await registry()));
  });
  test("the theme installs every color the components can name", async () => {
    const tokens = await Bun.file("app/tokens.css").text();
    const { items } = await registry();
    const { theme, light } = items.find((item) => item.name === "theme")!.cssVars!;
    for (const [, name] of tokens.matchAll(/--color-([\w-]+): var\(/g)) {
      expect(theme![`color-${name}`], name).toBe(`var(--${name})`);
      expect(light![name!], name).toBeDefined();
    }
  });

  test("the skill's copies are current", async () => {
    for (const [from, to] of copies) expect(await Bun.file(to).text(), `run bun run skill: ${to}`).toBe(await Bun.file(from).text());
  });

  test("both picture guides have the current icon and illustration rules", async () => {
    for (const guide of guides) {
      const text = await Bun.file(guide).text();
      expect(text, guide).toContain(rules["Icon and illustration"][0][0]);
      expect(text, `run bun run skill: ${guide}`).toBe(withPictureRules(text));
    }
  });
});
