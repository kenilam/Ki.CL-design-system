import React from 'react';

import { Card, Input } from 'design/components';

import type { Props } from 'design/components/input/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <Card is='section'>
      <Input
        aria-label='Boxes'
        autoFocus
        defaultValue={12}
        min={0}
        type='number'
        unstyled
        {...props}
      />
    </Card>
  );
};

export { Preview };
