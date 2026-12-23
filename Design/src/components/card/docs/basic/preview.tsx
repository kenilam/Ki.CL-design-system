import React from 'react';

import { Card, CardTitle, Text } from 'design/components';

import type { Props } from 'design/components/card/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <Card is='article' size={4} {...props}>
      <CardTitle is='h3'>Daylight</CardTitle>
      <Text>Where it’s day and where it’s night on Earth right now.</Text>
    </Card>
  );
};

export { Preview };
