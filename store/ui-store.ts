import { create } from "zustand";
import type { ProductCategory } from "@/data/products";

export type CatalogFilter = "all" | ProductCategory | "saved";
export type CatalogSort = "featured" | "price-asc" | "price-desc";

interface UiState {
  catalogFilter: CatalogFilter;
  catalogSort: CatalogSort;
  setCatalogFilter: (filter: CatalogFilter) => void;
  setCatalogSort: (sort: CatalogSort) => void;
}

export const useUiStore = create<UiState>()((set) => ({
  catalogFilter: "all",
  catalogSort: "featured",
  setCatalogFilter: (catalogFilter) => set({ catalogFilter }),
  setCatalogSort: (catalogSort) => set({ catalogSort }),
}));
