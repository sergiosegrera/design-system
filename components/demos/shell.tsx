"use client";

import { Analytics } from "@vercel/analytics/next";
import Link from "next/link";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "@ui-sdk/react/menu";
import { Check, ChevronDown, Volume2, VolumeX } from "lucide-react";
import { usePathname } from "next/navigation";
import { useEffect, useSyncExternalStore } from "react";
import { Button } from "@/components/ui/button";
import { Toaster } from "@/components/ui/feedback";
import { SegmentedControl } from "@/components/ui/form";
import { ScrollArea } from "@/components/ui/scroll-area";
import { SidebarSection } from "@/components/ui/nav";
import { SidebarLayout } from "@/components/ui/sidebar-layout";
import { play, setSound, Sounds, useSound } from "@/components/ui/sound";
import { groups, ordered } from "@/lib/catalog";
import { github, screens } from "@/lib/sections";
import { SiteSearch } from "./search";
import { cn, popupMotion } from "@/lib/cn";
import { Logo } from "./logo";

const sections = [
  { name: "overview", href: "/", title: "Overview" },
  { name: "docs", href: "/docs", title: "Docs" },
  { name: "components", href: "/components", title: "Components" },
  { name: "screens", href: "/screens", title: "Screens" },
  { name: "illustrations", href: "/illustrations", title: "Illustrations" },
  { name: "icons", href: "/icons", title: "Icons" },
];

function applyTheme(theme: string | null) {
  if (theme) document.documentElement.dataset.theme = theme;
  else delete document.documentElement.dataset.theme;
}

// The saved theme, as the control names it. Another frame or this page's control can change it.
const themeListeners = new Set<() => void>();
function watchTheme(notify: () => void) {
  themeListeners.add(notify);
  window.addEventListener("storage", notify);
  return () => {
    themeListeners.delete(notify);
    window.removeEventListener("storage", notify);
  };
}
function savedTheme() {
  const saved = localStorage.getItem("theme");
  return saved ? (saved === "dark" ? "Dark" : "Light") : "System";
}

const link = "touch-target relative flex h-8 shrink-0 items-center rounded-lg px-1.5 md:px-2 font-medium whitespace-nowrap text-muted-foreground hover:bg-hover hover:text-foreground aria-[current]:bg-muted aria-[current]:text-foreground focus-visible:-outline-offset-2";

