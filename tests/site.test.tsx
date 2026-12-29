import { describe, expect, mock, test } from "bun:test";
import { renderToString } from "react-dom/server";
import { SectionDemos } from "../components/demos";
import { copies } from "../scripts/sync-skill";
import { sections } from "../lib/sections";
import { registry, serialize } from "../scripts/registry";

mock.module("next/navigation", () => ({ usePathname: () => "/" }));

describe("every section renders on the server", () => {
  for (const section of sections) {
    test(section, () => {
      const html = renderToString(<SectionDemos section={section} />);
      expect(html.length).toBeGreaterThan(200);
    });
  }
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

  test("the skill's copies are current", async () => {
    for (const [from, to] of copies) expect(await Bun.file(to).text(), `run bun run skill: ${to}`).toBe(await Bun.file(from).text());
  });
});
