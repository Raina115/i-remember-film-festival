import { useEffect, useState } from "react";

/**
 * Tiny hash router. Hash routing keeps the site fully static (it is built as a
 * single index.html) and works from any sub-path or from file://.
 *
 *   #/                      Level 01 — Homepage (Editorial Cover — recommended)
 *   #/collection            Level 02 — Circular film exhibition
 *   #/film/<slug>           Level 03 — Individual film page
 *
 *   Studio routes (not part of the three public levels, not linked from the nav):
 *   #/prototypes            Homepage concept comparison
 *   #/prototype/a|b         Homepage prototypes
 *   #/assets                Asset checklist (shows which images / trailer files are found)
 */
export type Route =
  | { name: "home" }
  | { name: "collection" }
  | { name: "film"; slug: string }
  | { name: "prototypes" }
  | { name: "proto"; which: "a" | "b" }
  | { name: "assets" };

export function parseHash(hash: string): Route {
  const p = hash.replace(/^#\/?/, "").split("?")[0].split("/").filter(Boolean);
  if (p[0] === "collection") return { name: "collection" };
  if (p[0] === "film" && p[1]) return { name: "film", slug: p[1] };
  if (p[0] === "prototypes") return { name: "prototypes" };
  if (p[0] === "prototype" && (p[1] === "a" || p[1] === "b")) return { name: "proto", which: p[1] };
  if (p[0] === "assets") return { name: "assets" };
  return { name: "home" };
}

export function useRoute(): Route {
  const [route, setRoute] = useState<Route>(() => parseHash(window.location.hash));
  useEffect(() => {
    const on = () => setRoute(parseHash(window.location.hash));
    window.addEventListener("hashchange", on);
    return () => window.removeEventListener("hashchange", on);
  }, []);
  return route;
}

export const go = (path: string) => {
  window.location.hash = path;
};
