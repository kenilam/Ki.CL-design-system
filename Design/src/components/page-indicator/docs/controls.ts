import type { PageIndicator } from 'design/components';
import type { Controlled, ControlsSpec } from 'design/mdx/preview';

export const CONTROLS = {
  current: { options: ['intro', 'work', 'contact'], default: 'intro' },
} satisfies ControlsSpec;

export type Props = Controlled<typeof PageIndicator, keyof typeof CONTROLS>;
