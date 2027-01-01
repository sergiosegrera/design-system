"use client";

import { useState, useSyncExternalStore } from "react";
import { cn } from "@/lib/cn";
import { Button } from "./button";

export type Consent = "accepted" | "declined";

function read(storageKey: string): Consent | null {
  try {
    const saved = localStorage.getItem(storageKey);
    return saved === "accepted" || saved === "declined" ? saved : null;
  } catch {
    // Blocked storage: ask again each visit.
    return null;
  }
}

// Only `answer` changes it from here, and that keeps its own copy.
const subscribe = () => () => {};

/** The saved answer. `null` means not asked yet, and `undefined` that it isn't read yet, so nothing flashes. */
export function useConsent(storageKey = "consent") {
  const saved = useSyncExternalStore(subscribe, () => read(storageKey), () => undefined);
  const [given, setGiven] = useState<{ storageKey: string; consent: Consent | null }>();
  const consent = given?.storageKey === storageKey ? given.consent : saved;

  const answer = (next: Consent | null) => {
    setGiven({ storageKey, consent: next });
    try {
      if (next) localStorage.setItem(storageKey, next);
      else localStorage.removeItem(storageKey);
    } catch {
      // The answer still holds until the page is closed.
    }
  };

  return [consent, answer] as const;
}

/** Saying no is as easy as saying yes: two buttons, side by side. Place it with `className`. */
export function CookieConsent({ children, onAnswer, className }: { children: React.ReactNode; onAnswer: (answer: Consent) => void; className?: string }) {
  return (
    <section
      aria-label="Cookie consent"
      className={cn("rounded-xl bg-sheet p-3 text-foreground shadow-float transition-all duration-300 ease-out starting:translate-y-2 starting:opacity-0 motion-reduce:transition-none", className)}
    >
      <p className="text-xs leading-5">{children}</p>
      <div className="mt-3 flex justify-end gap-2">
        <Button variant="ghost" size="sm" onClick={() => onAnswer("declined")}>Decline</Button>
        <Button size="sm" onClick={() => onAnswer("accepted")}>Accept</Button>
      </div>
    </section>
  );
}
