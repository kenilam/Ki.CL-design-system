import React from 'react';

// Partials
import { Copy } from 'design/mdx/copy';
import { Preset as Origin } from 'design/mdx/preview';

// Controls
import { TITLE_CONTROLS } from 'design/components/status/docs/controls';

// Preview
import { Preview } from './preview';
import source from './preview.tsx?raw';

const description = <Copy id='status_preset_in_a_dialog' />;

const name = 'In a dialog';

const Preset = (
  <Origin
    code={source}
    controls={TITLE_CONTROLS}
    description={description}
    label='status_preset_in_a_dialog_name'
    name={name}
  >
    <Preview />
  </Origin>
);

export { Preset };
