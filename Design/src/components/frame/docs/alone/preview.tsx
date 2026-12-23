import React from 'react';

import { Frame, Heading, Text } from 'design/components';

import type { Props } from 'design/components/frame/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <Frame {...props}>
      <section className='kicl-padding'>
        <Heading is='h2'>Experiments</Heading>
        <Text>Things I made to learn how something works.</Text>
      </section>
    </Frame>
  );
};

export { Preview };
