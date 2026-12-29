"use client";

import { Progress, ProgressIndicator, ProgressTrack } from "@ui-sdk/react/progress";
import { Toast, ToastDescription, ToastRegion, ToastTitle, toast } from "@ui-sdk/react/toast";
import { Info, LoaderCircle } from "lucide-react";

export function Note({ children }: { children: React.ReactNode }) {
  return (
    <div role="note" className="flex items-start gap-2 rounded-xl bg-muted p-3">
      <Info aria-hidden className="mt-0.5 size-4 text-muted-foreground" />
      <div>{children}</div>
    </div>
  );
}

export { toast };

export function Toaster() {
  return (
    <ToastRegion>
      {() => (
        <Toast className="w-80 rounded-xl bg-popover p-3 text-foreground shadow-float">
          <ToastTitle className="font-medium" />
          <ToastDescription className="text-muted-foreground" />
        </Toast>
      )}
    </ToastRegion>
  );
}

export function Spinner({ label = "Loading" }: { label?: string }) {
  return <LoaderCircle role="status" aria-label={label} className="size-4 animate-spin" />;
}

export function ProgressBar({ value, label, color = "foreground" }: { value: number; label: string; color?: string }) {
  return (
    <Progress value={value} aria-label={label} className="w-full">
      <ProgressTrack className="h-1 overflow-hidden rounded-full bg-border">
        <ProgressIndicator className="h-full" style={{ background: `var(--${color})` }} />
      </ProgressTrack>
    </Progress>
  );
}

export function Skeleton({ className }: { className?: string }) {
  return <div aria-hidden className={`animate-pulse rounded-lg bg-card ${className}`} />;
}

export function Empty({ title, detail }: { title: string; detail: string }) {
  return (
    <div className="flex w-full flex-col items-center py-10 text-center">
      <p className="font-medium">{title}</p>
      <p className="text-xs text-muted-foreground">{detail}</p>
    </div>
  );
}
