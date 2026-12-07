import React from 'react';

// Partials
import { useNode } from 'design/components/diagram/root/preview/drawing/nodes/node/context';
import { useBoxClassName } from 'design/components/diagram/root/preview/drawing/nodes/node/shape/use-box-class-name';

const Rect: React.FunctionComponent = () => {
  const { h, w, x, y } = useNode();
  const boxClassName = useBoxClassName();

  return (
    <rect className={boxClassName} height={h} rx={8} width={w} x={x} y={y} />
  );
};

export { Rect };
