import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components/layout';

// Context
import { useSegmented } from 'design/components/segmented/context';

// Scripts
import * as scroll from 'design/components/segmented/scroll';

// Partials
import { legendOf } from 'design/components/segmented/children';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--components--segmented__options';

const back = (event: React.SyntheticEvent<HTMLDivElement>) => {
  scroll.to({
    label: event.currentTarget.querySelector(':checked')?.closest('label'),
    row: event.currentTarget,
  });
};

const onBlur = (event: React.FocusEvent<HTMLDivElement>) => {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    back(event);
  }
};

const SegmentedOptions: React.FunctionComponent = () => {
  const { children, collapsed, optionsRef } = useSegmented();
  const { options } = legendOf(children);

  return (
    <Layout gap='none'>
      <div
        className={classNames(
          CLASS_NAME,
          'kicl-justify-self-stretch',
          'kicl-min-inline-size-0',
          `${CLASS_NAME}--row`,
          collapsed ? `${CLASS_NAME}--collapsed` : null,
          'kicl-padding-block-narrowest',
          'kicl-padding-inline-narrowest',
          'kicl-position-relative'
        )}
        onBlur={onBlur}
        onPointerLeave={back}
        ref={optionsRef}
      >
        {options}
      </div>
    </Layout>
  );
};

export { SegmentedOptions };
