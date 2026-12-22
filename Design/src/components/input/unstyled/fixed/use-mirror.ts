import { useState } from 'react';

import type { Props } from 'design/components/input/control';

const useMirror = ({
  defaultValue = '',
  onInput,
  placeholder = '',
  value,
}: Props) => {
  const [typed, setTyped] = useState(String(defaultValue));

  const input: NonNullable<Props['onInput']> = (event) => {
    setTyped(event.currentTarget.value);
    onInput?.(event);
  };

  return {
    control: { onInput: input },
    text: String(value ?? typed) || placeholder,
  };
};

export { useMirror };
