import React from 'react';

import { PageIndicator } from 'design/components';

import type { Props } from 'design/components/page-indicator/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <PageIndicator
      aria-label='Pages'
      current='intro'
      pages={[
        { id: 'intro', label: 'Introduction' },
        { id: 'work', label: 'Work' },
        { id: 'contact', label: 'Contact' },
      ]}
      {...props}
    />
  );
};

export { Preview };
