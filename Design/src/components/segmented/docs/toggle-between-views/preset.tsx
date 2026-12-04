import React from 'react';

// Partials
import { Copy } from 'design/mdx/copy';
import { Preset as Origin } from 'design/mdx/preview';

// Preview
import { Preview } from './preview';
import source from './preview.tsx?raw';

const description = <Copy id='segmented_preset_toggle_between_views' />;

const name = 'Toggle between views';

const Preset = (
  <Origin
    code={source}
    controls={{ defaultValue: ['list', 'grid', 'map'] }}
    description={description}
    label='segmented_preset_toggle_between_views_name'
    name={name}
  >
    <Preview />
  </Origin>
);

export { Preset };
