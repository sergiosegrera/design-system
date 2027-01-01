import type { ComponentProps } from "react";
import { cn } from "@/lib/cn";

export function TypingIndicator({ className, ...props }: ComponentProps<"div">) {
  return (
    <div role="status" aria-label="Typing" {...props} className={cn("inline-flex h-9 items-center gap-1 rounded-xl bg-muted px-3", className)}>
      {[0, 150, 300].map((delay) => (
        <span key={delay} className="size-1.5 animate-pulse rounded-full bg-muted-foreground" style={{ animationDelay: `${delay}ms` }} />
      ))}
    </div>
  );
}
