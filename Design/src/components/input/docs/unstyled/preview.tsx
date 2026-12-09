import React from 'react';

import { Badge, Input } from 'design/components';

import * as Tb from 'react-icons/tb';

import type { Props } from 'design/components/input/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <Badge is='label' size='large' variant='secondary'>
      <Tb.TbPackages aria-hidden />
      <Input
        aria-label='Boxes'
        defaultValue={12}
        min={0}
        type='number'
        unstyled
        {...props}
      />
      boxes
    </Badge>
  );
};

export { Preview };
