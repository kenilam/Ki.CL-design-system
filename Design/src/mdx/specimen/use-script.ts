import { useEffect, useState } from 'react';

// Partials
import type { ControlsSpec } from 'design/mdx/preview/spec';
import { type Script, stepsOf } from './steps';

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
