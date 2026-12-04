import type React from 'react';
import { useEffect, useLayoutEffect, useRef, useState } from 'react';

type Props = { isPopover: boolean; options: React.ReactNode };

// The row isn't drawn while the popover shows, so the control keeps how far it ran past its parent and tries the row again once the parent has grown by that much or the options' words change.
const useFit = ({ isPopover, options }: Props) => {
  const [fits, setFits] = useState(true);
  const fieldsetRef = useRef<HTMLFieldSetElement>(null);
  const optionsRef = useRef<HTMLDivElement>(null);
  const shortRef = useRef({ by: 0, parent: 0, text: '' });

  const measure = () => {
    const row = optionsRef.current;
    const parent = fieldsetRef.current?.parentElement;

    if (!row || !parent) {
      return;
    }

    const by = row.scrollWidth - row.clientWidth;

    if (by <= 0) {
      return;
    }

    shortRef.current = {
      by,
      parent: parent.clientWidth,
      text: row.textContent ?? '',
    };
    setFits(false);
  };

  useLayoutEffect(() => {
    const text = optionsRef.current?.textContent;

    if (!isPopover || text === undefined) {
      return;
    }

    if (fits) {
      measure();

      return;
    }

    if (text !== shortRef.current.text) {
      setFits(true);
    }
  }, [fits, isPopover, options]);

  useEffect(() => {
    const row = optionsRef.current;
    const parent = fieldsetRef.current?.parentElement;

    if (!isPopover || !row || !parent) {
      return;
    }

    const observer = new ResizeObserver(() => {
      if (fits) {
        measure();

        return;
      }

      if (parent.clientWidth >= shortRef.current.parent + shortRef.current.by) {
        setFits(true);
      }
    });

    observer.observe(fits ? row : parent);

    return () => {
      observer.disconnect();
    };
  }, [fits, isPopover]);

  return { fieldsetRef, fits, optionsRef };
};

export { useFit };
