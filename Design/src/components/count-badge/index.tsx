import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Badge } from 'design/components';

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
}) => {
  const { i18n } = useTranslation();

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
          'kicl-corner-scoop': count,
        }),
      })}
      {count ? (
        <Badge
          aria-hidden
          className={classNames(
            `${CLASS_NAME}__count`,
            'kicl-aspect-ratio-square',
            'kicl-border-radius-full',
            'kicl-font-size-smallest',
            'kicl-line-height-narrower',
            'kicl-padding-none',
            'kicl-pointer-events-none',
            'kicl-position-absolute'
          )}
        >
          {new Intl.NumberFormat(i18n.language).format(count)}
        </Badge>
      ) : null}
    </div>
  );
};

CountBadge.displayName = 'CountBadge';

export type { CountBadgeProps } from './spec';
export { CountBadge };
