import React, { PropsWithChildren } from 'react';

// Libraries
import {
  Link,
  LinkProps,
  NavLink,
  NavLinkProps,
  Navigate,
  NavigateProps,
  Outlet,
  PathMatch,
  RouterProvider,
  ScrollRestoration,
  ScrollRestorationProps,
  createBrowserRouter,
  createRoutesFromElements,
  isRouteErrorResponse,
  redirect,
  resolvePath,
  useLocation,
  useMatch,
  useMatches,
  useNavigate,
  useParams,
  useRouteError,
  useRoutes,
  useSearchParams,
} from 'react-router-dom';

// Hooks
import { useCloseOnNavigate } from './use-close-on-navigate';

// Partials
import { protect } from './protect';
import { Route, type RouteProps } from './route';
import { Routes } from './routes';

const Router: React.FunctionComponent<PropsWithChildren> = ({ children }) => {
  const router = createBrowserRouter(
    createRoutesFromElements(protect(children))
  );

  return (
    <>
      <RouterProvider router={router} />
    </>
  );
};

export {
  Link,
  NavLink,
  Navigate,
  Outlet,
  Route,
  Routes,
  ScrollRestoration,
  isRouteErrorResponse,
  redirect,
  resolvePath,
  useCloseOnNavigate,
  useLocation,
  useMatch,
  useMatches,
  useNavigate,
  useParams,
  useRouteError,
  useRoutes,
  useSearchParams,
  Router,
  type LinkProps,
  type NavLinkProps,
  type NavigateProps,
  type PathMatch,
  type RouteProps,
  type ScrollRestorationProps,
};
