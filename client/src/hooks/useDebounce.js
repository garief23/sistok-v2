import { useEffect, useState } from "react";

// Delays updating the returned value until `value` stops changing for `delay` ms.
// Used for search inputs so we don't fire an API call on every keystroke.
export default function useDebounce(value, delay = 400) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer);
  }, [value, delay]);

  return debounced;
}
