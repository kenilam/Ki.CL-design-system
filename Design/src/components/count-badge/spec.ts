import type { ReactElement } from 'react';

export type CountBadgeProps = {
  /**
   * The button the count sits on. It has to take a `className`, for the scooped
   * corner, and its name has to say what is counted, since the count is hidden
   * from screen readers.
   */
  children: ReactElement<{ className?: string }>;
  /** Nothing shows at 0. The circle fits one digit. */
  count: number;
};
