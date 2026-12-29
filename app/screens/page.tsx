import { Frame } from "@/components/demos/frame";
import { screens } from "@/lib/sections";

export default function Page() {
  return (
    <div className="flex max-w-280 flex-col gap-8">
      <h1 className="font-serif text-3xl leading-9">Screens</h1>
      {screens.map((screen) => (
        <section key={screen.name} className="flex flex-col gap-3">
          <h2 className="flex items-center justify-between text-xs font-medium text-muted-foreground" style={{ maxWidth: screen.width }}>
            {screen.title}
            <a href={`/screens/${screen.name}`} className="rounded-lg px-2 py-1 hover:bg-muted">
              Open
            </a>
          </h2>
          <Frame src={`/screens/${screen.name}`} title={screen.title} width={screen.width} height={screen.height} />
        </section>
      ))}
    </div>
  );
}
