import React, { useEffect, useEffectEvent } from 'react';

// Constants
import { CLASS_NAME } from 'design/components/popover/constants';

// Context
import {
  usePopoverInterest,
  usePopoverOpen,
} from 'design/components/popover/context';

const COUNT = `${CLASS_NAME}--count`;

const useCount = (
  nodeRef: React.RefObject<HTMLElement | null>,
  counts: boolean
) => {
  const { delay, open, setOpen } = usePopoverOpen();
  const { interested } = usePopoverInterest();
  const close = useEffectEvent((event: AnimationEvent) => {
    if (event.target === event.currentTarget && event.animationName === COUNT) {
      setOpen(false);
    }
  });

  useEffect(() => {
    const node = nodeRef.current;

    if (!node) {
      return;
    }

    const ended = (event: AnimationEvent) => {
      close(event);
    };

    node.addEventListener('animationend', ended);

    return () => {
      node.removeEventListener('animationend', ended);
    };
  }, [nodeRef]);

  return counts && open && delay !== null && !interested
    ? {
        className: `${CLASS_NAME}__content--counting`,
        style: { [`--${CLASS_NAME}--delay`]: `${delay}ms` },
      }
    : null;
};

export { useCount };
