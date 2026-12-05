import { useSyncExternalStore } from 'react';


export type Route = { page: 'home' } | { page: 'project'; id: string };

export const homeHref = '#/';
export const projectHref = (id: string) => `#/projects/${encodeURIComponent(id)}`;

function parse(hash: string): Route {
  const m = /^#\/projects\/([^/]+)\/?$/.exec(hash);
  if (!m) return { page: 'home' };
  try {
    return { page: 'project', id: decodeURIComponent(m[1]) };
  } catch {
    return { page: 'project', id: m[1] };
  }
}

function subscribe(onChange: () => void) {
  window.addEventListener('hashchange', onChange);
  return () => window.removeEventListener('hashchange', onChange);
}

export function useRoute(): Route {
  const hash = useSyncExternalStore(subscribe, () => window.location.hash);
  return parse(hash);
}
