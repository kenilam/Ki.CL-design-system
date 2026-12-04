import React from 'react';

// Partials
import { Copy } from 'design/mdx/copy';
import { Preset as Origin } from 'design/mdx/preview';

import { COLLAPSE_CONTROLS } from 'design/components/segmented/docs/controls';

// Preview
import { Preview } from './preview';
import source from './preview.tsx?raw';

const description = <Copy id='segmented_preset_long_scroll' />;

const name = 'Long scroll';

const Preset = (
  <Origin
    code={source}
    controls={COLLAPSE_CONTROLS}
    description={description}
    label='segmented_preset_long_scroll_name'
    name={name}
  >
    <Preview />
  </Origin>
);

export { Preset };
