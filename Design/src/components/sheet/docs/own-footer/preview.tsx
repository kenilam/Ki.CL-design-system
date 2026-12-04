import React from 'react';

import {
  Button,
  CardTitle,
  Input,
  Layout,
  Sheet,
  SheetFooter,
  Text,
} from 'design/components';

import type { Props } from 'design/components/sheet/docs/controls';

const Preview: React.FC<Props> = (props) => {
  return (
    <>
      <Button popoverTarget='sheet-own-footer'>Open</Button>
      <Sheet
        footer={
          <SheetFooter justifyContent='stretch'>
            <Layout
              alignItems='center'
              autoFlow='column'
              frames='auto--max-content'
              gap='narrow'
            >
              <section>
                <Input aria-label='Message' placeholder='Write a message' />
                <Button
                  popoverTarget='sheet-own-footer'
                  popoverTargetAction='hide'
                >
                  Send
                </Button>
              </section>
            </Layout>
          </SheetFooter>
        }
        header={<CardTitle is='h2'>Messages</CardTitle>}
        id='sheet-own-footer'
        {...props}
      >
        <Text>No messages yet.</Text>
      </Sheet>
    </>
  );
};

export { Preview };
