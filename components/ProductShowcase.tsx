"use client";

import { useEffect } from "react";
import Image from "next/image";
import { AnimatePresence, motion, type Variants } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { SizeSelector } from "@/components/SizeSelector";
import { SocialLinks } from "@/components/SocialLinks";
import {
  discountPercent,
  featuredProducts,
  radialBackground,
  SIZE_GUIDE,
  SIZE_SCALE,
} from "@/data/products";
import { formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { nextIndexOf, useShowcaseStore, type Direction } from "@/store/showcase-store";

const imageVariants: Variants = {
  enter: (direction: Direction) => ({ x: direction * 140, opacity: 0, scale: 0.85 }),
  center: {
    x: 0,
    opacity: 1,
    scale: 1,
    transition: {
      x: { type: "spring", stiffness: 260, damping: 30 },
      scale: { type: "spring", stiffness: 260, damping: 26 },
      opacity: { duration: 0.35, ease: "easeOut" },
    },
  },
  exit: (direction: Direction) => ({
    x: direction * -140,
    opacity: 0,
    scale: 0.85,
    transition: { duration: 0.35, ease: "easeIn" },
  }),
};

const fadeSwap: Variants = {
  enter: { opacity: 0, y: 10 },
  center: { opacity: 1, y: 0, transition: { duration: 0.35, ease: "easeOut" } },
  exit: { opacity: 0, y: -10, transition: { duration: 0.2, ease: "easeIn" } },
};

export function ProductShowcase() {
  const activeIndex = useShowcaseStore((s) => s.activeIndex);
  const direction = useShowcaseStore((s) => s.direction);
  const selectedSize = useShowcaseStore((s) => s.selectedSize);
  const next = useShowcaseStore((s) => s.next);
  const prev = useShowcaseStore((s) => s.prev);
  const selectSize = useShowcaseStore((s) => s.selectSize);
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setOpen);
  const cartOpen = useCartStore((s) => s.isOpen);

  const product = featuredProducts[activeIndex];
  const nextProduct = featuredProducts[nextIndexOf(activeIndex)];

  // Navegación con teclado (desactivada con el carrito abierto o al escribir)
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (cartOpen || event.defaultPrevented || event.altKey || event.metaKey || event.ctrlKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        next();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        prev();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cartOpen, next, prev]);

  const handleGetTheLook = () => {
    addItem(product, selectedSize);
    setCartOpen(true);
  };

  const discount = discountPercent(product);

  const navButtons = (
    <>
      <Button variant="glass" size="icon" onClick={prev} aria-label="Previous product">
        <ChevronLeft className="size-5" />
      </Button>
      <Button variant="glass" size="icon" onClick={next} aria-label="Next product">
        <ChevronRight className="size-5" />
      </Button>
    </>
  );

  return (
    <main
      id="showcase"
      aria-roledescription="carousel"
      aria-label="Featured puffer jackets"
      className="relative z-10 flex min-h-0 flex-1 flex-col px-5 pt-6 pb-6 sm:px-8 lg:px-12 lg:pt-2 lg:pb-8"
    >
      <p className="sr-only" aria-live="polite">
        {`${product.colorName} ${product.name}, ${formatPrice(product.price)}`}
      </p>

      <div className="flex flex-col gap-7 lg:grid lg:min-h-0 lg:flex-1 lg:grid-cols-[1fr_1.35fr_1fr] lg:items-center lg:gap-6">
        {/* ── Columna izquierda ── */}
        <div className="contents lg:flex lg:flex-col lg:items-start lg:gap-7">
          <div className="hidden items-center gap-3 lg:flex lg:order-none">{navButtons}</div>

          <h1 className="order-5 text-4xl leading-tight font-bold tracking-tight lg:order-none lg:text-5xl xl:text-6xl">
            <span className="block whitespace-nowrap">Stand out</span>
            <span className="block whitespace-nowrap">Without trying</span>
          </h1>

          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={product.id}
              variants={fadeSwap}
              initial="enter"
              animate="center"
              exit="exit"
              className="order-6 max-w-sm text-sm leading-relaxed text-white/80 lg:order-none"
            >
              {product.description}
            </motion.p>
          </AnimatePresence>

          <div className="order-4 lg:order-none">
            <Button size="lg" onClick={handleGetTheLook} className="group w-full sm:w-auto">
              Get the look
              <ChevronRight className="transition-transform group-hover:translate-x-0.5" />
            </Button>
          </div>
        </div>

        {/* ── Columna central: imagen ── */}
        <div className="order-1 flex flex-col items-center lg:order-none lg:h-full lg:justify-center">
          <div className="relative h-[46vh] w-full max-w-md sm:h-[54vh] lg:h-[76%] lg:max-w-none">
            <AnimatePresence initial={false} custom={direction}>
              <motion.div
                key={product.id}
                custom={direction}
                variants={imageVariants}
                initial="enter"
                animate="center"
                exit="exit"
                className="absolute inset-0"
              >
                {/* La prenda crece o se reduce según la talla elegida */}
                <motion.div
                  className="relative h-full w-full"
                  initial={false}
                  animate={{ scale: SIZE_SCALE[selectedSize] }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                >
                <motion.div
                  className="relative h-full w-full"
                  animate={{ y: [0, -14, 0] }}
                  transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut" }}
                >
                  <Image
                    src={product.image}
                    alt={`${product.colorName} ${product.name}`}
                    fill
                    priority={activeIndex === 0}
                    sizes="(min-width: 1024px) 40vw, 90vw"
                    className="object-contain drop-shadow-2xl"
                  />
                </motion.div>
                </motion.div>
              </motion.div>
            </AnimatePresence>

            {/* Flechas sobre la imagen en móvil/tablet */}
            <div className="pointer-events-none absolute inset-x-0 top-1/2 flex -translate-y-1/2 justify-between lg:hidden">
              <div className="pointer-events-auto contents">{navButtons}</div>
            </div>
          </div>

          <p className="mt-4 text-center text-sm font-light tracking-wide text-white/90">
            &ldquo;Confidence, wrapped in warmth&rdquo;
          </p>
        </div>

        {/* ── Columna derecha ── */}
        <div className="contents lg:flex lg:flex-col lg:items-end lg:gap-10 lg:text-right">
          <div className="order-3 lg:order-none">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={product.id}
                variants={fadeSwap}
                initial="enter"
                animate="center"
                exit="exit"
                className="flex items-baseline gap-3 lg:flex-col lg:items-end lg:gap-1"
              >
                <span className="text-sm font-medium tracking-wide text-white/80">
                  {product.colorName}
                </span>
                <span className="text-4xl font-semibold">{formatPrice(product.price)}</span>
                <span className="flex items-center gap-2">
                  {product.compareAtPrice && (
                    <span className="text-xl text-white/60 line-through">
                      {formatPrice(product.compareAtPrice)}
                    </span>
                  )}
                  {discount && (
                    <span className="rounded-full bg-white/15 px-2 py-0.5 text-xs font-semibold">
                      -{discount}%
                    </span>
                  )}
                </span>
              </motion.div>
            </AnimatePresence>
          </div>

          <div className="order-2 flex flex-col gap-3 lg:order-none lg:items-end">
            <span id="size-label" className="text-sm font-medium text-white/80">
              Choose your size:
            </span>
            <SizeSelector sizes={product.sizes} value={selectedSize} onChange={selectSize} />
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={selectedSize}
                variants={fadeSwap}
                initial="enter"
                animate="center"
                exit="exit"
                className="text-xs text-white/60"
              >
                Size {selectedSize} · {SIZE_GUIDE[selectedSize]}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* ── Elementos de borde inferior ── */}
      <div className="mt-10 flex items-end justify-between gap-4 lg:mt-0">
        <SocialLinks className="-ml-2" />

        <button
          type="button"
          onClick={next}
          aria-label={`Next: ${nextProduct.colorName} ${nextProduct.name}`}
          className="group flex cursor-pointer items-center gap-3 rounded-2xl border border-white/10 bg-black/20 p-2 pr-4 text-left backdrop-blur-md transition hover:bg-black/35 focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
        >
          <span
            className="relative size-14 overflow-hidden rounded-xl sm:size-16"
            style={{ backgroundImage: radialBackground(nextProduct) }}
          >
            <AnimatePresence initial={false} mode="popLayout">
              <motion.span
                key={nextProduct.id}
                className="absolute inset-1"
                initial={{ opacity: 0, scale: 0.7 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.7 }}
                transition={{ type: "spring", stiffness: 300, damping: 24 }}
              >
                <Image
                  src={nextProduct.image}
                  alt=""
                  fill
                  sizes="64px"
                  className="object-contain drop-shadow-lg transition-transform duration-300 group-hover:scale-110"
                />
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="hidden flex-col sm:flex">
            <span className="text-[10px] font-semibold tracking-widest text-white/60 uppercase">
              Next
            </span>
            <span className="text-sm font-medium">{nextProduct.colorName}</span>
          </span>
          <ChevronRight className="size-4 text-white/70 transition-transform group-hover:translate-x-0.5" />
        </button>
      </div>
    </main>
  );
}
