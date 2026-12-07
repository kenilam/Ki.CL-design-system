import type React from 'react';

// Libraries
import {
  Route as Origin,
  type RouteProps as OriginProps,
} from 'react-router-dom';

// Spec
import type { Props as Refusal } from 'design/status/http-status/spec';

type RouteProps = OriginProps & {
  /** Resolves with nothing to show the route, or with a 401's title and message to show in a dialog instead. */
  protectedBy?: () => Promise<Refusal | undefined>;
};

const Route: React.FunctionComponent<RouteProps> = Origin;

export { Route, type RouteProps };
