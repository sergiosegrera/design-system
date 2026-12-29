import type { Metadata } from "next";
import Link from "next/link";
import { Illustration } from "@/components/ui/feedback";
import { catalog } from "@/lib/catalog";

export const metadata: Metadata = {
  title: "Components",
  description: "Every component in the a5o design system, built in React and Tailwind, with source and install commands.",
  alternates: { canonical: "/components" },
};

export default function Page() {
  return (
    <div className="flex max-w-200 flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-serif text-3xl leading-9">Components</h1>
        <Illustration src="/illustrations/shapes.png" size="sm" />
      </div>
      <ul className="grid gap-x-4 sm:grid-cols-3">
        {catalog.map((item) => (
          <li key={item.slug}>
            <Link href={`/components/${item.slug}`} data-sound-hover className="flex h-8 items-center rounded-lg px-2 font-medium hover:bg-muted">
              {item.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
