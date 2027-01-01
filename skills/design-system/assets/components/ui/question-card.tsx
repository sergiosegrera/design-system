"use client";

import { useId, useState, type ComponentProps } from "react";
import { blurOnEscape, cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { Button } from "./button";

/** A string is both the answer and what is shown. */
export type QuestionOption = string | { value: string; label: React.ReactNode };

export type QuestionCardProps = Omit<ComponentProps<"fieldset">, "children" | "value" | "defaultValue" | "onSubmit"> & {
  question: React.ReactNode;
  options: QuestionOption[];
  /** The picked option's value, or what was typed. */
  value?: string;
  /** The first option by default. */
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /** Return a Promise to keep the card pending. */
  onSubmit?: (answer: string) => void | Promise<unknown>;
  /** Lets the person type an answer that isn't listed. */
  allowOther?: boolean;
  otherLabel?: React.ReactNode;
  backLabel?: React.ReactNode;
  submitLabel?: React.ReactNode;
  /** Names the field for a typed answer. */
  placeholder?: string;
  fill?: boolean;
};

export function QuestionCard({ question, options, value, defaultValue, onValueChange, onSubmit, allowOther = true, otherLabel = "Type instead", backLabel = "Pick instead", submitLabel = "Next", placeholder = "Your answer", fill, className, ...props }: QuestionCardProps) {
  const id = useId();
  const choices = options.map((option) => (typeof option === "string" ? { value: option, label: option } : option));
  const [answer, setAnswer] = useControllable(value, defaultValue ?? choices[0]?.value ?? "", onValueChange);
  const listed = choices.some((choice) => choice.value === answer);
  const [typing, setTyping] = useState(allowOther && answer !== "" && !listed);
  const [picked, setPicked] = useState(answer);
  // Only a press on "Type instead" takes the focus, not a card that starts with a typed answer.
  const [asked, setAsked] = useState(false);
  const [sending, setSending] = useState(false);
  const ready = answer.trim() !== "";

  const submit = () => {
    if (!ready || sending) return;
    const result = onSubmit?.(answer.trim());
    if (!(result instanceof Promise)) return;
    setSending(true);
    return result.finally(() => setSending(false));
  };

  return (
    <fieldset {...props} aria-labelledby={id} className={cn("w-full max-w-120 rounded-xl bg-muted p-3", fill && "max-w-none", className)}>
      <p id={id} className="mb-3 px-1 font-medium">{question}</p>
      {typing ? (
        <input
          autoFocus={asked}
          aria-label={placeholder}
          placeholder={placeholder}
          value={answer}
          onChange={(event) => setAnswer(event.target.value)}
          onKeyDown={(event) => {
            blurOnEscape(event);
            if (event.key !== "Enter" || event.nativeEvent.isComposing) return;
            event.preventDefault();
            // The button reports a rejection when pressed. A key has nowhere to report it.
            submit()?.catch(() => {});
          }}
          className="h-8 w-full rounded-lg bg-sheet px-2 outline-none focus-visible:outline-2 pointer-coarse:h-11 placeholder:text-muted-foreground"
        />
      ) : (
        <div className="flex flex-col gap-0.5">
          {choices.map((choice, index) => (
            <label key={choice.value} className="flex h-8 cursor-pointer items-center gap-2 rounded-lg bg-sheet px-2 has-focus-visible:outline-2 pointer-coarse:h-11">
              <input type="radio" name={id} value={choice.value} checked={answer === choice.value} onChange={() => setAnswer(choice.value)} className="sr-only" />
              <span className={cn("numeric grid size-5 place-items-center rounded-sm text-xs", answer === choice.value ? "bg-foreground text-background" : "bg-card text-muted-foreground")}>{index + 1}</span>
              {choice.label}
            </label>
          ))}
        </div>
      )}
      <div className="mt-3 flex justify-end gap-1">
        {allowOther && (
          <Button
            variant="ghost"
            size="sm"
            onClick={() => {
              if (!typing) setPicked(answer);
              setAnswer(typing ? (choices.some((choice) => choice.value === picked) ? picked : (choices[0]?.value ?? "")) : "");
              setTyping(!typing);
              setAsked(true);
            }}
          >
            {typing ? backLabel : otherLabel}
          </Button>
        )}
        <Button size="sm" disabled={!ready} onClick={submit}>
          {submitLabel}
        </Button>
      </div>
    </fieldset>
  );
}
