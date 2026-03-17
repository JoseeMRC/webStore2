import type { Metadata } from "next";
import "./globals.css";
import Announcement from "@/components/layout/Announcement";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/cart/CartDrawer";
import SearchOverlay from "@/components/layout/SearchOverlay";
import { Toaster } from "react-hot-toast";

export const metadata: Metadata = {
  title: {
    default: "LUXE — Premium Fashion Store",
    template: "%s | LUXE",
  },
  description:
    "Discover premium fashion crafted for those who appreciate quality, style, and sustainability. Shop men's, women's, accessories and footwear.",
  keywords: ["fashion", "clothing", "luxury", "premium", "style"],
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "LUXE — Premium Fashion Store",
    description: "Premium fashion crafted for quality and style.",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body>
        <Announcement />
        <Navbar />
        <main>{children}</main>
        <Footer />
        <CartDrawer />
        <SearchOverlay />
        <Toaster
          position="bottom-right"
          toastOptions={{
            style: {
              borderRadius: "8px",
              background: "#202223",
              color: "#fff",
              fontSize: "14px",
            },
          }}
        />
      </body>
    </html>
  );
}
