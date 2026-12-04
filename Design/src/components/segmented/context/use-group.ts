import { useId } from 'react';

// Spec
import type { SegmentedProps } from 'design/components/segmented/spec';

// Partials
import { legendOf } from 'design/components/segmented/children';
import { useFit } from './use-fit';

type Props = Pick<
  SegmentedProps,
  | 'aria-label'
  | 'block'
  | 'collapse'
  | 'disabled'
  | 'placement'
  | 'variant'
>;

const useGroup = (props: Props, options: SegmentedProps['children']) => {
  const id = useId();
  const isPopover = props.collapse === 'popover';
  const { fieldsetRef, fits, optionsRef } = useFit({ isPopover, options });

  return {
    ...props,
    children: options,
    fieldsetRef,
    hasLegend: legendOf(options).legend !== null,
    id,
    isPanel: isPopover && !fits,
    isPopover,
    legendId: `${id}__legend`,
    optionsRef,
  };
};

export { useGroup };
