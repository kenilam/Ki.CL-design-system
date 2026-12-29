import React from 'react';

import {
  Button,
  Checkbox,
  Layout,
  List,
  ListItem,
  Popover,
  PopoverActions,
  PopoverContent,
  PopoverTrigger,
} from 'design/components';

import type { Props } from 'design/components/popover/docs/controls';

const Preview: React.FC<Props> = ({ offset, placement, variant, ...props }) => {
  return (
    <Popover {...props}>
      <PopoverTrigger asChild>
        <Button variant='secondary'>Columns</Button>
      </PopoverTrigger>
      <PopoverContent offset={offset} placement={placement} variant={variant}>
        <List gap='narrower'>
          {['Name', 'Owner', 'Status', 'Due date'].map((column) => {
            return (
              <ListItem key={column}>
                <Checkbox defaultChecked>{column}</Checkbox>
              </ListItem>
            );
          })}
        </List>
        <Layout autoFlow='column' frames='1fr--1fr' gap='narrower'>
          <PopoverActions>
            <Button justifyContent='center' size='small'>
              Apply
            </Button>
            <Button justifyContent='center' size='small' variant='secondary'>
              Reset
            </Button>
          </PopoverActions>
        </Layout>
      </PopoverContent>
    </Popover>
  );
};

export { Preview };
