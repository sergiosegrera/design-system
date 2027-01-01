"use client";

import { NavigationMenu, NavigationMenuContent, NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuTrigger, NavigationMenuViewport } from "@ui-sdk/react/navigation-menu";
import { ChevronDown } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

// One panel resizes between menus while their contents slide past each other.
const slide = cn(
  "absolute top-0 left-0 w-70 p-1 transition-all duration-200 ease-out data-starting-style:opacity-0 data-ending-style:opacity-0 motion-reduce:transition-none",
  "data-[motion=from-end]:data-starting-style:translate-x-12 data-[motion=to-end]:data-ending-style:translate-x-12",
  "data-[motion=from-start]:data-starting-style:-translate-x-12 data-[motion=to-start]:data-ending-style:-translate-x-12",
);

export type TopNavProps = Omit<ComponentProps<"nav">, "children" | "defaultValue" | "onChange" | "dir"> & {
  items: { label: string; links: { title: string; detail: string; href?: string }[] }[];
  /** A router's link to render instead of `a`, such as Link from next/link. */
  linkAs?: React.ElementType;
};

/** Top level links with descriptions. */
export function TopNav({ items, linkAs: Link = "a", ...props }: TopNavProps) {
  return (
    <NavigationMenu aria-label="Main" {...props}>
      <NavigationMenuList className="flex gap-1">
        {items.map((item) => (
          <NavigationMenuItem key={item.label} value={item.label}>
            <NavigationMenuTrigger className="touch-target group relative flex h-8 items-center gap-1 rounded-lg px-3 font-medium text-muted-foreground data-open:bg-card data-open:text-foreground">
              {item.label}
              <ChevronDown aria-hidden className="size-3.5 transition-transform group-data-open:rotate-180 motion-reduce:transition-none" />
            </NavigationMenuTrigger>
            <NavigationMenuContent className={slide}>
              {item.links.map((link) => (
                <NavigationMenuLink key={link.title} href={link.href ?? "#"} render={<Link />} className="block rounded-lg px-3 py-2 hover:bg-border focus:bg-border">
                  <span className="block font-medium">{link.title}</span>
                  <span className="block text-xs text-muted-foreground">{link.detail}</span>
                </NavigationMenuLink>
              ))}
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
      </NavigationMenuList>
      <NavigationMenuViewport className="h-(--viewport-height) w-(--viewport-width) origin-(--transform-origin) overflow-hidden rounded-xl bg-popover shadow-float transition-all duration-200 ease-out data-starting-style:scale-96 data-starting-style:opacity-0 data-ending-style:scale-96 data-ending-style:opacity-0 motion-reduce:transition-none" />
    </NavigationMenu>
  );
}
