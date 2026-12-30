import type { ReactElement } from 'react';

import type { AnimationProps, BadgeProps } from 'design/components';

export type CountBadgeProps = Pick<
  AnimationProps,
  'delay' | 'duration' | 'easing' | 'hold' | 'in' | 'property'
> &
  Pick<BadgeProps, 'level' | 'variant'> & {
    /**
     * The button the count sits on. It has to take a `className`, for the scooped
     * corner, and its name has to say what is counted, since the count is hidden
     * from screen readers.
     */
    children: ReactElement<{ className?: string }>;
    /**
     * Nothing shows at 0, and without a count it's a plain circle. The circle fits
     * one digit.
     */
    count?: number;
  };
