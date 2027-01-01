import { ChevronRight } from "lucide-react";
import { Fragment, type ComponentProps } from "react";

export type BreadcrumbsProps = Omit<ComponentProps<"nav">, "children"> & {
  /** From the top to the current page. A string is a title with no address yet. */
  path: (string | { title: string; href: string })[];
  /** A router's link to render instead of `a`, such as Link from next/link. */
  linkAs?: React.ElementType;
};

/** A path that shows where you are. */
export function Breadcrumbs({ path, linkAs: Link = "a", ...props }: BreadcrumbsProps) {
  return (
    <nav aria-label="Breadcrumb" {...props}>
      <ol className="flex items-center gap-1">
        {path.map((step) => (typeof step === "string" ? { title: step, href: "#" } : step)).map((crumb, index) => (
          <Fragment key={crumb.title}>
            {index > 0 && <ChevronRight aria-hidden className="size-3.5 text-muted-foreground" />}
            <li>
              <Link href={crumb.href} aria-current={index === path.length - 1 ? "page" : undefined} className="touch-target relative rounded-lg px-2 py-1 text-muted-foreground hover:bg-card aria-[current]:font-medium aria-[current]:text-foreground">
                {crumb.title}
              </Link>
            </li>
          </Fragment>
        ))}
      </ol>
    </nav>
  );
}
