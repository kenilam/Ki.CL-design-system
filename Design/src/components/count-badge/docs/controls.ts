import type { CountBadge } from 'design/components';
import { BADGE_VARIANTS } from 'design/components/badge/spec';
import { LEVELS } from 'design/components/spec';
import type { Controlled, ControlsSpec } from 'design/mdx/preview';

export const CONTROLS = {
  variant: { options: BADGE_VARIANTS, default: 'primary' },
  level: { options: LEVELS, default: 'neutral' },
  in: { options: 'boolean', default: true, live: true },
} satisfies ControlsSpec;

export type Props = Controlled<typeof CountBadge, keyof typeof CONTROLS>;
