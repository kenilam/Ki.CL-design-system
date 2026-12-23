// Partials
import type { ControlsSpec, Values } from 'design/mdx/preview/spec';
import { choicesOf } from './choices';
import type { State } from './states';

const PACE = { choice: 2400, typing: 120 };

export type Step = { pace: number; props: Values; state?: State };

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

  const choices = choicesOf(spec);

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

export { stepsOf };
