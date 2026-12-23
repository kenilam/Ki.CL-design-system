import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import type { Plugin } from 'vite';

import { ICONS } from '../src/icons/variables.ts';

const ID = 'virtual:icon-variables.css';
const RESOLVED_ID = `\0${ID}`;

/** A CSS mask can't use a React icon, so each one becomes an SVG in a variable. */
const iconVariables = (): Plugin => {
  return {
    name: 'icon-variables',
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

export { iconVariables };
