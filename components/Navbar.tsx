"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Heart, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { selectCartCount, useCartStore } from "@/store/cart-store";
import { useActiveProduct } from "@/store/showcase-store";

const links = [
  { label: "PUFFER JACKET", href: "#showcase" },
  { label: "ALL PRODUCTS", href: "#all-products" },
  { label: "ABOUT US", href: "#about" },
  { label: "CONTACT", href: "#contact" },
] as const;

const ACTIVE_LINK = "PUFFER JACKET";

export function Navbar() {
  const product = useActiveProduct();
  const cartCount = useCartStore(selectCartCount);
  const setOpen = useCartStore((s) => s.setOpen);
  const wishlisted = useCartStore((s) => s.wishlist.includes(product.id));
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);

  return (
    <header className="relative z-20 flex flex-wrap items-center justify-between gap-y-4 px-5 pt-5 sm:px-8 lg:px-12 lg:pt-8">
      {/* Logo */}
      <a href="#showcase" className="flex items-center gap-3" aria-label="Jacket Masters home">
        <span className="grid size-9 place-items-center rounded-lg bg-white text-xs font-extrabold tracking-tight text-neutral-900">
          JM
        </span>
        <span className="text-sm font-semibold tracking-widest uppercase">Jacket Masters</span>
      </a>

      {/* Menú en cápsula */}
      <nav
        aria-label="Main"
        className="no-scrollbar order-last w-full overflow-x-auto md:order-none md:w-auto"
      >
        <ul className="flex w-max items-center gap-1 rounded-full border border-white/10 bg-black/20 p-1.5 backdrop-blur-md">
          {links.map((link) => {
            const active = link.label === ACTIVE_LINK;
            return (
              <li key={link.label}>
                <a
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "block rounded-full px-4 py-2 text-[11px] font-semibold tracking-wider transition-colors sm:px-5",
                    active
                      ? "bg-white text-neutral-900"
                      : "text-white/80 hover:bg-white/10 hover:text-white",
                  )}
                >
                  {link.label}
                </a>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Acciones */}
      <div className="flex items-center gap-2.5">
        <Button
          variant="glass"
          size="icon"
          aria-label={`Open cart, ${cartCount} ${cartCount === 1 ? "item" : "items"}`}
          onClick={() => setOpen(true)}
          className="relative"
        >
          <ShoppingBag />
          <AnimatePresence>
            {cartCount > 0 && (
              <motion.span
                key={cartCount}
                className="absolute -top-1 -right-1"
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.4, opacity: 0 }}
                transition={{ type: "spring", stiffness: 600, damping: 22 }}
              >
                <Badge size="dot">{cartCount}</Badge>
              </motion.span>
            )}
          </AnimatePresence>
        </Button>
        <Button
          variant="glass"
          size="icon"
          aria-label={wishlisted ? "Remove from wishlist" : "Add to wishlist"}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product.id)}
        >
          <motion.span
            key={wishlisted ? "on" : "off"}
            initial={{ scale: 0.6 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 500, damping: 15 }}
            className="grid place-items-center"
          >
            <Heart className={cn("transition-colors", wishlisted && "fill-white")} />
          </motion.span>
        </Button>
      </div>
    </header>
  );
}
