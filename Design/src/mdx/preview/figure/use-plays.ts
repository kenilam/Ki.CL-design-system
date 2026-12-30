import { useEffect } from 'react';

// Hooks
import { useInView, useResponsive } from 'design/hooks';

// Partials
import { usePreviewContext } from 'design/mdx/preview/context';

const PACE = 2400;

// Only in view, since the output below changes height with each turn and would
// move the page under someone reading it.
const usePlays = () => {
  const { playing, turn } = usePreviewContext();
  const { prefersReducedMotion } = useResponsive();
  const { inView, ref } = useInView<HTMLElement>();
  const plays = playing && inView && !prefersReducedMotion;

  useEffect(() => {
    if (!plays) {
      return;
    }

    const timeout = setTimeout(turn, PACE);

    return () => {
      clearTimeout(timeout);
    };
  }, [plays, turn]);

  return ref;
};

export { usePlays };
