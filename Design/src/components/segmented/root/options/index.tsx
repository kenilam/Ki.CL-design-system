import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import { Layout } from 'design/components/layout';

// Context
import { useSegmented } from 'design/components/segmented/context';

// Partials
import { legendOf } from 'design/components/segmented/children';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--components--segmented__options';

const back = (event: React.SyntheticEvent<HTMLDivElement>) => {
  event.currentTarget
    .querySelector(':checked')
    ?.closest('label')
    ?.scrollIntoView({ block: 'nearest', inline: 'nearest' });
};

const onBlur = (event: React.FocusEvent<HTMLDivElement>) => {
  if (!event.currentTarget.contains(event.relatedTarget)) {
    back(event);
  }
};

const SegmentedOptions: React.FunctionComponent = () => {
  const { children, collapsed, isPanel, optionsRef } = useSegmented();
  const { options } = legendOf(children);

  return (
    <Layout gap='none'>
      <div
        className={classNames(
          CLASS_NAME,
          'kicl-justify-self-stretch',
          'kicl-min-inline-size-0',
          isPanel ? null : `${CLASS_NAME}--row`,
          collapsed && !isPanel ? `${CLASS_NAME}--collapsed` : null,
          isPanel ? null : 'kicl-padding-block-narrowest',
          isPanel ? null : 'kicl-padding-inline-narrowest',
          'kicl-position-relative'
        )}
        onBlur={isPanel ? undefined : onBlur}
        onPointerLeave={isPanel ? undefined : back}
        ref={optionsRef}
      >
        {options}
      </div>
    </Layout>
  );
};

export { SegmentedOptions };
