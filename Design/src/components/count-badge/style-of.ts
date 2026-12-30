import type React from 'react';

import type { CountBadgeProps } from './spec';

type Options = Pick<CountBadgeProps, 'duration' | 'easing'> & {
  delay: string;
};

const styleOf = ({ delay, duration, easing }: Options) => {
  return {
    '--kicl--components--count-badge--transition-delay': delay,
    '--kicl--components--count-badge--transition-duration': `var(--kicl-transition-duration-${duration})`,
    '--kicl--components--count-badge--transition-timing-function': `var(--kicl-${easing})`,
  } as React.CSSProperties;
};

export { styleOf };
