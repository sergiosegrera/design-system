"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Toaster } from "@/components/ui/feedback";
import { SegmentedControl } from "@/components/ui/form";
import { sections, titles } from "@/lib/sections";

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [theme, setTheme] = useState("System");
  return (
    <div className="flex min-h-screen flex-col md:flex-row">
      <nav aria-label="Sections" className="flex shrink-0 gap-0.5 overflow-x-auto p-2 md:sticky md:top-0 md:h-screen md:w-56 md:flex-col">
        <p className="hidden px-2 py-2 font-serif text-2xl md:block">Design system</p>
        {sections.map((section) => {
          const href = section === "foundations" ? "/" : `/${section}`;
          return (
            <Link key={section} href={href} aria-current={path === href ? "page" : undefined} className="flex h-8 shrink-0 items-center rounded-lg px-2 font-medium whitespace-nowrap text-muted-foreground aria-[current]:bg-muted aria-[current]:text-foreground">
              {titles[section]}
            </Link>
          );
        })}
        <div className="shrink-0 md:mt-auto">
          <SegmentedControl
            label="Theme"
            items={["System", "Light", "Dark"]}
            value={theme}
            onValueChange={(next: string | null) => {
              setTheme(next ?? "System");
              if (!next || next === "System") delete document.documentElement.dataset.theme;
              else document.documentElement.dataset.theme = next.toLowerCase();
            }}
            className="inline-flex gap-0.5 rounded-lg bg-muted p-1 [&>*]:px-2"
          />
        </div>
      </nav>
      <main className="min-w-0 flex-1 px-4 py-8 md:px-10">{children}</main>
      <Toaster />
    </div>
  );
}
