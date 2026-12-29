import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Frame } from "@/components/demos/frame";
import { screens } from "@/lib/sections";

export const dynamicParams = false;

export function generateStaticParams() {
  return screens.map(({ name }) => ({ screen: name }));
}

export async function generateMetadata({ params }: { params: Promise<{ screen: string }> }): Promise<Metadata> {
  const { screen: name } = await params;
  const screen = screens.find((item) => item.name === name);
  if (!screen) return {};
  return {
    title: screen.title,
    description: `${screen.title}, an example screen built with the React and Tailwind components of the a5o design system.`,
    alternates: { canonical: `/screens/${name}` },
  };
}

export default async function Page({ params }: { params: Promise<{ screen: string }> }) {
  const { screen: name } = await params;
  const screen = screens.find((item) => item.name === name);
  if (!screen) notFound();
  return (
    <div className="flex max-w-280 flex-col gap-4">
      <div className="flex items-center justify-between gap-4" style={{ maxWidth: screen.width }}>
        <h1 className="font-serif text-3xl leading-9">{screen.title}</h1>
        <a href={`/view/${screen.name}`} className="flex h-8 items-center rounded-lg bg-muted px-3 font-medium whitespace-nowrap">
          Open full screen
        </a>
      </div>
      <Frame key={screen.name} src={`/view/${screen.name}`} title={screen.title} width={screen.width} height={screen.height} />
    </div>
  );
}
