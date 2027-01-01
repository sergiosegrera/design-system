"use client";

import { Dialog as Root, DialogBackdrop, DialogClose as Close, DialogContent, DialogDescription as Description, DialogTitle as Title, DialogTrigger } from "@ui-sdk/react/dialog";
import { mergeProps } from "@ui-sdk/react/primitive";
import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { Button, buttonClass, type buttonVariants } from "./button";
import { popup, triggerProps, type TriggerNode } from "./overlay-base";

export function DialogTitle(props: ComponentProps<typeof Title>) {
  return <Title {...mergeProps({ className: "font-medium" }, props)} />;
}

export function DialogDescription(props: ComponentProps<typeof Description>) {
  return <Description {...mergeProps({ className: "mt-2 text-muted-foreground" }, props)} />;
}

/** The row of buttons at the foot of a dialog. */
export function DialogActions({ className, ...props }: ComponentProps<"div">) {
  return <div className={cn("mt-4 flex justify-end gap-2", className)} {...props} />;
}

/** Closes the dialog. An `action` runs first, and a Promise it returns keeps the dialog open until it settles. */
export function DialogClose({ variant = "ghost", render, ...props }: ComponentProps<typeof Close> & { variant?: keyof typeof buttonVariants }) {
  return <Close {...(render ? { render, ...props } : mergeProps({ className: buttonClass(variant) }, props))} />;
}

/** The window itself with the scrim behind it. */
export function DialogPopup(props: ComponentProps<typeof DialogContent>) {
  return (
    <>
      <DialogBackdrop />
      <DialogContent {...mergeProps({ className: cn(popup, "fixed inset-0 z-50 m-auto h-fit max-h-[calc(100dvh-32px)] w-105 max-w-[calc(100vw-32px)] overflow-y-auto p-4") }, props)} />
    </>
  );
}

export type DialogProps = Omit<ComponentProps<typeof DialogContent>, "title" | "children"> & {
  /** Leave it out to open the dialog with `open`. */
  trigger?: TriggerNode;
  /** The look of the button made from a string `trigger`. */
  variant?: keyof typeof buttonVariants;
  /** Names the dialog. Without one, pass `aria-label` or put a `DialogTitle` inside. */
  title?: React.ReactNode;
  description?: React.ReactNode;
  children?: React.ReactNode;
  open?: boolean;
  defaultOpen?: boolean;
  onOpenChange?: (open: boolean) => void;
  /** False keeps Escape and presses outside from closing it. */
  dismissible?: boolean;
};

export function Dialog({ trigger, variant, title, description, children, open, defaultOpen = false, onOpenChange, dismissible, ...props }: DialogProps) {
  const [shown, setShown] = useControllable(open, defaultOpen, onOpenChange);
  return (
    <Root open={shown} onOpenChange={(next) => setShown(next)} dismissible={dismissible}>
      {trigger !== undefined && <DialogTrigger {...triggerProps(trigger, variant)} />}
      <DialogPopup {...props}>
        {title !== undefined && <DialogTitle>{title}</DialogTitle>}
        {description !== undefined && <DialogDescription>{description}</DialogDescription>}
        {children}
      </DialogPopup>
    </Root>
  );
}

type ConfirmActionsProps = {
  confirmLabel: React.ReactNode;
  cancelLabel: React.ReactNode;
  destructive?: boolean;
  action?: () => unknown;
  errorMessage: React.ReactNode;
};

// Inside the content, which unmounts on close, so a failure is forgotten by the next time it opens.
function ConfirmActions({ confirmLabel, cancelLabel, destructive, action, errorMessage }: ConfirmActionsProps) {
  const [failed, setFailed] = useState(false);
  const run = async () => {
    setFailed(false);
    try {
      await action?.();
    } catch (error) {
      setFailed(true);
      // Passed on, so the dialog stays open.
      throw error;
    }
  };
  return (
    <>
      <p role="alert" className="text-destructive not-empty:mt-2">{failed && errorMessage}</p>
      <DialogActions>
        <DialogClose>{cancelLabel}</DialogClose>
        <DialogClose action={action && run} render={<Button variant={destructive ? "destructive" : "primary"} />}>
          {confirmLabel}
        </DialogClose>
      </DialogActions>
    </>
  );
}

export function ConfirmDialog({ confirmLabel = "Confirm", cancelLabel = "Cancel", destructive, action, errorMessage = "That didn’t work. Try again.", children, ...props }: Omit<DialogProps, "title"> & Partial<ConfirmActionsProps> & { title: React.ReactNode }) {
  return (
    <Dialog {...props}>
      {children}
      <ConfirmActions confirmLabel={confirmLabel} cancelLabel={cancelLabel} destructive={destructive} action={action} errorMessage={errorMessage} />
    </Dialog>
  );
}
