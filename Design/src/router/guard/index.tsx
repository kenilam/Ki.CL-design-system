import React, { type PropsWithChildren } from 'react';

// Components
import { Spinner } from 'design/components';

// Spec
import type { RouteProps } from 'design/router/route';

// Partials
import { Refused } from './refused';
import { useCheck } from './use-check';

const Guard: React.FunctionComponent<
  PropsWithChildren<Required<Pick<RouteProps, 'protectedBy'>>>
> = ({ children, protectedBy }) => {
  const { check, onRetry } = useCheck({ protectedBy });

  if (check.state === 'checking') {
    return <Spinner in />;
  }

  return (
    <>
      {children}
      {check.state === 'refused' ? (
        <Refused {...check.refusal} onRetry={onRetry} />
      ) : null}
    </>
  );
};

export { Guard };
