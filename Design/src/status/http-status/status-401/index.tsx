import React from 'react';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import { Button, Status } from 'design/components';
import type { ButtonProps } from 'design/components';

// Copy
import { useCopy } from 'design/locales/use-copy';

// Spec
import type { Props } from 'design/status/http-status/spec';

const Status401: React.FunctionComponent<
  Props & { onRetry: ButtonProps['onClick'] }
> = ({ message, onRetry, title }) => {
  const t = useCopy();

  return (
    <>
      <Status
        level='warning'
        message={message}
        title={title ?? t('title_401')}
      />
      <Button
        before={<Tb.TbRefresh aria-hidden />}
        level='confirm'
        onClick={onRetry}
        size='small'
        variant='secondary'
      >
        {t('action_retry')}
      </Button>
    </>
  );
};

export { Status401 };
