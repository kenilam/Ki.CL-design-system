import { useEffect, useEffectEvent, useState } from 'react';

// Spec
import type { Props as Refusal } from 'design/status/http-status/spec';
import type { RouteProps } from 'design/router/route';

type Check =
  | { state: 'checking' }
  | { state: 'passed' }
  | { state: 'refused'; refusal: Refusal };

const useCheck = ({
  protectedBy,
}: Required<Pick<RouteProps, 'protectedBy'>>) => {
  const [attempt, setAttempt] = useState(0);
  const [check, setCheck] = useState<Check>({ state: 'checking' });
  const run = useEffectEvent(() => {
    return protectedBy();
  });

  useEffect(() => {
    let current = true;

    run().then(
      (refusal) => {
        if (!current) {
          return;
        }

        setCheck(refusal ? { state: 'refused', refusal } : { state: 'passed' });
      },
      (error: unknown) => {
        if (!current) {
          return;
        }

        setCheck(() => {
          throw error;
        });
      }
    );

    return () => {
      current = false;
    };
  }, [attempt]);

  return {
    check,
    onRetry: () => {
      setCheck({ state: 'checking' });
      setAttempt((one) => {
        return one + 1;
      });
    },
  };
};

export { useCheck };
