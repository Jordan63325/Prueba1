"use client";

import { AnimatePresence, motion } from "framer-motion";
import { radialBackground } from "@/data/products";
import { useActiveProduct } from "@/store/showcase-store";

/**
 * Contenedor a pantalla completa con el fondo radial dinámico.
 * En pantallas ultrawide se muestra como una tarjeta centrada con bordes
 * redondeados y sombra profunda.
 */
export function StoreShell({ children }: { children: React.ReactNode }) {
  const product = useActiveProduct();

  return (
    <div className="min-h-screen bg-[#0a0a0c] 3xl:flex 3xl:items-center 3xl:justify-center 3xl:p-8">
      <div className="relative isolate flex min-h-screen w-full flex-col overflow-hidden text-white lg:h-screen 3xl:h-[calc(100vh-4rem)] 3xl:min-h-0 3xl:max-w-[1760px] 3xl:rounded-[2.5rem] 3xl:shadow-[0_50px_140px_-30px_rgba(0,0,0,0.9)] 3xl:ring-1 3xl:ring-white/10">
        {/* Capas de fondo con fundido cruzado entre variantes */}
        <AnimatePresence initial={false}>
          <motion.div
            key={product.id}
            aria-hidden
            className="absolute inset-0 -z-10"
            style={{ backgroundImage: radialBackground(product) }}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeInOut" }}
          />
        </AnimatePresence>
        {/* Viñeta y grano sutil para profundidad */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_center,transparent_40%,rgba(0,0,0,0.35)_100%)]"
        />
        {children}
      </div>
    </div>
  );
}
