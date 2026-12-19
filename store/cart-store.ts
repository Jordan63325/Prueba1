import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product, Size } from "@/data/products";

export interface CartItem {
  /** `${productId}-${size}` */
  key: string;
  productId: string;
  name: string;
  colorName: string;
  image: string;
  price: number;
  compareAtPrice: number;
  size: Size;
  quantity: number;
}

const MAX_QUANTITY = 10;

interface CartState {
  items: CartItem[];
  wishlist: string[];
  isOpen: boolean;
  addItem: (product: Product, size: Size) => void;
  removeItem: (key: string) => void;
  updateQuantity: (key: string, quantity: number) => void;
  clear: () => void;
  setOpen: (open: boolean) => void;
  toggleWishlist: (productId: string) => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [],
      wishlist: [],
      isOpen: false,
      addItem: (product, size) =>
        set((state) => {
          const key = `${product.id}-${size}`;
          const existing = state.items.find((item) => item.key === key);
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.key === key
                  ? { ...item, quantity: Math.min(item.quantity + 1, MAX_QUANTITY) }
                  : item,
              ),
            };
          }
          const item: CartItem = {
            key,
            productId: product.id,
            name: product.name,
            colorName: product.colorName,
            image: product.image,
            price: product.price,
            compareAtPrice: product.compareAtPrice ?? product.price,
            size,
            quantity: 1,
          };
          return { items: [...state.items, item] };
        }),
      removeItem: (key) =>
        set((state) => ({ items: state.items.filter((item) => item.key !== key) })),
      updateQuantity: (key, quantity) =>
        set((state) => ({
          items:
            quantity <= 0
              ? state.items.filter((item) => item.key !== key)
              : state.items.map((item) =>
                  item.key === key
                    ? { ...item, quantity: Math.min(quantity, MAX_QUANTITY) }
                    : item,
                ),
        })),
      clear: () => set({ items: [] }),
      setOpen: (open) => set({ isOpen: open }),
      toggleWishlist: (productId) =>
        set((state) => ({
          wishlist: state.wishlist.includes(productId)
            ? state.wishlist.filter((id) => id !== productId)
            : [...state.wishlist, productId],
        })),
    }),
    {
      name: "jacket-masters-cart",
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({ items: state.items, wishlist: state.wishlist }),
      // Se rehidrata manualmente tras el montaje para evitar desajustes SSR.
      skipHydration: true,
    },
  ),
);

export const MAX_ITEM_QUANTITY = MAX_QUANTITY;

export const selectCartCount = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.quantity, 0);

export const selectSubtotal = (state: CartState) =>
  state.items.reduce((sum, item) => sum + item.price * item.quantity, 0);

export const selectSavings = (state: CartState) =>
  state.items.reduce(
    (sum, item) => sum + (item.compareAtPrice - item.price) * item.quantity,
    0,
  );
