import { useCallback, useState } from "react";

/**
 * State the app may own. Pass `value` to control it, or leave it out and the component keeps its own,
 * starting from `defaultValue`. `onChange` hears every change either way.
 */
export function useControllable<T>(value: T | undefined, defaultValue: T, onChange?: (next: T) => void) {
  const [own, setOwn] = useState(defaultValue);
  const controlled = value !== undefined;
  // The same function between renders while `onChange` is, so an effect can depend on it.
  const set = useCallback(
    (next: T) => {
      if (!controlled) setOwn(next);
      onChange?.(next);
    },
    [controlled, onChange],
  );
  return [value === undefined ? own : value, set] as const;
}
