// The only five sizes. Lucide has the smaller icons for buttons, menus and fields.
// The two smallest get a wider pen, or their lines would be about 1px on the screen.
const sizes = { xs: "size-6 *:stroke-[4.3]", sm: "size-8 *:stroke-[3.5]", md: "size-12", lg: "size-16", xl: "size-24" };

export type InkIconProps = { size?: keyof typeof sizes };

/** What every icon is made with. It takes the text color and is hidden from screen readers, so put the icon's name in text beside it. */
export function InkIcon({ size = "md", children }: InkIconProps & { children: React.ReactNode }) {
  return (
    <svg aria-hidden viewBox="0 0 64 64" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" className={`block shrink-0 ${sizes[size]}`}>
      {children}
    </svg>
  );
}
