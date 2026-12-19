"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Check, Heart, ShoppingBag, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  CATEGORY_LABELS,
  discountPercent,
  radialBackground,
  SIZE_SCALE,
  SIZES,
  type Product,
  type Size,
} from "@/data/products";
import { useNavigate } from "@/hooks/use-navigation";
import { cn, formatPrice } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useShowcaseStore } from "@/store/showcase-store";

export function ProductCard({ product }: { product: Product }) {
  const [size, setSize] = useState<Size>(SIZES[1]);
  const [justAdded, setJustAdded] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const setCartOpen = useCartStore((s) => s.setOpen);
  const wishlisted = useCartStore((s) => s.wishlist.includes(product.id));
  const toggleWishlist = useCartStore((s) => s.toggleWishlist);
  const showProduct = useShowcaseStore((s) => s.showProduct);
  const selectShowcaseSize = useShowcaseStore((s) => s.selectSize);
  const navigate = useNavigate();
  const discount = discountPercent(product);

  const handleAdd = () => {
    addItem(product, size);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1400);
  };

  const handleShowcase = () => {
    showProduct(product.id);
    selectShowcaseSize(size);
    navigate("home");
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 20, scale: 0.97 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95, transition: { duration: 0.18 } }}
      transition={{ type: "spring", stiffness: 300, damping: 30 }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-black/20 backdrop-blur-md"
    >
      <div
        className="relative aspect-[4/5] overflow-hidden"
        style={{ backgroundImage: radialBackground(product) }}
      >
        <motion.div
          className="absolute inset-6"
          initial={false}
          animate={{ scale: SIZE_SCALE[size] * 0.92 }}
          transition={{ type: "spring", stiffness: 220, damping: 20 }}
        >
          <Image
            src={product.image}
            alt={`${product.colorName} ${product.name}`}
            fill
            sizes="(min-width: 1280px) 22vw, (min-width: 640px) 45vw, 90vw"
            className="object-contain drop-shadow-2xl transition-transform duration-500 group-hover:-translate-y-2"
          />
        </motion.div>

        <div className="absolute top-3 left-3 flex gap-2">
          {discount && <Badge>-{discount}%</Badge>}
          {product.isNew && <Badge variant="glass">New</Badge>}
        </div>
        <Button
          variant="glass"
          size="icon-sm"
          className="absolute top-3 right-3 size-9"
          aria-label={wishlisted ? `Remove ${product.colorName} ${product.name} from wishlist` : `Save ${product.colorName} ${product.name} to wishlist`}
          aria-pressed={wishlisted}
          onClick={() => toggleWishlist(product.id)}
        >
          <Heart className={cn(wishlisted && "fill-white")} />
        </Button>
      </div>

      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <p className="text-xs text-white/60">{CATEGORY_LABELS[product.category]}</p>
            <h2 className="truncate text-base font-semibold">{product.name}</h2>
            <p className="text-sm text-white/80">{product.colorName}</p>
          </div>
          <div className="text-right">
            <p className="text-lg font-semibold">{formatPrice(product.price)}</p>
            {product.compareAtPrice && (
              <p className="text-sm text-white/50 line-through">
                {formatPrice(product.compareAtPrice)}
              </p>
            )}
          </div>
        </div>

        <p className="line-clamp-2 text-sm leading-relaxed text-white/70">{product.description}</p>

        <div className="mt-auto flex flex-col gap-3">
          <div role="group" aria-label={`Size for ${product.colorName} ${product.name}`} className="flex gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                type="button"
                aria-pressed={s === size}
                aria-label={`Size ${s}`}
                onClick={() => setSize(s)}
                className={cn(
                  "grid size-10 cursor-pointer place-items-center rounded-full border text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none",
                  s === size
                    ? "border-white bg-white text-neutral-900"
                    : "border-white/10 bg-black/20 hover:bg-black/35",
                )}
              >
                {s}
              </button>
            ))}
          </div>
          <div className="flex gap-2">
            <Button className="flex-1" onClick={handleAdd} aria-live="polite">
              {justAdded ? <Check /> : <ShoppingBag />}
              {justAdded ? "Added" : "Add to cart"}
            </Button>
            {justAdded ? (
              <Button variant="glass" onClick={() => setCartOpen(true)}>
                View cart
              </Button>
            ) : (
              product.featured && (
                <Button
                  variant="glass"
                  size="icon"
                  onClick={handleShowcase}
                  aria-label={`View ${product.colorName} ${product.name} in the showcase`}
                  title="View in showcase"
                >
                  <Sparkles />
                </Button>
              )
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
}
