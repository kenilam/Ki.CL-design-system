import React from 'react';
import * as Tb from 'react-icons/tb';

import { Button, CountBadge } from 'design/components';

const Preview: React.FC = () => {
  return (
    <CountBadge count={3}>
      <Button aria-label='Filter, 3 applied'>
        <Tb.TbFilter />
      </Button>
    </CountBadge>
  );
};

export { Preview };
