import React from 'react';

// Libraries
import classNames from 'classnames';

// Spec
import type { CountBadgeProps } from './spec';

// Constants
import { CLASS_NAME } from './constants';

// Partials
import { Count } from './count';
import { styleOf } from './style-of';

// Styles
import './styles.scss';

const CountBadge: React.FunctionComponent<CountBadgeProps> = ({
  children,
  delay,
  duration = 'fast',
  easing = 'ease-sharp-in-out',
  in: transitionIn = true,
  property = 'zoom-in',
  ...props
}) => {
  const visible = transitionIn && props.count !== 0;

  return (
    <div
      className={classNames(
        CLASS_NAME,
        { [`${CLASS_NAME}--in`]: visible },
        'kicl-display-inline-grid',
        'kicl-position-relative'
      )}
      style={styleOf({ delay, duration, easing })}
    >
      {React.cloneElement(children, {
        className: classNames(children.props.className, 'kicl-corner-scoop'),
      })}
      <Count
        {...props}
        delay={delay}
        duration={duration}
        easing={easing}
        in={visible}
        property={property}
      />
    </div>
  );
};

CountBadge.displayName = 'CountBadge';

export type { CountBadgeProps } from './spec';
export { CountBadge };
