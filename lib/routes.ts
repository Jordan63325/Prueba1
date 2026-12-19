export type RouteKey = "home" | "products" | "about" | "contact";

export interface Route {
  key: RouteKey;
  label: string;
  path: string;
  hash: string;
}

export const routes: readonly Route[] = [
  { key: "home", label: "PUFFER JACKET", path: "/", hash: "#home" },
  { key: "products", label: "ALL PRODUCTS", path: "/products", hash: "#products" },
  { key: "about", label: "ABOUT US", path: "/about", hash: "#about" },
  { key: "contact", label: "CONTACT", path: "/contact", hash: "#contact" },
];

/**
 * Modo de rutas por hash (#products, #about…) para exportar la web como una
 * única página estática (vista previa). Se activa con NEXT_PUBLIC_HASH_ROUTING=1.
 * En el modo normal se usan las rutas del App Router (/products, /about…).
 */
export const isHashRouting = process.env.NEXT_PUBLIC_HASH_ROUTING === "1";

export function routeByKey(key: RouteKey): Route {
  return routes.find((r) => r.key === key) ?? routes[0];
}

export function hrefFor(key: RouteKey): string {
  const route = routeByKey(key);
  return isHashRouting ? route.hash : route.path;
}

export function routeFromPath(pathname: string): RouteKey {
  const match = routes.find((r) => r.path !== "/" && pathname.startsWith(r.path));
  return match?.key ?? "home";
}

export function routeFromHash(hash: string): RouteKey {
  return routes.find((r) => r.hash === hash)?.key ?? "home";
}
