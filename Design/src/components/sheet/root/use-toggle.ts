import React, { useEffect, useRef } from 'react';

// Spec
import type { SheetProps } from 'design/components/sheet/spec';

type Options = Pick<SheetProps, 'defaultOpen' | 'onOpenChange'>;

const openerOf = (element: HTMLElement) => {
  return Array.from(
    document.querySelectorAll<HTMLButtonElement>('button[popovertarget]')
  ).find((button) => {
    return button.popoverTargetElement === element && !element.contains(button);
  });
};

const useToggle = (
  node: React.RefObject<HTMLElement | null>,
  { defaultOpen = false, onOpenChange }: Options
) => {
  const report = useRef(onOpenChange);
  const initial = useRef(defaultOpen);

  useEffect(() => {
    report.current = onOpenChange;
  }, [onOpenChange]);

  useEffect(() => {
    const element = node.current;

    if (!element) {
      return;
    }

    let previous: HTMLElement | null = null;
    let restore = false;

    const beforeToggle = (event: Event) => {
      const active = document.activeElement as HTMLElement | null;

      if ((event as ToggleEvent).newState === 'open') {
        previous = active;

        return;
      }

      restore =
        element.contains(active) &&
        (initial.current || !element.matches(':modal'));
    };

    const toggle = (event: Event) => {
      const open = (event as ToggleEvent).newState === 'open';

      report.current?.(open);

      if (open) {
        return;
      }

      const target = initial.current ? openerOf(element) : previous;

      initial.current = false;
      previous = null;

      if (!restore) {
        return;
      }

      restore = false;
      target?.focus({ preventScroll: true });
    };

    element.addEventListener('beforetoggle', beforeToggle);
    element.addEventListener('toggle', toggle);

    return () => {
      element.removeEventListener('beforetoggle', beforeToggle);
      element.removeEventListener('toggle', toggle);
    };
  }, [node]);
};

export { useToggle };
