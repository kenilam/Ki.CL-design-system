import React from 'react';

// Constants
import { BASE, CYLINDER_EDGE } from 'design/components/diagram/constants';

// Partials
import { useNode } from 'design/components/diagram/root/preview/drawing/nodes/node/context';
import { useBoxClassName } from 'design/components/diagram/root/preview/drawing/nodes/node/shape/use-box-class-name';

const Cylinder: React.FunctionComponent = () => {
  const { h, w, x, y } = useNode();
  const boxClassName = useBoxClassName();
  const e = CYLINDER_EDGE;

  return (
    <>
      <path
        className={boxClassName}
        d={`M ${x} ${y + e} A ${w / 2} ${e} 0 0 1 ${x + w} ${y + e} V ${y + h - e} A ${w / 2} ${e} 0 0 1 ${x} ${y + h - e} Z`}
      />
      <path
        className={`${BASE}-rule`}
        d={`M ${x} ${y + e} A ${w / 2} ${e} 0 0 0 ${x + w} ${y + e}`}
        fill='none'
      />
    </>
  );
};

export { Cylinder };
