// What the overlays share: the floating surface, a list row, and how a `trigger` prop is read.
import { isValidElement } from "react";
import { cn, popupMotion } from "@/lib/cn";
import { buttonClass, type buttonVariants } from "./button";

export const floating = "rounded-xl bg-popover text-foreground shadow-float";
export const popup = cn(floating, popupMotion);
export const row = "flex h-8 items-center justify-between gap-4 rounded-lg px-2 data-highlighted:bg-border pointer-coarse:h-11";

/** A string becomes a house button. An element is the trigger itself, so it must pass its props on. */
export type TriggerNode = string | React.ReactElement;

/** Spread onto a library trigger part. */
export const triggerProps = (trigger: TriggerNode, variant: keyof typeof buttonVariants = "secondary") =>
  isValidElement(trigger) ? { render: trigger } : { className: buttonClass(variant), children: trigger };
