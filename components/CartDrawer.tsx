"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { getProductById, radialBackground } from "@/data/products";
import { formatPrice } from "@/lib/utils";
import {
  MAX_ITEM_QUANTITY,
  selectCartCount,
  selectSavings,
  selectSubtotal,
  useCartStore,
  type CartItem,
} from "@/store/cart-store";

export function CartDrawer() {
  const isOpen = useCartStore((s) => s.isOpen);
  const setOpen = useCartStore((s) => s.setOpen);
  const items = useCartStore((s) => s.items);
  const count = useCartStore(selectCartCount);
  const subtotal = useCartStore(selectSubtotal);
  const savings = useCartStore(selectSavings);
  const clear = useCartStore((s) => s.clear);
  const [orderPlaced, setOrderPlaced] = useState(false);

  // El carrito se persiste en localStorage: se rehidrata tras el montaje.
  useEffect(() => {
    void useCartStore.persist.rehydrate();
  }, []);

  const handleOpenChange = (open: boolean) => {
    setOpen(open);
    if (!open) setOrderPlaced(false);
  };

  const handleCheckout = () => {
    clear();
    setOrderPlaced(true);
  };

  return (
    <Sheet open={isOpen} onOpenChange={handleOpenChange}>
      <SheetContent
        side="right"
        className="gap-0 border-white/10 bg-neutral-950/95 text-white backdrop-blur-xl"
      >
        <SheetHeader className="border-b border-white/10 pr-16">
          <SheetTitle className="flex items-center gap-2 text-white">
            <ShoppingBag className="size-5" />
            Your cart
            {count > 0 && <Badge size="dot">{count}</Badge>}
          </SheetTitle>
          <SheetDescription>
            {count > 0
              ? "Review your items before checkout."
              : "Pieces you add will show up here."}
          </SheetDescription>
        </SheetHeader>

        {orderPlaced ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <CheckCircle2 className="size-12 text-emerald-300" />
            <p className="text-lg font-semibold">Thanks for your order!</p>
            <p className="max-w-xs text-sm text-white/60">
              This is a demo store, so no payment was taken and nothing will ship.
            </p>
            <Button onClick={() => handleOpenChange(false)}>Continue shopping</Button>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
            <div className="grid size-16 place-items-center rounded-full border border-white/10 bg-white/5">
              <ShoppingBag className="size-7 text-white/70" />
            </div>
            <p className="text-lg font-semibold">Your cart is empty</p>
            <p className="max-w-xs text-sm text-white/60">
              Pick a colour and size, then hit &ldquo;Get the look&rdquo;.
            </p>
            <Button onClick={() => handleOpenChange(false)}>Continue shopping</Button>
          </div>
        ) : (
          <>
            <ul className="flex-1 space-y-3 overflow-y-auto p-6">
              <AnimatePresence initial={false}>
                {items.map((item) => (
                  <CartLine key={item.key} item={item} />
                ))}
              </AnimatePresence>
            </ul>

            <SheetFooter className="border-t border-white/10">
              <dl className="space-y-2 text-sm">
                {savings > 0 && (
                  <div className="flex justify-between text-white/70">
                    <dt>You save</dt>
                    <dd className="text-emerald-300">-{formatPrice(savings)}</dd>
                  </div>
                )}
                <div className="flex justify-between text-white/70">
                  <dt>Shipping</dt>
                  <dd>Free</dd>
                </div>
                <div className="flex justify-between pt-2 text-base font-semibold">
                  <dt>Subtotal</dt>
                  <dd>
                    <motion.span
                      key={subtotal}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="inline-block tabular-nums"
                    >
                      {formatPrice(subtotal)}
                    </motion.span>
                  </dd>
                </div>
              </dl>
              <Button size="lg" className="w-full" onClick={handleCheckout}>
                Checkout
              </Button>
              <Button variant="ghost" className="w-full" onClick={() => handleOpenChange(false)}>
                Continue shopping
              </Button>
            </SheetFooter>
          </>
        )}
      </SheetContent>
    </Sheet>
  );
}

function CartLine({ item }: { item: CartItem }) {
  const updateQuantity = useCartStore((s) => s.updateQuantity);
  const removeItem = useCartStore((s) => s.removeItem);
  const product = getProductById(item.productId);

  return (
    <motion.li
      layout
      initial={{ opacity: 0, x: 24 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 24, transition: { duration: 0.2 } }}
      transition={{ type: "spring", stiffness: 380, damping: 32 }}
      className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.04] p-3"
    >
      <div
        className="relative size-20 shrink-0 overflow-hidden rounded-xl"
        style={product ? { backgroundImage: radialBackground(product) } : undefined}
      >
        <Image
          src={item.image}
          alt={`${item.colorName} ${item.name}`}
          fill
          sizes="80px"
          className="object-contain p-1.5 drop-shadow-lg"
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between">
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">{item.name}</p>
            <p className="text-xs text-white/60">
              {item.colorName} · Size {item.size}
            </p>
          </div>
          <Button
            variant="ghost"
            size="icon-sm"
            aria-label={`Remove ${item.colorName} ${item.name}, size ${item.size}`}
            onClick={() => removeItem(item.key)}
            className="-mt-1 -mr-1 text-white/50 hover:text-red-300"
          >
            <Trash2 />
          </Button>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 rounded-full border border-white/10 bg-black/30 p-0.5">
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Decrease quantity"
              onClick={() => updateQuantity(item.key, item.quantity - 1)}
            >
              <Minus />
            </Button>
            <span className="w-6 text-center text-sm font-semibold tabular-nums" aria-live="polite">
              {item.quantity}
            </span>
            <Button
              variant="ghost"
              size="icon-sm"
              aria-label="Increase quantity"
              disabled={item.quantity >= MAX_ITEM_QUANTITY}
              onClick={() => updateQuantity(item.key, item.quantity + 1)}
            >
              <Plus />
            </Button>
          </div>
          <p className="text-sm font-semibold tabular-nums">
            {formatPrice(item.price * item.quantity)}
          </p>
        </div>
      </div>
    </motion.li>
  );
}
