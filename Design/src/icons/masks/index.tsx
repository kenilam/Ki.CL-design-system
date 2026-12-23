import React, { useState } from 'react';
import { createPortal } from 'react-dom';

// Partials
import { Mask } from './mask';

// Constants
import { ICONS } from './constants';

const Masks: React.FunctionComponent = () => {
  const [properties, setProperties] = useState('');

  const readIcons = (icons: HTMLDivElement | null) => {
    if (!icons) {
      return;
    }

    setProperties(
      Array.from(icons.querySelectorAll('svg'))
        .map((child) => {
          const { id } = child.dataset;
          const svg = encodeURIComponent(child.outerHTML);

          return `--kicl-icon-${id}: url('data:image/svg+xml,${svg}');`;
        })
        .join('')
    );
  };

  if (properties) {
    return createPortal(
      <style data-component='icons' data-scope='masks'>
        {`:root {${properties}}`}
      </style>,
      globalThis.document.head
    );
  }

  return (
    <div hidden ref={readIcons}>
      {(Object.keys(ICONS) as (keyof typeof ICONS)[]).map((name) => {
        return <Mask id={name} key={name} />;
      })}
    </div>
  );
};

export { Masks };
