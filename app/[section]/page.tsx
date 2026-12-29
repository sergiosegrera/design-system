import { notFound } from "next/navigation";
import { SectionPage } from "@/components/demos/page";
import { sections, type Section } from "@/lib/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return sections.filter((section) => section !== "foundations").map((section) => ({ section }));
}

export default async function Page({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params;
  if (!sections.includes(section as Section)) notFound();
  return <SectionPage section={section as Section} />;
}
