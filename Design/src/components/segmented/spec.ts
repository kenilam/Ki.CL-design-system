import type React from 'react';

import type { PopoverPlacement, PopoverVariant } from 'design/components';

export type SegmentedProps = Omit<
  React.ComponentPropsWithoutRef<'fieldset'>,
  'onChange' | 'defaultValue'
> & {
  /** Takes a button's corner instead of the rounder one. */
  block?: boolean;
  value?: string;
  defaultValue?: string;
  /** `pointer` is false when the arrow keys made the choice. */
  onValueChange?: (value: string, details: { pointer: boolean }) => void;
  name?: string;
} & (
    | {
        /**
         * What the options do once they no longer fit on one row: `scroll`
         * scrolls the row sideways, `popover` shows only the choice and opens
         * the rest in a popover. Until then they share the row.
         */
        collapse?: 'scroll';
        collapsed?: boolean;
        placement?: never;
        variant?: never;
      }
    | {
        collapse: 'popover';
        collapsed?: boolean;
        placement?: PopoverPlacement;
        variant?: PopoverVariant;
      }
  );

export type SegmentedItemProps = Omit<
  React.ComponentPropsWithoutRef<'input'>,
  'checked' | 'defaultChecked' | 'name' | 'type' | 'value'
> & {
  value: string;
};
