import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import {
  Popover,
  PopoverHint,
  PopoverTrigger,
  usePopoverTrigger,
} from 'design/components';

type Props = {
  children: React.ReactElement<{ className?: string }>;
  className?: string;
  label?: string;
};

// A button with no text is named by a hint. One that's already a popover's
// trigger adds the hint to that popover. A `Layout` around it sets `className`.
const Named: React.FunctionComponent<Props> = ({
  children,
  className,
  label,
}) => {
  const trigger = usePopoverTrigger();
  const element = React.cloneElement(children, {
    className: classNames(className, children.props.className),
  });

  if (!label) {
    return element;
  }

  const hint = <PopoverHint aria-hidden>{label}</PopoverHint>;

  if (trigger) {
    return (
      <>
        {element}
        {hint}
      </>
    );
  }

  return (
    <Popover inline>
      <PopoverTrigger asChild>{element}</PopoverTrigger>
      {hint}
    </Popover>
  );
};

export { Named };
