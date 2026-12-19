import type { Metadata, Viewport } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { StoreShell } from "@/components/StoreShell";
import { Navbar } from "@/components/Navbar";
import { CartDrawer } from "@/components/CartDrawer";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "Jacket Masters — Puffer Jacket",
    template: "%s — Jacket Masters",
  },
  description:
    "Stand out without trying. Insulated puffer jackets, vests and parkas by Jacket Masters.",
};

export const viewport: Viewport = {
  themeColor: "#0a0a0c",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={jakarta.variable}>
      <body className="font-sans">
        <StoreShell>
          <Navbar />
          {children}
          <CartDrawer />
        </StoreShell>
      </body>
    </html>
  );
}
