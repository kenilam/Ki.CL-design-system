import React from 'react';

import * as Tb from 'react-icons/tb';

import { Notification } from 'design/components';

import type { Props } from 'design/components/notification/docs/controls';

const Preview: React.FC<Props> = ({ level, variant }) => {
  return (
    <Notification
      avatar={<Tb.TbAlertCircleFilled aria-hidden />}
      level={level}
      title='Interstellar'
      variant={variant}
    >
      No music was found in this file.
    </Notification>
  );
};

export { Preview };
