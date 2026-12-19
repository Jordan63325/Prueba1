import type { Metadata } from "next";
import { CatalogView } from "@/components/views/CatalogView";

export const metadata: Metadata = {
  title: "All products",
  description: "Puffer jackets, vests and parkas by Jacket Masters.",
};

export default function ProductsPage() {
  return <CatalogView />;
}
