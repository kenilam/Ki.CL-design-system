import React from 'react';

// Libraries
import classNames from 'classnames';

// Icons
import * as Tb from 'react-icons/tb';

// Components
import {
  Button,
  Popover,
  PopoverContent,
  PopoverTrigger,
} from 'design/components';

// Copy
import { useCopy } from 'design/locales/use-copy';

// Partials
import { Sidebar } from 'design/docs/components/sidebar';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--docs--components--menu';

const MenuPopover: React.FunctionComponent = () => {
  const t = useCopy();

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button
          aria-label={t('docs_components_open')}
          block
          size='small'
          variant='secondary'
        >
          <Tb.TbMenu2 aria-hidden />
        </Button>
      </PopoverTrigger>
      <PopoverContent
        className={classNames(CLASS_NAME, 'kicl-inline-size-xxl')}
        offset='wide'
        placement='inline-start-start'
        style={
          {
            '--kicl--components--popover--fallbacks':
              '--kicl--components--popover--block-end--start, --kicl--components--popover--block-end--start--fit',
            '--kicl--components--popover--fallback-offset':
              'var(--kicl-gutter-narrow)',
          } as React.CSSProperties
        }
      >
        <Sidebar />
      </PopoverContent>
    </Popover>
  );
};

export { MenuPopover };
