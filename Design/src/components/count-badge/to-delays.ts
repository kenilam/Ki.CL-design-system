import type { CountBadgeProps } from './spec';

type Options = Pick<CountBadgeProps, 'delay' | 'duration'> & {
  visible: boolean;
};

// The corner opens before the badge comes in, and closes after it has left, so
// the two never overlap.
const toDelays = ({ delay = 0, duration, visible }: Options) => {
  const first = `${delay}ms`;
  const second = `calc(${first} + var(--kicl-transition-duration-${duration}))`;

  return visible
    ? { badge: second, corner: first }
    : { badge: first, corner: second };
};

export { toDelays };
