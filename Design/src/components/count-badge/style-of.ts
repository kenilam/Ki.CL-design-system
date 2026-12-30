import type React from 'react';

import type { CountBadgeProps } from './spec';

const styleOf = ({
  delay = 0,
  duration,
  easing,
}: Pick<CountBadgeProps, 'delay' | 'duration' | 'easing'>) => {
  return {
    '--kicl--components--count-badge--transition-delay': `${delay}ms`,
    '--kicl--components--count-badge--transition-duration': `var(--kicl-transition-duration-${duration})`,
    '--kicl--components--count-badge--transition-timing-function': `var(--kicl-${easing})`,
  } as React.CSSProperties;
};

export { styleOf };
