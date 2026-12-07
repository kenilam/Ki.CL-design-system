import React from 'react';

// Components
import { Dialog } from 'design/components';

// Copy
import { useCopy } from 'design/locales/use-copy';

// Status
import { Status401 } from 'design/status';

const Refused: React.FunctionComponent<
  React.ComponentProps<typeof Status401>
> = (props) => {
  const t = useCopy();

  return (
    <Dialog
      aria-label={t('title_401')}
      closable={false}
      open
      role='alertdialog'
    >
      <Status401 {...props} />
    </Dialog>
  );
};

export { Refused };
