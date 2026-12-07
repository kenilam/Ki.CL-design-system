import React from 'react';

// Constants
import { BASE } from 'design/components/diagram/constants';

// Partials
import { useNode } from 'design/components/diagram/root/preview/drawing/nodes/node/context';
import { useBoxClassName } from 'design/components/diagram/root/preview/drawing/nodes/node/shape/use-box-class-name';

const Queue: React.FunctionComponent = () => {
  const { h, w, x, y } = useNode();
  const boxClassName = useBoxClassName();

  return (
    <>
      <rect className={boxClassName} height={h} rx={8} width={w} x={x} y={y} />
      <line
        className={`${BASE}-rule`}
        x1={x + 5}
        x2={x + 5}
        y1={y}
        y2={y + h}
      />
      <line
        className={`${BASE}-rule`}
        x1={x + w - 5}
        x2={x + w - 5}
        y1={y}
        y2={y + h}
      />
    </>
  );
};

export { Queue };
