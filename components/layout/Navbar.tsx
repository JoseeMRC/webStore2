"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, ShoppingBag, Heart, User, Menu, X, ChevronDown } from "lucide-react";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import { useUIStore } from "@/store/uiStore";
import { cn } from "@/lib/utils";

const navigation = [
  {
    label: "New Arrivals",
    href: "/collections/new-arrivals",
    children: null,
  },
  {
    label: "Men",
    href: "/collections/mens-clothing",
    children: [
      { label: "All Men's", href: "/collections/mens-clothing" },
      { label: "T-Shirts & Tops", href: "/collections/mens-clothing?category=T-Shirts" },
      { label: "Pants & Chinos", href: "/collections/mens-clothing?category=Pants" },
      { label: "Blazers & Jackets", href: "/collections/mens-clothing?category=Blazers" },
      { label: "Shirts", href: "/collections/mens-clothing?category=Shirts" },
    ],
  },
  {
    label: "Women",
    href: "/collections/womens-clothing",
    children: [
      { label: "All Women's", href: "/collections/womens-clothing" },
      { label: "Dresses", href: "/collections/womens-clothing?category=Dresses" },
      { label: "Tops & Blouses", href: "/collections/womens-clothing?category=Tops" },
      { label: "Knitwear", href: "/collections/womens-clothing?category=Knitwear" },
    ],
  },
  {
    label: "Accessories",
    href: "/collections/accessories",
    children: [
      { label: "All Accessories", href: "/collections/accessories" },
      { label: "Bags", href: "/collections/accessories?category=Bags" },
      { label: "Eyewear", href: "/collections/accessories?category=Eyewear" },
    ],
  },
  {
    label: "Footwear",
    href: "/collections/footwear",
    children: null,
  },
  {
    label: "Sale",
    href: "/collections/sale",
    children: null,
    highlight: true,
  },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileExpanded, setMobileExpanded] = useState<string | null>(null);

  const itemCount = useCartStore((s) => s.getItemCount());
  const openCart = useCartStore((s) => s.openCart);
  const wishlistCount = useWishlistStore((s) => s.items.length);
  const { openSearch } = useUIStore();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-40 w-full transition-shadow duration-200",
        scrolled ? "shadow-md" : "shadow-sm",
        "bg-white"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="flex items-center justify-between h-16">
          {/* Mobile menu button */}
          <button
            className="lg:hidden p-2 -ml-2"
            onClick={() => setMobileOpen(!mobileOpen)}
          >
            {mobileOpen ? <X size={22} /> : <Menu size={22} />}
          </button>

          {/* Logo */}
          <Link
            href="/"
            className="font-bold text-xl tracking-tight text-shopify-text hover:opacity-80 transition-opacity absolute left-1/2 -translate-x-1/2 lg:static lg:translate-x-0"
          >
            LUXE
          </Link>

          {/* Desktop nav */}
          <div className="hidden lg:flex items-center gap-1">
            {navigation.map((item) => (
              <div
                key={item.label}
                className="relative"
                onMouseEnter={() => item.children && setActiveMenu(item.label)}
                onMouseLeave={() => setActiveMenu(null)}
              >
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-0.5 px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    item.highlight
                      ? "text-red-600 hover:text-red-700"
                      : "text-shopify-text hover:text-shopify-green",
                    activeMenu === item.label && "text-shopify-green"
                  )}
                >
                  {item.label}
                  {item.children && <ChevronDown size={14} />}
                </Link>

                {/* Dropdown */}
                {item.children && activeMenu === item.label && (
                  <div className="absolute top-full left-0 w-52 bg-white rounded-lg shadow-xl border border-shopify-border py-2 animate-fade-in">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-4 py-2 text-sm text-shopify-text hover:bg-shopify-bg hover:text-shopify-green transition-colors"
                        onClick={() => setActiveMenu(null)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Actions */}
          <div className="flex items-center gap-1">
            <button
              onClick={openSearch}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors"
              aria-label="Search"
            >
              <Search size={20} />
            </button>
            <Link
              href="/account"
              className="p-2 rounded-md hover:bg-gray-100 transition-colors hidden sm:block"
              aria-label="Account"
            >
              <User size={20} />
            </Link>
            <Link
              href="/wishlist"
              className="p-2 rounded-md hover:bg-gray-100 transition-colors relative hidden sm:block"
              aria-label="Wishlist"
            >
              <Heart size={20} />
              {wishlistCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-red-500 text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {wishlistCount}
                </span>
              )}
            </Link>
            <button
              onClick={openCart}
              className="p-2 rounded-md hover:bg-gray-100 transition-colors relative"
              aria-label="Cart"
            >
              <ShoppingBag size={20} />
              {itemCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 w-4 h-4 bg-shopify-text text-white text-[10px] rounded-full flex items-center justify-center font-bold">
                  {itemCount > 9 ? "9+" : itemCount}
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileOpen && (
          <div className="lg:hidden border-t border-shopify-border py-4 space-y-1 animate-fade-in">
            {navigation.map((item) => (
              <div key={item.label}>
                <button
                  onClick={() =>
                    item.children
                      ? setMobileExpanded(
                          mobileExpanded === item.label ? null : item.label
                        )
                      : setMobileOpen(false)
                  }
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 text-sm font-medium rounded-md",
                    item.highlight ? "text-red-600" : "text-shopify-text",
                    "hover:bg-shopify-bg"
                  )}
                >
                  {item.children ? (
                    <>
                      {item.label}
                      <ChevronDown
                        size={16}
                        className={cn(
                          "transition-transform",
                          mobileExpanded === item.label && "rotate-180"
                        )}
                      />
                    </>
                  ) : (
                    <Link href={item.href} className="w-full text-left" onClick={() => setMobileOpen(false)}>
                      {item.label}
                    </Link>
                  )}
                </button>
                {item.children && mobileExpanded === item.label && (
                  <div className="ml-4 mt-1 space-y-1">
                    {item.children.map((child) => (
                      <Link
                        key={child.label}
                        href={child.href}
                        className="block px-3 py-2 text-sm text-shopify-text-secondary hover:text-shopify-text rounded-md hover:bg-shopify-bg"
                        onClick={() => setMobileOpen(false)}
                      >
                        {child.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="pt-2 border-t border-shopify-border flex gap-4 px-3">
              <Link href="/account" className="text-sm text-shopify-text flex items-center gap-1.5" onClick={() => setMobileOpen(false)}>
                <User size={16} /> Account
              </Link>
              <Link href="/wishlist" className="text-sm text-shopify-text flex items-center gap-1.5" onClick={() => setMobileOpen(false)}>
                <Heart size={16} /> Wishlist {wishlistCount > 0 && `(${wishlistCount})`}
              </Link>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
