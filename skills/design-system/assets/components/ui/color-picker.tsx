"use client";

import { Popover, PopoverContent, PopoverTrigger } from "@ui-sdk/react/popover";
import { mergeProps } from "@ui-sdk/react/primitive";
import { Ban, Check } from "lucide-react";
import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { Button, buttonClass } from "./button";
import { popup } from "./overlay-base";

export const swatches = ["muted-foreground", "accent-red", "accent-orange", "accent-yellow", "accent-green", "accent-cyan", "accent-blue", "accent-purple", "brand"];

// A token name, such as `accent-red`, or any CSS color.
const paint = (color: string) => (/^#|\(/.test(color) ? color : `var(--${color})`);

export function ColorPicker({ value, defaultValue = "accent-purple", onValueChange, colors = swatches, label = "Color", open, defaultOpen = false, onOpenChange, ...props }: Omit<ComponentProps<typeof PopoverTrigger>, "children"> & {
  /** One of `colors`, or null for none. */
  value?: string | null;
  defaultValue?: string | null;
  onValueChange?: (color: string | null) => void;
  /** Token names, such as `accent-red`, or CSS colors. */
  colors?: string[];
  /** The text on the button. */
  label?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [color, setColor] = useControllable<string | null>(value, defaultValue, onValueChange);
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Popover open={shown} onOpenChange={(next) => setShown(next)}>
      <PopoverTrigger {...mergeProps({ className: buttonClass("secondary") }, props)}>
        <span className="size-3 rounded-full" style={{ background: color ? paint(color) : "var(--background)" }} />
        {label}
      </PopoverTrigger>
      <PopoverContent aria-label="Pick a color" className={cn(popup, "p-3")}>
        <div className="flex max-w-70 flex-wrap gap-2 pointer-coarse:grid pointer-coarse:grid-cols-5">
          {colors.map((name) => (
            <button
              key={name}
              type="button"
              aria-label={name.replace("accent-", "")}
              aria-pressed={color === name}
              onClick={() => setColor(name)}
              className="touch-target relative grid size-6 place-items-center rounded-full text-on-brand pointer-coarse:size-9"
              style={{ background: paint(name) }}
            >
              {color === name && <Check className="size-3" />}
            </button>
          ))}
        </div>
        <Button variant="ghost" className="mt-2 w-full" icon={<Ban aria-hidden className="size-4" />} onClick={() => setColor(null)}>
          Reset color
        </Button>
      </PopoverContent>
    </Popover>
  );
}
