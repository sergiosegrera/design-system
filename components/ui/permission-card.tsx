"use client";

import { Terminal } from "lucide-react";
import { useState, type ComponentProps } from "react";
import { cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { Button, type buttonVariants } from "./button";

export type PermissionAction = {
  /** What `onAnswer` receives. */
  value: string;
  label: React.ReactNode;
  /** Shown once this is the answer. The label by default. */
  done?: React.ReactNode;
  /** By default the last action is primary and the rest are ghost. */
  variant?: keyof typeof buttonVariants;
};

const defaultActions: PermissionAction[] = [
  { value: "deny", label: "Deny", done: "Denied" },
  { value: "always", label: "Always allow", done: "Always allowed" },
  { value: "once", label: "Allow once", done: "Allowed once" },
];

export type PermissionCardProps = Omit<ComponentProps<"div">, "children"> & {
  question: React.ReactNode;
  command?: React.ReactNode;
  /** What is about to change, shown above the actions. */
  children?: React.ReactNode;
  actions?: PermissionAction[];
  /** The chosen action's value. Pass null for a controlled card that has no answer yet. */
  answer?: string | null;
  defaultAnswer?: string | null;
  /** Return a Promise to keep the card pending. If it rejects, the card stays unanswered. */
  onAnswer?: (answer: string) => void | Promise<unknown>;
  fill?: boolean;
};

export function PermissionCard({ question, command, children, actions = defaultActions, answer, defaultAnswer = null, onAnswer, fill, className, ...props }: PermissionCardProps) {
  const [chosen, setChosen] = useControllable<string | null>(answer, defaultAnswer);
  const [pending, setPending] = useState<string>();
  const choose = (value: string) => {
    if (pending !== undefined) return;
    const result = onAnswer?.(value);
    if (!(result instanceof Promise)) return setChosen(value);
    setPending(value);
    return result.then(() => setChosen(value)).finally(() => setPending(undefined));
  };
  const done = actions.find((action) => action.value === chosen);
  return (
    <div {...props} className={cn("w-full max-w-120 rounded-xl bg-muted p-3", fill && "max-w-none", className)}>
      <p className="flex items-center gap-2 font-medium">
        <Terminal aria-hidden className="size-4 text-muted-foreground" />
        {question}
      </p>
      {command && <pre className="mt-3 overflow-x-auto rounded-lg bg-sheet px-3 py-2 font-mono text-xs">{command}</pre>}
      {children && <div className="mt-3">{children}</div>}
      <div className="mt-3 flex min-h-7 flex-wrap items-center justify-end gap-1">
        {chosen !== null ? (
          <p role="status" className="text-xs text-muted-foreground">{done ? (done.done ?? done.label) : chosen}</p>
        ) : (
          actions.map((action, index) => (
            <Button
              key={action.value}
              variant={action.variant ?? (index === actions.length - 1 ? "primary" : "ghost")}
              size="sm"
              disabled={pending !== undefined && pending !== action.value}
              onClick={() => choose(action.value)}
            >
              {action.label}
            </Button>
          ))
        )}
      </div>
    </div>
  );
}
