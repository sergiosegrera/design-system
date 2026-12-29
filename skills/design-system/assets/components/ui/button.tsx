"use client";

import { Button as Base } from "@ui-sdk/react/button";
import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export const buttonVariants = {
  primary: "bg-foreground text-background",
  secondary: "bg-card text-foreground",
  ghost: "text-foreground hover:bg-hover",
  destructive: "bg-tint text-destructive",
  link: "text-foreground underline underline-offset-4",
  brand: "bg-brand text-on-brand",
};

export const buttonSizes = {
  xs: "h-6 px-2 text-xs",
  sm: "h-7 px-2.5 text-xs",
  md: "h-8 px-2.5 text-sm",
  lg: "h-9 px-2.5 text-sm",
  icon: "size-7 justify-center",
};

export type ButtonProps = ComponentProps<typeof Base> & {
  variant?: keyof typeof buttonVariants;
  size?: keyof typeof buttonSizes;
  loading?: boolean;
};

export const buttonClass = (variant: keyof typeof buttonVariants = "primary", size: keyof typeof buttonSizes = "md") =>
  cn(
    "relative inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg font-medium",
    "disabled:opacity-40 aria-disabled:opacity-40 data-pending:opacity-100",
    buttonVariants[variant],
    buttonSizes[size],
  );

/** A click handler that returns a Promise keeps the button pending. The width never changes. */
export function Button({ variant, size, loading, className, children, ...props }: ButtonProps) {
  return (
    <Base
      className={cn("group", buttonClass(variant, size), className as string)}
      data-loading={loading || undefined}
      aria-busy={loading || undefined}
      {...props}
    >
      <span className="contents group-data-loading:invisible group-data-pending:invisible">{children as React.ReactNode}</span>
      <LoaderCircle
        aria-hidden
        className="invisible absolute inset-0 m-auto size-4 animate-spin group-data-loading:visible group-data-pending:visible"
      />
    </Base>
  );
}

export function Kbd({ children }: { children: React.ReactNode }) {
  return <kbd className="numeric rounded-sm bg-card px-1.5 font-sans text-[11px] leading-5 text-muted-foreground">{children}</kbd>;
}
