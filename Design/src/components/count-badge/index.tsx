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
import { toDelays } from './to-delays';

// Styles
import './styles.scss';

const CountBadge: React.FunctionComponent<CountBadgeProps> = ({
  children,
  delay,
  duration = 'fast',
  easing = 'ease-sharp-in-out',
  in: transitionIn = true,
  ...props
}) => {
  const visible = transitionIn && props.count !== 0;
  const delays = toDelays({ delay, duration, visible });

  return (
    <div
      className={classNames(
        CLASS_NAME,
        { [`${CLASS_NAME}--in`]: visible },
        'kicl-display-inline-grid',
        'kicl-position-relative'
      )}
      style={styleOf({ delay: delays.corner, duration, easing })}
    >
      {React.cloneElement(children, {
        className: classNames(children.props.className, 'kicl-corner-scoop'),
      })}
      <Count
        {...props}
        delay={delays.badge}
        duration={duration}
        easing={easing}
        in={visible}
      />
    </div>
  );
};

CountBadge.displayName = 'CountBadge';

export type { CountBadgeProps } from './spec';
export { CountBadge };
