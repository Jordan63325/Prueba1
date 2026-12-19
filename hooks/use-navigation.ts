"use client";

import { useCallback, useSyncExternalStore } from "react";
import { usePathname, useRouter } from "next/navigation";
import {
  hrefFor,
  isHashRouting,
  routeFromHash,
  routeFromPath,
  type RouteKey,
} from "@/lib/routes";

function subscribeToHash(callback: () => void) {
  window.addEventListener("hashchange", callback);
  return () => window.removeEventListener("hashchange", callback);
}

/** Ruta activa, tanto con App Router como en modo hash. */
export function useCurrentRoute(): RouteKey {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribeToHash,
    () => window.location.hash,
    () => "",
  );
  return isHashRouting ? routeFromHash(hash) : routeFromPath(pathname ?? "/");
}

/** Navegación programática compatible con ambos modos. */
export function useNavigate() {
  const router = useRouter();
  return useCallback(
    (key: RouteKey) => {
      if (isHashRouting) {
        window.location.hash = hrefFor(key);
        window.scrollTo({ top: 0 });
      } else {
        router.push(hrefFor(key));
      }
    },
    [router],
  );
}
