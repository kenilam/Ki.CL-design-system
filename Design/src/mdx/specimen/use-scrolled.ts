import { type RefObject, useEffect } from 'react';

const STEP = 0.5;

const useScrolled = (
  ref: RefObject<HTMLElement | null>,
  scrolls: boolean,
  playing: boolean
) => {
  useEffect(() => {
    const scroller = ref.current?.querySelector('.kicl-overflow-y-auto');

    if (!scrolls || !playing || !scroller) {
      return;
    }

    // Kept here because the browser rounds `scrollTop` on some screens.
    let top = scroller.scrollTop;

    const step = () => {
      const end = scroller.scrollHeight - scroller.clientHeight;

      top = top >= end ? 0 : top + STEP;
      scroller.scrollTop = top;
      frame = requestAnimationFrame(step);
    };

    let frame = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [playing, ref, scrolls]);
};

export { useScrolled };
