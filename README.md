# Jacket Masters — Single-product showcase

Landing page de e-commerce con Next.js (App Router), TypeScript, Tailwind CSS v4, shadcn/ui, Framer Motion y Zustand.

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

## Estructura

```
app/                 layout (fuente Plus Jakarta Sans con next/font), page, globals.css
components/
  StoreShell.tsx     contenedor a pantalla completa + fondo radial dinámico
  Navbar.tsx         logo, menú cápsula, carrito (contador) y wishlist
  ProductShowcase.tsx grid de 3 columnas, carrusel animado, teclado ← →, miniatura "next"
  SizeSelector.tsx   botones circulares de talla
  CartDrawer.tsx     drawer del carrito (shadcn Sheet): cantidades, eliminar, subtotal
  SocialLinks.tsx    iconos de redes (SVG propios: lucide ya no incluye marcas)
  ui/                primitivas shadcn/ui (button, badge, sheet)
data/products.ts     variantes Orange / Black / Cream
store/               cart-store (persistido en localStorage) y showcase-store
scripts/             generador de las imágenes PNG de producto
public/images/       puffer-orange.png, puffer-black.png, puffer-cream.png
```

Las imágenes de producto son ilustraciones vectoriales generadas con
`npm run generate:images` (requiere Playwright + Chromium). Sustitúyelas por
fotografías recortadas reales con los mismos nombres de archivo.
