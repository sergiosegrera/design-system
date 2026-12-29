"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Toaster } from "@/components/ui/feedback";
import { SegmentedControl } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { catalog } from "@/lib/catalog";
import { screens } from "@/lib/sections";
import { SiteSearch } from "./search";
import { cn } from "@/lib/cn";

function applyTheme(theme: string | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

const link = "flex h-8 shrink-0 items-center rounded-lg px-2 font-medium whitespace-nowrap text-muted-foreground aria-[current]:bg-muted aria-[current]:text-foreground";

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const [theme, setTheme] = useState("System");

  useEffect(() => {
    const saved = localStorage.getItem("theme");
    if (saved) setTheme(saved === "dark" ? "Dark" : "Light");
    // Screens in frames follow the choice made outside them.
    const follow = () => applyTheme(localStorage.getItem("theme"));
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, []);

  // A full screen has no site around it.
  if (path.startsWith("/view/")) return children;

  const area = path.startsWith("/components") ? "components" : path.startsWith("/screens") ? "screens" : "docs";
  const items =
    area === "components" ? catalog.map((item) => ({ href: `/components/${item.slug}`, title: item.title }))
    : area === "screens" ? screens.map((screen) => ({ href: `/screens/${screen.name}`, title: screen.title }))
    : [];

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-1 px-2 md:px-4">
        <Link href="/" className="mr-4 hidden px-2 font-serif text-xl whitespace-nowrap md:block">
          a5o
        </Link>
        <nav aria-label="Main" className="flex gap-0.5">
          {([["docs", "/", "Docs"], ["components", "/components", "Components"], ["screens", "/screens", "Screens"]] as const).map(([name, href, title]) => (
            <Link key={name} href={href} aria-current={area === name ? "page" : undefined} className={link}>
              {title}
            </Link>
          ))}
        </nav>
        <div className="ml-auto pl-2">
          <SiteSearch />
        </div>
        <div className="hidden shrink-0 md:block">
          <SegmentedControl
            label="Theme"
            items={["System", "Light", "Dark"]}
            value={theme}
            onValueChange={(next: string | null) => {
              setTheme(next ?? "System");
              const choice = !next || next === "System" ? null : next.toLowerCase();
              if (choice) localStorage.setItem("theme", choice);
              else localStorage.removeItem("theme");
              applyTheme(choice);
            }}
          />
        </div>
      </header>
      <div className="flex min-h-0 min-w-0 flex-1 flex-col md:flex-row">
        {items.length > 0 && (
          <ScrollArea label={area === "components" ? "Components" : "Screens"} className="shrink-0 md:w-56" contentClassName="flex gap-0.5 p-2 md:flex-col md:px-4">
            {items.map((item) => (
              <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined} className={link}>
                {item.title}
              </Link>
            ))}
          </ScrollArea>
        )}
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Keyed so each page starts at its top. */}
          <ScrollArea key={path} label="Page" className="flex-1" contentClassName={cn("px-4 py-8 md:px-10", area === "docs" && "mx-auto max-w-220")}>
            {children}
          </ScrollArea>
        </main>
      </div>
      <Toaster />
    </div>
  );
}
