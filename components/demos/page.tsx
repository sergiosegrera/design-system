import { titles, type Section } from "@/lib/sections";
import { SectionDemos } from "./index";

export function SectionPage({ section }: { section: Section }) {
  return (
    <div className="flex flex-col gap-8">
      <h1 className="font-serif text-3xl leading-9">{titles[section]}</h1>
      <SectionDemos section={section} />
    </div>
  );
}
