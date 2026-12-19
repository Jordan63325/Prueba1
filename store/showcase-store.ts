import { create } from "zustand";
import { products, SIZES, type Size } from "@/data/products";

/** 1 = avanzar (entra desde la derecha), -1 = retroceder (entra desde la izquierda) */
export type Direction = 1 | -1;

interface ShowcaseState {
  activeIndex: number;
  direction: Direction;
  selectedSize: Size;
  next: () => void;
  prev: () => void;
  goTo: (index: number) => void;
  selectSize: (size: Size) => void;
}

const total = products.length;
const wrap = (index: number) => ((index % total) + total) % total;

export const useShowcaseStore = create<ShowcaseState>()((set) => ({
  activeIndex: 0,
  direction: 1,
  selectedSize: SIZES[1],
  next: () => set((s) => ({ activeIndex: wrap(s.activeIndex + 1), direction: 1 })),
  prev: () => set((s) => ({ activeIndex: wrap(s.activeIndex - 1), direction: -1 })),
  goTo: (index) =>
    set((s) => ({
      activeIndex: wrap(index),
      direction: wrap(index) >= s.activeIndex ? 1 : -1,
    })),
  selectSize: (size) => set({ selectedSize: size }),
}));

export const useActiveProduct = () =>
  useShowcaseStore((s) => products[s.activeIndex]);

export const nextIndexOf = (index: number) => wrap(index + 1);
