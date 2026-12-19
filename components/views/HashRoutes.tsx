"use client";

import { useEffect } from "react";
import { useCurrentRoute } from "@/hooks/use-navigation";
import { ProductShowcase } from "@/components/ProductShowcase";
import { AboutView } from "@/components/views/AboutView";
import { CatalogView } from "@/components/views/CatalogView";
import { ContactView } from "@/components/views/ContactView";

const titles = {
  home: "Jacket Masters — Puffer Jacket",
  products: "All products — Jacket Masters",
  about: "About us — Jacket Masters",
  contact: "Contact — Jacket Masters",
} as const;

/** Enrutado por hash para la vista previa estática de una sola página. */
export function HashRoutes() {
  const route = useCurrentRoute();

  useEffect(() => {
    document.title = titles[route];
  }, [route]);

  switch (route) {
    case "products":
      return <CatalogView key="products" />;
    case "about":
      return <AboutView key="about" />;
    case "contact":
      return <ContactView key="contact" />;
    default:
      return <ProductShowcase key="home" />;
  }
}
