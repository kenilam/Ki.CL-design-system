import React from 'react';

// Partials
import { useNode } from 'design/components/diagram/root/preview/drawing/nodes/node/context';
import { Cylinder } from './cylinder';
import { Queue } from './queue';
import { Rect } from './rect';

// Styles
import './styles.scss';

const SHAPES = {
  cylinder: <Cylinder />,
  queue: <Queue />,
  rect: <Rect />,
};

const NodeShape: React.FunctionComponent = () => {
  const { shape = 'rect' } = useNode();

  return SHAPES[shape];
};

export { NodeShape };
