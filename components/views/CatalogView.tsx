"use client";

import { useMemo } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Heart } from "lucide-react";
import { PageHeader } from "@/components/PageHeader";
import { PageTransition } from "@/components/PageTransition";
import { ProductCard } from "@/components/ProductCard";
import { Button } from "@/components/ui/button";
import { CATEGORY_LABELS, products, type ProductCategory } from "@/data/products";
import { cn } from "@/lib/utils";
import { useCartStore } from "@/store/cart-store";
import { useUiStore, type CatalogFilter, type CatalogSort } from "@/store/ui-store";

const categories = Object.keys(CATEGORY_LABELS) as ProductCategory[];

const sortLabels: Record<CatalogSort, string> = {
  featured: "Featured",
  "price-asc": "Price: low to high",
  "price-desc": "Price: high to low",
};

export function CatalogView() {
  const filter = useUiStore((s) => s.catalogFilter);
  const sort = useUiStore((s) => s.catalogSort);
  const setFilter = useUiStore((s) => s.setCatalogFilter);
  const setSort = useUiStore((s) => s.setCatalogSort);
  const wishlist = useCartStore((s) => s.wishlist);

  const filters: { key: CatalogFilter; label: string; count: number }[] = [
    { key: "all", label: "All", count: products.length },
    ...categories.map((c) => ({
      key: c,
      label: CATEGORY_LABELS[c],
      count: products.filter((p) => p.category === c).length,
    })),
    { key: "saved", label: "Saved", count: wishlist.length },
  ];

  const visible = useMemo(() => {
    const list = products.filter((p) =>
      filter === "all" ? true : filter === "saved" ? wishlist.includes(p.id) : p.category === filter,
    );
    if (sort === "price-asc") return [...list].sort((a, b) => a.price - b.price);
    if (sort === "price-desc") return [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [filter, sort, wishlist]);

  return (
    <PageTransition>
      <PageHeader
        eyebrow={`${products.length} pieces · Autumn/Winter collection`}
        title="All products"
        description="Jackets, vests and parkas filled with recycled down. Pick a size on any piece to see how it fits, then add it straight to your cart."
      />

      <div className="mt-10 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="no-scrollbar -mx-5 overflow-x-auto px-5 md:mx-0 md:px-0">
          <div
            role="tablist"
            aria-label="Filter products"
            className="flex w-max items-center gap-1 rounded-full border border-white/10 bg-black/20 p-1.5 backdrop-blur-md"
          >
            {filters.map((f) => {
              const active = f.key === filter;
              return (
                <button
                  key={f.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(f.key)}
                  className={cn(
                    "relative flex cursor-pointer items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none",
                    active ? "text-neutral-900" : "text-white/80 hover:text-white",
                  )}
                >
                  {active && (
                    <motion.span
                      layoutId="catalog-filter"
                      className="absolute inset-0 rounded-full bg-white"
                      transition={{ type: "spring", stiffness: 500, damping: 38 }}
                    />
                  )}
                  <span className="relative flex items-center gap-1.5">
                    {f.key === "saved" && <Heart className="size-3.5" />}
                    {f.label}
                    <span className={cn("tabular-nums", active ? "text-neutral-500" : "text-white/50")}>
                      {f.count}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <label className="flex items-center gap-3 text-sm text-white/70">
          Sort by
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value as CatalogSort)}
            className="h-10 cursor-pointer rounded-full border border-white/10 bg-black/30 px-4 text-sm text-white backdrop-blur-md focus-visible:ring-2 focus-visible:ring-white/70 focus-visible:outline-none"
          >
            {(Object.keys(sortLabels) as CatalogSort[]).map((key) => (
              <option key={key} value={key} className="bg-neutral-900">
                {sortLabels[key]}
              </option>
            ))}
          </select>
        </label>
      </div>

      {visible.length === 0 ? (
        <div className="mt-16 flex flex-col items-center gap-4 rounded-3xl border border-white/10 bg-black/20 px-6 py-16 text-center backdrop-blur-md">
          <Heart className="size-10 text-white/60" />
          <p className="text-lg font-semibold">No saved pieces yet</p>
          <p className="max-w-sm text-sm text-white/70">
            Tap the heart on any product to keep it here for later.
          </p>
          <Button onClick={() => setFilter("all")}>Browse all products</Button>
        </div>
      ) : (
        <motion.div
          layout
          className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4"
        >
          <AnimatePresence mode="popLayout">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </PageTransition>
  );
}
