import React from 'react';

import { Button, Dialog, Status } from 'design/components';

import type { Props } from 'design/components/status/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <>
      <Button command='show-modal' commandfor='status-in-a-dialog'>
        Open
      </Button>
      <Dialog
        aria-label='Your session ended'
        closable={false}
        footer={
          <Button command='close' commandfor='status-in-a-dialog'>
            Try again
          </Button>
        }
        id='status-in-a-dialog'
        role='alertdialog'
      >
        <Status
          level='warning'
          message='Try again to start a new session and carry on.'
          title='Your session ended'
          {...props}
        />
      </Dialog>
    </>
  );
};

export { Preview };
