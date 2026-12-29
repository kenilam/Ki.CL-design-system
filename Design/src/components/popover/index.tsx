import React from 'react';

// Spec
import type { PopoverProps } from './spec';

// Partials
import { PopoverActions } from './actions';
import { PopoverContent } from './content';
import { PopoverHint } from './hint';
import { Provider } from './context';
import { PopoverTrigger } from './trigger';

const Popover: React.FC<PopoverProps> = ({
  children,
  defaultOpen,
  inline,
  onOpenChange,
  open,
}) => {
  return (
    <Provider
      defaultOpen={defaultOpen}
      inline={inline}
      onOpenChange={onOpenChange}
      open={open}
    >
      {children}
    </Provider>
  );
};

Popover.displayName = 'Popover';

export type {
  PopoverActionsProps,
  PopoverContentProps,
  PopoverHintProps,
  PopoverPlacement,
  PopoverProps,
  PopoverTriggerProps,
  PopoverVariant,
} from './spec';

export { PopoverActions, PopoverContent, PopoverHint, PopoverTrigger, Popover };
