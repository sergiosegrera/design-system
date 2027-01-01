import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export type MessageBubbleProps = ComponentProps<"div"> & { from?: "me" | "them"; reaction?: React.ReactNode };

export function MessageBubble({ from = "them", reaction, className, children, ...props }: MessageBubbleProps) {
  return (
    <div {...props} className={cn("flex", from === "me" && "justify-end", className)}>
      <div className={cn("relative max-w-80 rounded-xl px-3 py-2", from === "me" ? "bg-card" : "bg-muted", Boolean(reaction) && "mb-4")}>
        {children}
        {reaction && <span className="absolute -bottom-4 left-2 rounded-full bg-popover px-2 text-xs leading-6 shadow-float">{reaction}</span>}
      </div>
    </div>
  );
}
