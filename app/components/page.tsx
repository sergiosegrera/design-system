import Link from "next/link";
import { catalog } from "@/lib/catalog";

export default function Page() {
  return (
    <div className="flex max-w-200 flex-col gap-6">
      <h1 className="font-serif text-3xl leading-9">Components</h1>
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
