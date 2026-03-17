"use client";
import Link from "next/link";
import { Instagram, Twitter, Facebook, Youtube, Mail } from "lucide-react";

const footerLinks = {
  Shop: [
    { label: "New Arrivals", href: "/collections/new-arrivals" },
    { label: "Men's", href: "/collections/mens-clothing" },
    { label: "Women's", href: "/collections/womens-clothing" },
    { label: "Accessories", href: "/collections/accessories" },
    { label: "Footwear", href: "/collections/footwear" },
    { label: "Sale", href: "/collections/sale" },
  ],
  Help: [
    { label: "FAQ", href: "/faq" },
    { label: "Shipping & Returns", href: "/shipping" },
    { label: "Size Guide", href: "/size-guide" },
    { label: "Track Order", href: "/account/orders" },
    { label: "Contact Us", href: "/contact" },
  ],
  Company: [
    { label: "About Us", href: "/about" },
    { label: "Sustainability", href: "/sustainability" },
    { label: "Careers", href: "/careers" },
    { label: "Press", href: "/press" },
    { label: "Affiliates", href: "/affiliates" },
  ],
};

export default function Footer() {
  return (
    <footer className="bg-shopify-text text-white mt-20">
      {/* Newsletter */}
      <div className="border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h3 className="text-xl font-semibold">Join the LUXE community</h3>
              <p className="text-white/60 text-sm mt-1">
                Get 10% off your first order and early access to new collections
              </p>
            </div>
            <form
              onSubmit={(e) => e.preventDefault()}
              className="flex w-full max-w-md gap-2"
            >
              <div className="flex-1 flex items-center bg-white/10 border border-white/20 rounded-md px-3">
                <Mail size={16} className="text-white/40 shrink-0" />
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="flex-1 bg-transparent px-2 py-2.5 text-sm text-white placeholder-white/40 outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-5 py-2.5 bg-white text-shopify-text text-sm font-semibold rounded-md hover:bg-gray-100 transition-colors whitespace-nowrap"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
          {/* Brand */}
          <div>
            <Link href="/" className="text-xl font-bold tracking-tight">
              LUXE
            </Link>
            <p className="text-white/60 text-sm mt-3 leading-relaxed">
              Premium fashion crafted for those who appreciate quality, style, and sustainability.
            </p>
            <div className="flex items-center gap-3 mt-5">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, i) => (
                <a
                  key={i}
                  href="#"
                  className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-colors"
                >
                  <Icon size={14} />
                </a>
              ))}
            </div>
          </div>

          {/* Links columns */}
          {Object.entries(footerLinks).map(([section, links]) => (
            <div key={section}>
              <h4 className="font-semibold text-sm uppercase tracking-widest mb-4">
                {section}
              </h4>
              <ul className="space-y-2.5">
                {links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/60 hover:text-white transition-colors"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div className="border-t border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-3 text-white/40 text-xs">
          <p>© {new Date().getFullYear()} LUXE Store. All rights reserved.</p>
          <div className="flex items-center gap-4">
            <Link href="/privacy" className="hover:text-white/70 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-white/70 transition-colors">Terms of Service</Link>
            <Link href="/cookies" className="hover:text-white/70 transition-colors">Cookies</Link>
          </div>
          <div className="flex items-center gap-2">
            {["visa", "mc", "amex", "paypal"].map((card) => (
              <div key={card} className="w-8 h-5 bg-white/10 rounded flex items-center justify-center">
                <span className="text-[8px] font-bold uppercase">{card}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
