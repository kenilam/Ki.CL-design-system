import type { Popover, PopoverContent, PopoverHint } from 'design/components';
import type { Controlled, ControlsSpec } from 'design/mdx/preview';
import {
  POPOVER_PLACEMENTS,
  POPOVER_VARIANTS,
} from 'design/components/popover/spec';
import { GAPS } from 'design/components/spec';

export const CONTROLS = {
  open: 'boolean',
  offset: {
    options: GAPS,
    default: 'narrow',
  },
  placement: {
    options: POPOVER_PLACEMENTS,
    default: 'block-end-start',
  },
  variant: {
    options: POPOVER_VARIANTS,
    default: 'primary',
  },
} satisfies ControlsSpec;

export const HINT_CONTROLS = {
  open: {
    options: [false, true, 3000],
    default: false,
  },
  placement: {
    options: POPOVER_PLACEMENTS,
    default: 'block-start-center',
  },
  variant: null,
};

export type Props = Controlled<typeof Popover, 'open'> &
  Controlled<typeof PopoverContent, 'offset' | 'placement' | 'variant'>;

export type HintProps = Controlled<typeof Popover, 'open'> &
  Controlled<typeof PopoverHint, 'offset' | 'placement'>;
