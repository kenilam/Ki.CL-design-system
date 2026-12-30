import React, { useState } from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Animation, Badge } from 'design/components';

// Hooks
import { useTranslation } from 'design/hooks';

// Spec
import type { CountBadgeProps } from './spec';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--components--count-badge';

const CountBadge: React.FunctionComponent<CountBadgeProps> = ({
  children,
  count,
  in: transitionIn = true,
  level,
  variant,
  ...animation
}) => {
  const { i18n } = useTranslation();
  const [last, setLast] = useState(count);
  const visible = transitionIn && count !== 0;

  // Leaving at 0, the badge keeps the count it had, or it would fade out as 0.
  if (visible && last !== count) {
    setLast(count);
  }

  return (
    <div
      className={classNames(
        CLASS_NAME,
        'kicl-display-inline-grid',
        'kicl-position-relative'
      )}
    >
      {React.cloneElement(children, {
        className: classNames(children.props.className, {
          'kicl-corner-scoop': visible,
        }),
      })}
      <Animation {...animation} in={visible}>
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
    </div>
  );
};

CountBadge.displayName = 'CountBadge';

export type { CountBadgeProps } from './spec';
export { CountBadge };
