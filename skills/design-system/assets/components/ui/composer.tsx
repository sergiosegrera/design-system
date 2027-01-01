"use client";

import { ArrowUp, Plus, Square } from "lucide-react";
import { useRef, useLayoutEffect, useState, type ComponentProps } from "react";
import { blurOnEscape, cn } from "@/lib/cn";
import { useControllable } from "@/lib/use-controllable";
import { Button } from "./button";

/** `ref` and the other props go to the textarea. `className` goes to the box around it. */
export type ComposerProps = Omit<ComponentProps<"textarea">, "value" | "defaultValue" | "children"> & {
  value?: string;
  defaultValue?: string;
  onValueChange?: (value: string) => void;
  /**
   * The field clears as the message is sent. Return a Promise to keep Send pending. If it rejects,
   * the text comes back, unless something new has been typed.
   */
  onSend?: (text: string) => void | Promise<unknown>;
  /** A reply is on its way. Nothing can be sent, and Send becomes Stop when `onStop` is given. */
  busy?: boolean;
  onStop?: () => void | Promise<unknown>;
  /** What the Attach button does. */
  onAttach?: () => void | Promise<unknown>;
  /** Replaces the Attach button, which shows when `onAttach` is given. Pass null to remove it. */
  leading?: React.ReactNode;
  /** More controls, before Send. */
  trailing?: React.ReactNode;
  fill?: boolean;
};

// The field and its hidden copy share these, so the copy is exactly as tall as the text.
const text = "col-start-1 row-start-1 max-h-40 min-w-0 py-1 leading-5 break-words whitespace-pre-wrap pointer-coarse:py-2";
// Keeps the controls at the bottom as the text grows, and centred on a single line.
const actions = "flex shrink-0 items-center gap-1 pointer-coarse:mb-1";

export function Composer({ value, defaultValue = "", onValueChange, onSend, busy, onStop, onAttach, leading, trailing, fill, className, placeholder = "Ask anything...", onChange, onKeyDown, disabled, ...props }: ComposerProps) {
  const [message, setMessage] = useControllable(value, defaultValue, onValueChange);
  const [sending, setSending] = useState(false);
  const latest = useRef(message);
  useLayoutEffect(() => {
    latest.current = message;
  });

  const send = () => {
    const trimmed = message.trim();
    if (!onSend || !trimmed || busy || sending || disabled) return;
    const result = onSend(trimmed);
    latest.current = "";
    setMessage("");
    if (!(result instanceof Promise)) return;
    setSending(true);
    result
      .catch(() => {
        if (latest.current === "") setMessage(message);
      })
      .finally(() => setSending(false));
  };

  const before =
    leading === undefined ? (
      onAttach && (
        <Button variant="ghost" size="icon-sm" aria-label="Attach" disabled={disabled} onClick={onAttach}>
          <Plus className="size-4" />
        </Button>
      )
    ) : (
      leading
    );

  return (
    <form
      className={cn("flex w-full max-w-120 items-end gap-2 rounded-xl bg-muted p-2", fill && "max-w-none", className)}
      onSubmit={(event) => {
        event.preventDefault();
        send();
      }}
    >
      {before && <div className={actions}>{before}</div>}
      <div className="grid min-w-0 flex-1 grid-cols-1 first:pl-1">
        <textarea
          aria-label="Message"
          enterKeyHint="send"
          {...props}
          rows={1}
          disabled={disabled}
          placeholder={placeholder}
          value={message}
          onChange={(event) => {
            onChange?.(event);
            setMessage(event.target.value);
          }}
          onKeyDown={(event) => {
            onKeyDown?.(event);
            blurOnEscape(event);
            // Enter while composing picks a candidate, and an open menu takes it for itself. Safari reports 229.
            const composing = event.nativeEvent.isComposing || event.nativeEvent.keyCode === 229;
            if (event.key !== "Enter" || event.shiftKey || event.defaultPrevented || composing || event.currentTarget.getAttribute("aria-expanded") === "true") return;
            event.preventDefault();
            send();
          }}
          className={cn(text, "resize-none overflow-y-auto bg-transparent outline-none [scrollbar-width:none] placeholder:text-muted-foreground")}
        />
        <div aria-hidden className={cn(text, "invisible overflow-hidden")}>{`${message} `}</div>
      </div>
      <div className={actions}>
        {trailing}
        {/* The keys keep a press on Stop from turning into a press on Send. */}
        {busy && onStop ? (
          <Button key="stop" size="icon-sm" aria-label="Stop" onClick={onStop}>
            <Square className="size-3 fill-current" />
          </Button>
        ) : (
          <Button key="send" type="submit" size="icon-sm" aria-label="Send" loading={sending} disabled={busy || disabled}>
            <ArrowUp className="size-4" />
          </Button>
        )}
      </div>
    </form>
  );
}
