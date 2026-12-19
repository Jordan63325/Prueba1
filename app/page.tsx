import { StoreShell } from "@/components/StoreShell";
import { Navbar } from "@/components/Navbar";
import { ProductShowcase } from "@/components/ProductShowcase";
import { CartDrawer } from "@/components/CartDrawer";

export default function Home() {
  return (
    <StoreShell>
      <Navbar />
      <ProductShowcase />
      <CartDrawer />
    </StoreShell>
  );
}
