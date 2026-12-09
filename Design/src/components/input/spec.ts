import type { ComponentPropsWithoutRef } from 'react';

import type { ButtonContentProps as ContentProps } from 'design/components';
import type { FormItemFieldProps } from 'design/components/form';

export type Props = ComponentPropsWithoutRef<'input'> &
  Pick<ContentProps, 'after' | 'before'> &
  FormItemFieldProps & {
    /**
     * No box and no spin buttons, as wide as what's typed and in the colour
     * around it, for a value edited in place.
     */
    unstyled?: boolean;
  };
