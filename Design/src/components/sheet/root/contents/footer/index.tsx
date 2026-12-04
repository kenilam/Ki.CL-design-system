import React, { isValidElement } from 'react';

import type { CardFooterProps } from 'design/components/card';

// Components
import { SheetFooter } from 'design/components/sheet/footer';

// Context
import { useSheet } from 'design/components/sheet/context';

// Hooks
import { useBlockSize } from 'design/components/sheet/root/contents/use-block-size';

const Footer: React.FunctionComponent = () => {
  const { footer } = useSheet();
  const ref = useBlockSize('footer');

  if (!footer) {
    return null;
  }

  // A footer passed as its own SheetFooter keeps its own props, its alignment among them; anything else sits at the end.
  return isValidElement(footer) && footer.type === SheetFooter ? (
    <SheetFooter {...(footer.props as CardFooterProps)} ref={ref} />
  ) : (
    <SheetFooter justifyContent='end' ref={ref}>
      {footer}
    </SheetFooter>
  );
};

export { Footer };
