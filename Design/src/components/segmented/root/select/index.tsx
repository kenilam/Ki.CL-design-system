import React from 'react';

// Libraries
import classNames from 'classnames';

// Components
import {
  Select,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from 'design/components/select';

// Spec
import type { SegmentedItemProps } from 'design/components/segmented/spec';

// Context
import { useChoice, useSegmented } from 'design/components/segmented/context';

// Partials
import { legendOf } from 'design/components/segmented/children';

// Styles
import './styles.scss';

const CLASS_NAME = 'kicl--components--segmented__select';

const SegmentedSelect: React.FunctionComponent = () => {
  const {
    'aria-label': label,
    children,
    hasLegend,
    legendId,
    placement,
    variant = 'primary',
  } = useSegmented();
  const { chosen, name, onPress, onValueChange, value } = useChoice();
  const { options } = legendOf(children);

  return (
    <Select
      aria-label={hasLegend ? undefined : label}
      aria-labelledby={hasLegend ? legendId : undefined}
      className={classNames(
        CLASS_NAME,
        `${CLASS_NAME}--variant--${variant}`,
        'kicl-justify-self-start',
        'kicl-min-block-size-field',
        'kicl-text-transform-uppercase'
      )}
      defaultValue={value === undefined ? chosen : undefined}
      name={name}
      onKeyDown={() => {
        onPress(false);
      }}
      onPointerDown={() => {
        onPress(true);
      }}
      onValueChange={onValueChange}
      placement={placement}
      value={value}
    >
      <SelectTrigger className='kicl-text-transform-uppercase'>
        <SelectValue className={`${CLASS_NAME}__value`} />
      </SelectTrigger>
      {options
        .filter(React.isValidElement<SegmentedItemProps>)
        .map((option) => {
          return (
            <SelectItem
              aria-label={option.props['aria-label']}
              className={classNames(`${CLASS_NAME}__item`, 'kicl-line-height')}
              disabled={option.props.disabled}
              key={option.key}
              value={option.props.value}
            >
              {option.props.children}
            </SelectItem>
          );
        })}
    </Select>
  );
};

export { SegmentedSelect };
