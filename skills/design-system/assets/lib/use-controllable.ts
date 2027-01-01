import { useState } from "react";

/**
 * State the app may own. Pass `value` to control it, or leave it out and the component keeps its own,
 * starting from `defaultValue`. `onChange` hears every change either way.
 */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(defaultValue);
  const set = (next: T) => {
    if (value === undefined) setOwn(next);
    onChange?.(next);
  };
  return [value === undefined ? own : value, set] as const;
}
