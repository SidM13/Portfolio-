import { useEffect, useState } from "react";

/**
 * Minimal hash router — GitHub Pages compatible (no server rewrites needed).
 *   #/projects/<slug>  → project detail page
 *   anything else      → home page (plain #anchors scroll to sections)
 */
export type Route = { name: "project"; slug: string } | { name: "home"; anchor: string | null };

export function parseHash(hash: string): Route {
  const m = hash.match(/^#\/projects\/([a-z0-9-]+)\/?$/i);
  if (m) return { name: "project", slug: m[1].toLowerCase() };
  const anchor = hash.startsWith("#") && hash.length > 1 && !hash.startsWith("#/") ? decodeURIComponent(hash.slice(1)) : null;
  return { name: "home", anchor };
}

export function useHashRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const onChange = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", onChange);
    return () => window.removeEventListener("hashchange", onChange);
  }, []);
  return route;
}

export const projectHref = (slug: string) => `#/projects/${slug}`;
