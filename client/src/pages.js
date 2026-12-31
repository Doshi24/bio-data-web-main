import { lazy } from 'react';

const loaders = {
  '/': () => import('./Hero'),
  '/about': () => import('./About'),
  '/family': () => import('./Family'),
};

export const Hero = lazy(loaders['/']);
export const About = lazy(loaders['/about']);
export const Family = lazy(loaders['/family']);
export const NotFound = lazy(() => import('./NotFound'));

// Start downloading a page as soon as the visitor points at or touches its link.
export const preload = (to) => loaders[to.split('#')[0]]?.().catch(() => {});
