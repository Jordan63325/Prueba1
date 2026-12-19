"use client";

import { AnimatePresence, motion } from "framer-motion";
import { radialBackground } from "@/data/products";
import { cn } from "@/lib/utils";
import { useCurrentRoute } from "@/hooks/use-navigation";
import { useActiveProduct } from "@/store/showcase-store";
import { SiteFooter } from "@/components/SiteFooter";

/**
 * Contenedor general con el fondo radial dinámico (sigue al producto activo).
 * - Portada: pantalla completa sin scroll en desktop; en ultrawide se muestra
 *   como tarjeta centrada con bordes redondeados y sombra profunda.
 * - Resto de páginas: scroll natural, fondo fijo y pie de página.
 */
export function StoreShell({ children }: { children: React.ReactNode }) {
  const product = useActiveProduct();
  const route = useCurrentRoute();
  const isHome = route === "home";

  return (
    <div
      className={cn(
        "min-h-screen bg-[#0a0a0c]",
        isHome && "3xl:flex 3xl:items-center 3xl:justify-center 3xl:p-8",
      )}
    >
      <div
        className={cn(
          "relative isolate flex min-h-screen w-full flex-col text-white",
          isHome &&
            "overflow-hidden lg:h-screen 3xl:h-[calc(100vh-4rem)] 3xl:min-h-0 3xl:max-w-[1760px] 3xl:rounded-[2.5rem] 3xl:shadow-[0_50px_140px_-30px_rgba(0,0,0,0.9)] 3xl:ring-1 3xl:ring-white/10",
        )}
      >
        {/* Capas de fondo con fundido cruzado entre variantes */}
        <div aria-hidden className={cn("-z-10", isHome ? "absolute inset-0" : "fixed inset-0")}>
          <AnimatePresence initial={false}>
            <motion.div
              key={product.id}
              className="absolute inset-0"
              style={{ backgroundImage: radialBackground(product) }}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.8, ease: "easeInOut" }}
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]" />
          {!isHome && <div className="absolute inset-0 bg-black/25" />}
        </div>
        {children}
        {!isHome && <SiteFooter />}
      </div>
    </div>
  );
}
