import React, { isValidElement } from 'react';

import type { CardHeaderProps } from 'design/components/card';

// Components
import { SheetHeader } from 'design/components/sheet/header';

// Context
import { useSheet } from 'design/components/sheet/context';

// Hooks
import { useBlockSize } from 'design/components/sheet/root/contents/use-block-size';

const Header: React.FunctionComponent = () => {
  const { header, id } = useSheet();
  const ref = useBlockSize('header');

  if (!header) {
    return null;
  }

  // A header passed as its own SheetHeader keeps its own props; the sheet adds only what names and measures it.
  return isValidElement(header) && header.type === SheetHeader ? (
    <SheetHeader
      {...(header.props as CardHeaderProps)}
      id={`${id}--header`}
      ref={ref}
    />
  ) : (
    <SheetHeader id={`${id}--header`} ref={ref}>
      {header}
    </SheetHeader>
  );
};

export { Header };
