import { useState } from 'react';

// Partials
import type { Values } from 'design/mdx/preview/spec';

// A popover closes when the page scrolls. Its `open` prop goes off for the
// rest of the step it closed in, so the next step opens it again.
const useReopened = (props: Values, index: number, reopens: boolean) => {
  const [closedAt, setClosedAt] = useState<number | null>(null);

  if (closedAt !== null && closedAt !== index) {
    setClosedAt(null);
  }

  if (!reopens || !props.open) {
    return props;
  }

  return {
    ...props,
    onOpenChange: (open: boolean) => {
      setClosedAt(open ? null : index);
    },
    open: closedAt !== index,
  };
};

export { useReopened };
