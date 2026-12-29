import React from 'react';

// Libraries
import classNames from 'classnames';

// Spec
import type { PopoverActionsProps } from 'design/components/popover/spec';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME as POPOVER } from 'design/components/popover/constants';

const PopoverActions: React.FunctionComponent<PopoverActionsProps> = ({
  className,
  ...rest
}) => {
  return (
    <div className={classNames(`${POPOVER}__actions`, className)} {...rest} />
  );
};

PopoverActions.displayName = 'PopoverActions';

export { PopoverActions };
