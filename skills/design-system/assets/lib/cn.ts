export const cn = (...classes: (string | false | null | undefined)[]) => classes.filter(Boolean).join(" ");

/** Heights every control shares: 28, 32 (the default) and 36. */
export const controlSizes = { sm: "h-7 text-xs", md: "h-8 text-sm", lg: "h-9 text-sm" };
export type ControlSize = keyof typeof controlSizes;
