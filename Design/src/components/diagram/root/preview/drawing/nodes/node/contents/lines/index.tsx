import React from 'react';

// Libraries
import classNames from 'classnames';

// Constants
import { BASE, CYLINDER_EDGE } from 'design/components/diagram/constants';

// Partials
import { useNode } from 'design/components/diagram/root/preview/drawing/nodes/node/context';

// Partials
import { Line } from './line';

// Styles
import './styles.scss';

/** HTML inside the drawing, because SVG text can't wrap in its box. */
const Lines: React.FunctionComponent = () => {
  const { h, lines, shape, title, w, x, y } = useNode();
  const edge = shape === 'cylinder' ? CYLINDER_EDGE : 0;

  return (
    <foreignObject height={h - edge} width={w} x={x} y={y + edge}>
      <span
        className={classNames(
          `${BASE}-lines`,
          'kicl-block-size-full',
          'kicl-display-grid',
          'kicl-text-align-center',
          'kicl-text-hyphenate',
          'kicl-text-wrap-balance'
        )}
      >
        <span
          className={classNames(
            `${BASE}-title`,
            'kicl-font-size',
            'kicl-font-weight-bolder'
          )}
        >
          {title}
        </span>
        {lines?.map((line) => {
          return <Line key={line} line={line} />;
        })}
      </span>
    </foreignObject>
  );
};

export { Lines };
