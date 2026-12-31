import { Empty } from "@/components/ui/feedback";
import { InkIcon } from "@/components/ui/ink-icon";
import { rules } from "@/lib/rules";

const settings = [["bell", "Notifications"], ["globe", "Language"], ["lock", "Privacy"]];

function Example({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <figure className="flex flex-col gap-2">
      <div className="flex min-h-64 flex-1 flex-col items-center justify-center rounded-xl bg-muted p-4">{children}</div>
      <figcaption className="text-xs font-medium">{name}</figcaption>
    </figure>
  );
}

/** One place for each kind of picture: small icons, a large icon and an illustration. */
export function PictureExamples() {
  return (
    <div className="grid w-full gap-4 md:grid-cols-3">
      <Example name="Icons name things">
        <ul className="flex flex-col gap-4">
          {settings.map(([icon, title]) => (
            <li key={icon} className="flex items-center gap-3">
              <InkIcon src={`/icons/${icon}.svg`} size="xs" />
              {title}
            </li>
          ))}
        </ul>
      </Example>
      <Example name="A large icon goes with a short message">
        <div className="flex flex-col items-center gap-3 text-center">
          <InkIcon src="/icons/envelope.svg" size="lg" />
          <div>
            <p className="font-medium">Email sent</p>
            <p className="text-xs text-muted-foreground">Open the link in it to sign in.</p>
          </div>
        </div>
      </Example>
      <Example name="An illustration fills an empty place">
        <Empty art="/illustrations/folders.png" title="No files yet" detail="Files you add show up here." />
      </Example>
    </div>
  );
}

/** The section the Icons and Illustrations pages share. */
export function PictureRules() {
  return (
    <section className="flex flex-col gap-3">
      <h2 className="font-serif text-2xl leading-8">Icon or illustration</h2>
      <PictureExamples />
      <dl className="grid gap-4 sm:grid-cols-2">
        {rules["Icon and illustration"].map(([title, detail]) => (
          <div key={title}>
            <dt className="font-medium">{title}</dt>
            <dd className="text-xs leading-5 text-muted-foreground">{detail}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
