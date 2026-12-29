import type { Metadata } from "next";
import { Illustration } from "@/components/ui/feedback";
import { Foundations } from "@/components/demos";

export const metadata: Metadata = {
  title: "Docs",
  description: "The foundations of the a5o design system: its tokens and the rules for using them.",
  alternates: { canonical: "/docs" },
};

export default function Page() {
  return (
    <div className="flex max-w-200 flex-col gap-8">
      <div className="flex items-end justify-between gap-4">
        <h1 className="font-serif text-3xl leading-9">Foundations</h1>
        <Illustration src="/illustrations/foundations.png" size="sm" />
      </div>
      <Foundations />
    </div>
  );
}
