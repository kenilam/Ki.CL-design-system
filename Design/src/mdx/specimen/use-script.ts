import { useEffect, useState } from 'react';

// Partials
import {
  type ControlsSpec,
  type Values,
  controlOf,
} from 'design/mdx/preview/spec';
import type { State } from './states';

const PACE = { choice: 2400, typing: 120 };

// `modal` would cover the whole page, `open` is held through the other steps,
// and `is` changes the element, not the look.
const SKIPPED = ['is', 'modal', 'open'];

type Step = { pace: number; props: Values; state?: State };

const REST: Step = { pace: PACE.choice, props: {} };

export type Script = {
  /** Shows the example's dialog in place, where opening it would cover the page. */
  opens?: boolean;
  /** Presses the example's checkboxes, radios or toggle buttons in turn. */
  presses?: boolean;
  /** Typed into the example's field a letter at a time, then taken out. */
  typed?: string;
};

const stepsOf = (
  spec: ControlsSpec,
  { opens, presses, typed = '' }: Script
) => {
  const typing: Values[] = [...typed].map((_, index) => {
    return { value: typed.slice(0, index + 1) };
  });

  const opened: Values = 'open' in spec ? { open: true } : {};

  const options = Object.entries(spec).flatMap(([name, entry]) => {
    const control = controlOf(entry);
    const options =
      control.options === 'boolean'
        ? [!control.default]
        : control.options.filter((option) => {
            return option !== control.default;
          });

    return SKIPPED.includes(name)
      ? []
      : options.map((option) => {
          return { ...opened, ...control.when, [name]: option };
        });
  });

  const choices = 'open' in spec ? [opened, ...options] : options;

  const keys = [...typing, ...typing.slice(0, -1).reverse()].map(
    (props): Step => {
      return { pace: PACE.typing, props, state: 'focus' };
    }
  );

  const hover: Step = { ...REST, state: 'hover' };
  const focus: Step = { ...REST, state: 'focus' };
  const open: Step = { ...REST, state: 'open' };
  const press: Step = { ...REST, state: 'press' };
  const still = presses ? press : REST;

  return opens
    ? [
        REST,
        open,
        ...choices.map((props) => {
          return { ...open, props };
        }),
      ]
    : [
        still,
        ...(presses ? [press, press] : []),
        ...choices.map((props) => {
          return { ...still, props };
        }),
        still,
        hover,
        still,
        ...(keys.length ? keys : [focus]),
      ];
};

const useScript = (spec: ControlsSpec, playing: boolean, script: Script) => {
  const [steps] = useState(() => {
    return stepsOf(spec, script);
  });
  const [index, setIndex] = useState(0);

  useEffect(() => {
    if (!playing) {
      return;
    }

    const timeout = setTimeout(() => {
      setIndex((index + 1) % steps.length);
    }, steps[index].pace);

    return () => {
      clearTimeout(timeout);
    };
  }, [index, playing, steps]);

  return { index, ...steps[index] };
};

export { useScript };
