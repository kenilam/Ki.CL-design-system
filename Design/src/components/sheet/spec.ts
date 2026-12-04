import type { ComponentPropsWithoutRef, ReactNode } from 'react';

import type { CardProps } from 'design/components';
import type { ColumnSpan, Side } from 'design/components/spec';

/** `size` is a column count and applies only at an inline side; at a block side it spans the page. A `header` or `footer` passed as its own `SheetHeader` or `SheetFooter` keeps its props, such as `justifyContent`; anything else is wrapped in one, a footer at the end. */
export type SheetProps = ComponentPropsWithoutRef<'dialog'> &
  Pick<CardProps, 'level' | 'variant'> & {
    closable?: boolean;
    defaultOpen?: boolean;
    footer?: ReactNode;
    header?: ReactNode;
    modal?: boolean;
    onOpenChange?: (open: boolean) => void;
    side?: Side;
    size?: ColumnSpan;
  };
