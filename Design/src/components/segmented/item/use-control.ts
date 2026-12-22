import type React from 'react';

// Spec
import type { SegmentedItemProps } from 'design/components/segmented/spec';

// Context
import { useChoice, useSegmented } from 'design/components/segmented/context';

// Scripts
import * as scroll from 'design/components/segmented/scroll';

type Props = Pick<
  SegmentedItemProps,
  'onChange' | 'onKeyDown' | 'onPointerDown' | 'value'
>;

const useControl = ({ onChange, onKeyDown, onPointerDown, value }: Props) => {
  const { id, optionsRef } = useSegmented();
  const choice = useChoice();
  const controlled = choice.value !== undefined;

  return {
    checked: controlled ? choice.value === value : undefined,
    defaultChecked: controlled ? undefined : choice.chosen === value,
    name: choice.name ?? id,
    onChange: (event: React.ChangeEvent<HTMLInputElement>) => {
      onChange?.(event);
      choice.onValueChange(value);

      scroll.to({
        label: event.currentTarget.parentElement,
        row: optionsRef.current,
      });
    },
    onKeyDown: (event: React.KeyboardEvent<HTMLInputElement>) => {
      choice.onPress(false);
      onKeyDown?.(event);
    },
    onPointerDown: (event: React.PointerEvent<HTMLInputElement>) => {
      choice.onPress(true);
      onPointerDown?.(event);
    },
  };
};

export { useControl };
