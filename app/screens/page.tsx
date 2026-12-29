import type { Metadata } from "next";
import Link from "next/link";
import { Illustration } from "@/components/ui/feedback";
import { screens } from "@/lib/sections";

export const metadata: Metadata = {
  title: "Screens",
  description: "Example app screens built with the a5o design system: coding agent, inbox, project board, dashboard and more.",
  alternates: { canonical: "/screens" },
};

export default function Page() {
  return (
    <div className="flex max-w-200 flex-col gap-6">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-serif text-3xl leading-9">Screens</h1>
        <Illustration src="/illustrations/screens.png" size="sm" />
      </div>
      <ul className="grid gap-2 sm:grid-cols-2">
        {screens.map((screen) => (
          <li key={screen.name}>
            <Link href={`/screens/${screen.name}`} data-sound-hover className="flex h-16 items-center rounded-xl bg-muted px-4 font-medium">
              {screen.title}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
