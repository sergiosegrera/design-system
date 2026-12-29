import type { Metadata } from "next";
import { Foundations } from "@/components/demos";

export const metadata: Metadata = { title: "Docs" };

export default function Page() {
  return (
    <div className="flex max-w-200 flex-col gap-8">
      <h1 className="font-serif text-3xl leading-9">Foundations</h1>
      <Foundations />
    </div>
  );
}
