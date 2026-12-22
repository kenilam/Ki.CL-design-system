import React from 'react';

// Libraries
import classNames from 'classnames';

// Styles
import './styles.scss';

// Constants
import { CLASS_NAME } from 'design/components/input/constants';

// Partials
import { Control, type Props } from 'design/components/input/control';
import { useMirror } from './use-mirror';

const Fixed: React.FunctionComponent<Props> = (props) => {
  const mirror = useMirror(props);

  return (
    <span
      className={classNames(`${CLASS_NAME}__sizer`, 'kicl-display-inline-grid')}
    >
      <span
        aria-hidden
        className={classNames(`${CLASS_NAME}__mirror`, 'kicl-font-size-small')}
      >
        {mirror.text}
      </span>
      <Control {...props} {...mirror.control} />
    </span>
  );
};

export { Fixed };
