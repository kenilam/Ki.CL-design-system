import { useState } from 'react';

const useFocused = () => {
  const [focused, setFocused] = useState<string>();

  return { focused, setFocused };
};

export { useFocused };
