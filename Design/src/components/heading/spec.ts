import type { PropsWithChildren, ReactElement } from 'react';

import type { PolymorphicIsProps } from 'design/components/polymorphic';
import type { Level } from 'design/components/spec';

export const HEADING_LEVELS = ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'] as const;

export type HeadingIs = (typeof HEADING_LEVELS)[number];

export const HEADING_LOOKS = [...HEADING_LEVELS, 'display'] as const;

type OwnProps<Is extends HeadingIs> = PropsWithChildren<{
  dense?: boolean;
  level?: Level;
  lookLike?: Exclude<HeadingIs, Is> | 'display';
  /**
   * A canvas or video that shows only through the letters. What's behind the
   * heading shows around them, and has to stay close to the body colour where
   * they cross it, or they can't be read.
   */
  media?: ReactElement;
}>;

export type Props = {
  [Is in HeadingIs]: Extract<
    PolymorphicIsProps<HeadingIs, OwnProps<Is>, 'h1'>,
    { is?: Is }
  >;
}[HeadingIs];
