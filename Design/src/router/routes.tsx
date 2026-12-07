import React from 'react';

// Libraries
import { Routes as Origin, type RoutesProps } from 'react-router-dom';

// Partials
import { protect } from './protect';

const Routes: React.FunctionComponent<RoutesProps> = ({
  children,
  location,
}) => {
  return <Origin location={location}>{protect(children)}</Origin>;
};

export { Routes };
