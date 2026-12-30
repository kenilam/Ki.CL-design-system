import React from 'react';
import * as Tb from 'react-icons/tb';

import { Button, CountBadge } from 'design/components';

import type { Props } from 'design/components/count-badge/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <CountBadge count={3} {...props}>
      <Button aria-label='Filter, 3 applied'>
        <Tb.TbFilter />
      </Button>
    </CountBadge>
  );
};

export { Preview };
