import { useEffect, useState } from 'react';

/**
 * Debounce a value by given delay.
 * Useful for search inputs to avoid triggering requests on every keystroke.
 */
export function useDebounce<T>(value: T, delay = 500): T {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const handler = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(handler);
  }, [value, delay]);

  return debounced;
}
