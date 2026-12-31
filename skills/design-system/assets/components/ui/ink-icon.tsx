// The only five sizes. Lucide has the smaller icons for buttons, menus and fields.
const sizes = { xs: "size-6", sm: "size-8", md: "size-12", lg: "size-16", xl: "size-24" };

/** A hand-drawn icon in the text color. It is hidden from screen readers, so put its name in text beside it. */
export function InkIcon({ src, size = "md" }: { src: string; size?: keyof typeof sizes }) {
  return <span aria-hidden className={`block shrink-0 bg-current mask-contain mask-center mask-(--art) mask-no-repeat ${sizes[size]}`} style={{ "--art": `url(${src})` } as React.CSSProperties} />;
}
