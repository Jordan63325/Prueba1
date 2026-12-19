export type ProductVariant = "orange" | "black" | "cream";
export type Size = 36 | 38 | 40;

export interface Product {
  id: string;
  name: string;
  variant: ProductVariant;
  colorName: string;
  price: number;
  compareAtPrice: number;
  image: string;
  description: string;
  sizes: readonly Size[];
  /** Degradado radial del fondo: centro → bordes */
  gradient: { center: string; edge: string };
}

export const SIZES: readonly Size[] = [36, 38, 40] as const;

export const products: readonly Product[] = [
  {
    id: "puffer-orange",
    name: "Puffer Jacket",
    variant: "orange",
    colorName: "Burnt Orange",
    price: 149,
    compareAtPrice: 199,
    image: "/images/puffer-orange.png",
    description:
      "A lightweight, water-repellent puffer with recycled down fill. Built to keep you warm on cold city mornings without the bulk.",
    sizes: SIZES,
    gradient: { center: "#c85610", edge: "#5a2103" },
  },
  {
    id: "puffer-black",
    name: "Puffer Jacket",
    variant: "black",
    colorName: "Midnight Black",
    price: 159,
    compareAtPrice: 209,
    image: "/images/puffer-black.png",
    description:
      "Our signature puffer in a deep matte black. Quilted baffles, a tall storm collar and a fit that layers over anything.",
    sizes: SIZES,
    gradient: { center: "#2e2e32", edge: "#0a0a0c" },
  },
  {
    id: "puffer-cream",
    name: "Puffer Jacket",
    variant: "cream",
    colorName: "Soft Cream",
    price: 139,
    compareAtPrice: 189,
    image: "/images/puffer-cream.png",
    description:
      "A warm neutral that pairs with everything. Soft-touch shell, packable design and insulation rated for real winter days.",
    sizes: SIZES,
    gradient: { center: "#c9b8a3", edge: "#5e5041" },
  },
];

export function getProductById(id: string): Product | undefined {
  return products.find((product) => product.id === id);
}

export function radialBackground(product: Product): string {
  return `radial-gradient(circle at 50% 45%, ${product.gradient.center} 0%, ${product.gradient.edge} 75%)`;
}
