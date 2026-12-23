import React from 'react';

// Libraries
import classNames from 'classnames';

// Styles
import './styles.scss';

type Props = React.ComponentPropsWithoutRef<'figure'> & {
  caption: React.ReactNode;
};

const CLASS_NAME = 'kicl--docs--specimen';

const Specimen: React.FunctionComponent<Props> = ({
  caption,
  children,
  className,
  ...props
}) => {
  return (
    <figure className={classNames(CLASS_NAME, className)} {...props}>
      <div className={`${CLASS_NAME}__stage`}>{children}</div>
      <figcaption
        className={classNames(`${CLASS_NAME}__caption`, 'kicl-look-like-label')}
      >
        {caption}
      </figcaption>
    </figure>
  );
};

export { Specimen };
