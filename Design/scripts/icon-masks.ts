import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Plugin } from 'vite';

import { ICONS } from '../src/icons/masks/constants.ts';

const ID = 'virtual:icon-masks.css';
const RESOLVED_ID = `\0${ID}`;

/** A CSS mask can't use a React icon, so each one becomes an SVG in a variable. */
const iconMasks = (): Plugin => {
  return {
    name: 'icon-masks',
    resolveId(id) {
      return id === ID ? RESOLVED_ID : null;
    },
    load(id) {
      if (id !== RESOLVED_ID) {
        return null;
      }

      const properties = Object.entries(ICONS).map(([name, Icon]) => {
        const svg = encodeURIComponent(
          renderToStaticMarkup(createElement(Icon))
        );

        return `--kicl-icon-${name}: url("data:image/svg+xml,${svg}");`;
      });

      return `:root {${properties.join('')}}`;
    },
  };
};

export { iconMasks };