export function Shell({ children }: { children: React.ReactNode }) {
  const path = usePathname();
  const theme = useSyncExternalStore(watchTheme, savedTheme, () => "System");
  const sound = useSound();

  useEffect(() => {
    // Screens in frames follow the choice made outside them.
    const follow = () => applyTheme(localStorage.getItem("theme"));
    window.addEventListener("storage", follow);
    return () => window.removeEventListener("storage", follow);
  }, []);

  // A full screen has no site around it.
  if (path.startsWith("/view/")) return <><Sounds />{children}</>;

  const area = path.startsWith("/components") ? "components" : path.startsWith("/screens") ? "screens" : path.startsWith("/docs") ? "docs" : path === "/illustrations" ? "illustrations" : path === "/icons" ? "icons" : path === "/" ? "overview" : undefined;
  const items =
    area === "components" ? ordered.map((item) => ({ href: `/components/${item.slug}`, title: item.title }))
    : area === "screens" ? screens.map((screen) => ({ href: `/screens/${screen.name}`, title: screen.title }))
    : [];

  const navLink = (item: { href: string; title: string }) => (
    <Link key={item.href} href={item.href} aria-current={path === item.href ? "page" : undefined} data-sound-hover className={link}>
      {item.title}
    </Link>
  );

  return (
    <div className="flex h-dvh flex-col">
      <header className="flex h-14 shrink-0 items-center gap-1 px-2 md:px-4">
        <Link href="/" aria-label="Overview" className="shrink-0 px-1 md:mr-4 md:px-2">
          <Logo className="h-8 w-auto" />
        </Link>
        <nav aria-label="Main" className="flex gap-0.5 max-lg:hidden">
          {sections.map(({ name, href, title }) => (
            <Link key={name} href={href} aria-current={area === name ? "page" : undefined} className={link}>
              {title}
            </Link>
          ))}
        </nav>
        {/* Narrow windows have no room for tabs, so one menu names where you are and holds the rest. */}
        <Menu>
          <MenuTrigger className="touch-target relative flex h-8 items-center gap-1 rounded-lg px-2 font-medium hover:bg-hover data-open:bg-muted lg:hidden">
            {sections.find((item) => item.name === area)?.title ?? "Menu"}
            <ChevronDown aria-hidden className="size-4 text-muted-foreground" />
          </MenuTrigger>
          <MenuContent className={cn(popupMotion, "w-44 rounded-xl bg-popover p-1 text-foreground shadow-float")}>
            {sections.map(({ name, href, title }) => (
              <MenuItem key={name} value={name} render={<Link href={href} />} className="flex h-8 items-center justify-between rounded-lg px-2 data-highlighted:bg-border pointer-coarse:h-11">
                {title}
                {area === name && <Check aria-hidden className="size-4" />}
              </MenuItem>
            ))}
          </MenuContent>
        </Menu>
        <div className="ml-auto pl-2">
          <SiteSearch />
        </div>
        <div className="hidden shrink-0 md:block">
          <SegmentedControl
            label="Theme"
            items={["System", "Light", "Dark"]}
            value={theme}
            onValueChange={(next: string | null) => {
              const choice = !next || next === "System" ? null : next.toLowerCase();
              if (choice) localStorage.setItem("theme", choice);
              else localStorage.removeItem("theme");
              applyTheme(choice);
              themeListeners.forEach((notify) => notify());
            }}
          />
        </div>
        <Button
          size="icon"
          variant="ghost"
          className="ml-1"
          aria-label="Interface sounds"
          aria-pressed={sound}
          data-sound="off"
          onClick={() => {
            setSound(!sound);
            if (!sound) play("on");
          }}
        >
          {sound ? <Volume2 aria-hidden className="size-4" /> : <VolumeX aria-hidden className="size-4" />}
        </Button>
        {/* Lucide has no brand icons, so this is GitHub's own mark. */}
        <a href={github} target="_blank" rel="noreferrer" aria-label="GitHub repository" className="touch-target relative ml-1 flex max-sm:hidden size-8 shrink-0 items-center justify-center rounded-lg text-muted-foreground hover:bg-hover hover:text-foreground">
          <svg aria-hidden viewBox="0 0 16 16" fill="currentColor" className="size-4">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8Z" />
          </svg>
        </a>
      </header>
      {items.length > 0 ? (
        <SidebarLayout
          saveAs="site-sidebar"
          className="flex-1"
          sidebar={
          <ScrollArea label={area === "components" ? "Components" : "Screens"} className="shrink-0 md:min-h-0 md:flex-1" contentClassName="flex gap-0.5 p-2 md:flex-col md:pr-0 md:pl-4">
            {area === "components" ? (
              <>
                {/* The strip on small screens stays flat. */}
                <div className="contents md:hidden">{items.map(navLink)}</div>
                <div className="hidden md:flex md:flex-col md:gap-2">
                  {groups.map((group) => (
                    <SidebarSection key={group.title} title={group.title} collapsible>
                      {items.filter((item) => group.slugs.some((slug) => item.href === `/components/${slug}`)).map(navLink)}
                    </SidebarSection>
                  ))}
                </div>
              </>
            ) : (
              items.map(navLink)
            )}
          </ScrollArea>
          }
        >
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Keyed so each page starts at its top. */}
          <ScrollArea key={path} label="Page" className="flex-1" contentClassName={cn("px-4 py-8 md:px-10", area === "docs" && "mx-auto max-w-220", area === "overview" && "mx-auto max-w-280")}>
            {children}
          </ScrollArea>
        </main>
        </SidebarLayout>
      ) : (
        <main className="flex min-h-0 min-w-0 flex-1 flex-col">
          {/* Keyed so each page starts at its top. */}
          <ScrollArea key={path} label="Page" className="flex-1" contentClassName={cn("px-4 py-8 md:px-10", area === "docs" && "mx-auto max-w-220", area === "overview" && "mx-auto max-w-280")}>
            {children}
          </ScrollArea>
        </main>
      )}
      <Toaster />
      <Sounds />
      {/* Sets no cookies, so it needs no consent banner. */}
      <Analytics />
    </div>
  );
}
