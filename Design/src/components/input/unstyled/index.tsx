import React from 'react';

// Partials
import { Control, type Props } from 'design/components/input/control';
import { Fixed } from './fixed';

const VERSIONS = {
  true: Control,
  false: Fixed,
};

const Unstyled: React.FunctionComponent<Props> = (props) => {
  const Version = VERSIONS[String(CSS.supports('field-sizing', 'content'))];

  return <Version {...props} />;
};

export { Unstyled };
