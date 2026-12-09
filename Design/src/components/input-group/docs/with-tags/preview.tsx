import React from 'react';

import { Badge, InputGroup, InputGroupInput } from 'design/components';

import * as Tb from 'react-icons/tb';

import type { Props } from 'design/components/input-group/docs/controls';

const TAGS = ['Design', 'Accessibility', 'Performance', 'Release notes'];

const Preview: React.FC<Props> = (props) => {
  return (
    <InputGroup wrap>
      <Tb.TbFilter aria-hidden />
      {TAGS.map((tag) => {
        return (
          <Badge
            aria-label={`Remove ${tag}`}
            is='button'
            key={tag}
            size='small'
            type='button'
            variant='secondary'
          >
            {tag}
            <Tb.TbX aria-hidden />
          </Badge>
        );
      })}
      <InputGroupInput
        aria-label='Add a filter'
        placeholder='Add a filter'
        {...props}
      />
    </InputGroup>
  );
};

export { Preview };
