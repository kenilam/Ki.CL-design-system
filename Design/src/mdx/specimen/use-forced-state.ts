import { useEffect, useRef } from 'react';

// Partials
import { type State, STATES, mirrorStates } from './states';

const PRESSED =
  'input[type="checkbox"], input[type="radio"], button[aria-pressed]';

// Coprime with a month's days, so a calendar's picks move around the grid.
const STRIDE = 5;

const OPENED = { newState: 'open', oldState: 'closed' };

const CLOSED = { newState: 'closed', oldState: 'open' };

const TARGET = 'a, button, input, select, summary, textarea, [tabindex]';

const useForcedState = (state: State | undefined, index: number) => {
  const ref = useRef<HTMLDivElement>(null);
  const presses = useRef(0);

  useEffect(() => {
    if (state !== 'press') {
      return;
    }

    const inputs = ref.current?.querySelectorAll<HTMLElement>(PRESSED);

    presses.current += STRIDE;
    inputs?.[presses.current % inputs.length]?.click();
  }, [index, state]);

  useEffect(() => {
    if (!state || state === 'press') {
      return;
    }

    // The attribute and its events, not `show()`, which closes every popover on
    // the page.
    if (state === 'open') {
      const dialog = ref.current?.querySelector('dialog');

      dialog?.dispatchEvent(new ToggleEvent('beforetoggle', OPENED));
      dialog?.setAttribute('open', '');
      dialog?.dispatchEvent(new ToggleEvent('toggle', OPENED));

      return () => {
        dialog?.removeAttribute('open');
        dialog?.dispatchEvent(new ToggleEvent('toggle', CLOSED));
      };
    }

    const target = ref.current?.querySelector(TARGET);

    mirrorStates();
    target?.classList.add(STATES[state]);

    return () => {
      target?.classList.remove(STATES[state]);
    };
  }, [state]);

  return ref;
};

export { useForcedState };
