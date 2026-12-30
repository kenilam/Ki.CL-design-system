import React, { useState } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animation, Badge } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Spec
import type { CountBadgeProps } from 'design/components/count-badge/spec';

// Constants
import { CLASS_NAME } from 'design/components/count-badge/constants';

type Props = Omit<CountBadgeProps, 'children' | 'delay'> & { delay: string };

const Count: React.FunctionComponent<Props> = ({
  count,
  in: transitionIn,
  level,
  variant,
  ...animation
}) => {
  const { i18n } = useTranslation();
  const [last, setLast] = useState(count);

  // Leaving at 0, the badge keeps the count it had, or it would fade out as 0.
  if (transitionIn && last !== count) {
    setLast(count);
  }

  return (
    <Animation {...animation} in={transitionIn}>
      <Badge
        aria-hidden
        className={classNames(
          `${CLASS_NAME}__count`,
          'kicl-aspect-ratio-square',
          'kicl-border-radius-full',
          'kicl-font-size-smallest',
          'kicl-line-height-narrowest',
          'kicl-padding-none',
          'kicl-pointer-events-none',
          'kicl-position-absolute'
        )}
        level={level}
        variant={variant}
      >
        {last === undefined
          ? null
          : new Intl.NumberFormat(i18n.language).format(last)}
      </Badge>
    </Animation>
  );
};

export { Count };
