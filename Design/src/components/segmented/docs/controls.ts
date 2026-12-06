import type { Segmented } from 'design/components';
import { POPOVER_PLACEMENTS, POPOVER_VARIANTS } from 'design/components';
import type { Controlled, ControlsSpec } from 'design/mdx/preview';

export const CONTROLS = {
  block: { options: 'boolean', live: true },
  disabled: { options: 'boolean', live: true },
} satisfies ControlsSpec;

const POPOVER = { collapse: 'popover' };

export const COLLAPSE_CONTROLS = {
  collapse: { options: ['scroll', 'popover'], default: 'scroll', live: true },
  collapsed: { options: 'boolean', when: POPOVER, live: true },
  placement: { options: POPOVER_PLACEMENTS, when: POPOVER, live: true },
  variant: {
    options: POPOVER_VARIANTS,
    default: 'primary',
    when: POPOVER,
    live: true,
  },
} satisfies ControlsSpec;

export type Props = Controlled<
  typeof Segmented,
  keyof typeof CONTROLS | 'defaultValue'
>;
