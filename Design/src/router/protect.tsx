import React from 'react';

// Libraries
import { Outlet } from 'react-router-dom';

// Partials
import { Guard } from './guard';
import type { RouteProps } from './route';

const protect = (children: React.ReactNode): React.ReactNode => {
  return React.Children.map(children, (child) => {
    if (!React.isValidElement<RouteProps>(child)) {
      return child;
    }

    const { children: nested, element, protectedBy } = child.props;
    const guarded = protectedBy
      ? {
          element: (
            <Guard protectedBy={protectedBy}>{element ?? <Outlet />}</Guard>
          ),
        }
      : {};

    return React.cloneElement(child, guarded, protect(nested));
  });
};

export { protect };
