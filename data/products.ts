export type ProductCategory = "jackets" | "vests" | "parkas";
export type Size = 36 | 38 | 40;

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  colorName: string;
  price: number;
  /** Precio anterior (tachado). Sin él, el producto no está rebajado. */
  compareAtPrice?: number;
  image: string;
  description: string;
  sizes: readonly Size[];
  /** Degradado radial del fondo: centro → bordes */
  gradient: { center: string; edge: string };
  /** Aparece en el carrusel de la portada */
  featured?: boolean;
  isNew?: boolean;
}

export const SIZES: readonly Size[] = [36, 38, 40] as const;

/** Escala visual de la prenda según la talla elegida (38 = tamaño base). */
export const SIZE_SCALE: Record<Size, number> = { 36: 0.86, 38: 1, 40: 1.14 };

/** Guía de tallas orientativa (contorno de pecho). */
export const SIZE_GUIDE: Record<Size, string> = {
  36: "Fits chest 86–90 cm",
  38: "Fits chest 91–96 cm",
  40: "Fits chest 97–102 cm",
};

export const CATEGORY_LABELS: Record<ProductCategory, string> = {
  jackets: "Jackets",
  vests: "Vests",
  parkas: "Parkas",
};

export const products: readonly Product[] = [
  {
    id: "puffer-orange",
    name: "Puffer Jacket",
    category: "jackets",
    colorName: "Burnt Orange",
    price: 149,
    compareAtPrice: 199,
    image: "/images/puffer-orange.png",
    description:
      "A lightweight, water-repellent puffer with recycled down fill. Built to keep you warm on cold city mornings without the bulk.",
    sizes: SIZES,
    gradient: { center: "#c85610", edge: "#5a2103" },
    featured: true,
  },
  {
    id: "puffer-black",
    name: "Puffer Jacket",
    category: "jackets",
    colorName: "Midnight Black",
    price: 159,
    compareAtPrice: 209,
    image: "/images/puffer-black.png",
    description:
      "Our signature puffer in a deep matte black. Quilted baffles, a tall storm collar and a fit that layers over anything.",
    sizes: SIZES,
    gradient: { center: "#2e2e32", edge: "#0a0a0c" },
    featured: true,
  },
  {
    id: "puffer-cream",
    name: "Puffer Jacket",
    category: "jackets",
    colorName: "Soft Cream",
    price: 139,
    compareAtPrice: 189,
    image: "/images/puffer-cream.png",
    description:
      "A warm neutral that pairs with everything. Soft-touch shell, packable design and insulation rated for real winter days.",
    sizes: SIZES,
    gradient: { center: "#c9b8a3", edge: "#5e5041" },
    featured: true,
  },
  {
    id: "hooded-forest",
    name: "Hooded Puffer",
    category: "jackets",
    colorName: "Forest Green",
    price: 179,
    compareAtPrice: 219,
    image: "/images/hooded-forest.png",
    description:
      "Everything you love about the classic puffer, plus an insulated hood and a contrast silver zip for wet, windy days.",
    sizes: SIZES,
    gradient: { center: "#2f6b4a", edge: "#0c2418" },
    isNew: true,
  },
  {
    id: "cropped-red",
    name: "Cropped Puffer",
    category: "jackets",
    colorName: "Cherry Red",
    price: 129,
    compareAtPrice: 159,
    image: "/images/cropped-red.png",
    description:
      "A boxy, waist-length cut with full-length sleeves. Made to be worn with high-rise denim and loud sneakers.",
    sizes: SIZES,
    gradient: { center: "#b3202a", edge: "#3d070b" },
  },
  {
    id: "cropped-lilac",
    name: "Cropped Puffer",
    category: "jackets",
    colorName: "Lilac",
    price: 129,
    image: "/images/cropped-lilac.png",
    description:
      "Our cropped silhouette in a soft lilac. Light enough for spring evenings, warm enough for the first frost.",
    sizes: SIZES,
    gradient: { center: "#a68bc9", edge: "#3a2b52" },
    isNew: true,
  },
  {
    id: "vest-olive",
    name: "Puffer Vest",
    category: "vests",
    colorName: "Olive",
    price: 89,
    compareAtPrice: 119,
    image: "/images/vest-olive.png",
    description:
      "Core warmth with free arms. Layer it over a hoodie for autumn or under a coat when the temperature really drops.",
    sizes: SIZES,
    gradient: { center: "#6b7040", edge: "#23260f" },
  },
  {
    id: "vest-sand",
    name: "Puffer Vest",
    category: "vests",
    colorName: "Sand",
    price: 89,
    image: "/images/vest-sand.png",
    description:
      "The same packable vest in a warm sand tone. Two zip pockets, a stand collar and a slightly longer back hem.",
    sizes: SIZES,
    gradient: { center: "#c2a57d", edge: "#4e3f2a" },
  },
  {
    id: "parka-black",
    name: "Long Parka",
    category: "parkas",
    colorName: "Midnight Black",
    price: 229,
    compareAtPrice: 279,
    image: "/images/parka-black.png",
    description:
      "Knee-length coverage with a fixed insulated hood. Our warmest piece, designed for long waits on cold platforms.",
    sizes: SIZES,
    gradient: { center: "#34343a", edge: "#0a0a0c" },
  },
  {
    id: "parka-camel",
    name: "Long Parka",
    category: "parkas",
    colorName: "Camel",
    price: 219,
    image: "/images/parka-camel.png",
    description:
      "The long parka in a rich camel. A two-way zip lets you open the hem for walking, cycling or sitting comfortably.",
    sizes: SIZES,
    gradient: { center: "#b07a45", edge: "#3f2712" },
    isNew: true,
  },
];

export const featuredProducts: readonly Product[] = products.filter((p) => p.featured);

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function radialBackground(product: Product): string {
  return `radial-gradient(circle at 50% 45%, ${product.gradient.center} 0%, ${product.gradient.edge} 75%)`;
}

export function discountPercent(product: Product): number | null {
  if (!product.compareAtPrice) return null;
  return Math.round((1 - product.price / product.compareAtPrice) * 100);
}
