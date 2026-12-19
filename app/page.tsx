import { ProductShowcase } from "@/components/ProductShowcase";
import { HashRoutes } from "@/components/views/HashRoutes";
import { isHashRouting } from "@/lib/routes";

export default function Home() {
  return isHashRouting ? <HashRoutes /> : <ProductShowcase />;
}
