import { useEffect, useRef } from 'react';

// Escape inside the contents takes focus back to the summary, and is marked
// as handled so nothing above, like a sheet, takes it as closing. The nearest
// details handles it, and an Escape something inside already handled, like a
// hint, is left alone.
const useEscape = () => {
  const ref = useRef<HTMLDetailsElement>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) {
      return;
    }

    const keydown = (event: KeyboardEvent) => {
      const target = event.target as Element;
      const summary = element.querySelector<HTMLElement>(':scope > summary');

      if (
        event.key !== 'Escape' ||
        event.defaultPrevented ||
        !summary ||
        summary.contains(target) ||
        target.closest('details') !== element
      ) {
        return;
      }

      event.preventDefault();
      summary.focus();
    };

    element.addEventListener('keydown', keydown);

    return () => {
      element.removeEventListener('keydown', keydown);
    };
  }, []);

  return ref;
};

export { useEscape };
