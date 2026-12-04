import React from 'react';

// Partials
import { Copy } from 'design/mdx/copy';
import { Preset as Origin } from 'design/mdx/preview';

// Preview
import { Preview } from './preview';
import source from './preview.tsx?raw';

const description = <Copy id='sheet_preset_own_footer' />;

const name = 'Own footer';

const Preset = (
  <Origin
    code={source}
    description={description}
    label='sheet_preset_own_footer_name'
    name={name}
  >
    <Preview />
  </Origin>
);

export { Preset };
