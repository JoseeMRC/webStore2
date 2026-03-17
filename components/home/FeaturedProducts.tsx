"use client";
import { useState } from "react";
import { getFeaturedProducts } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import { ArrowRight } from "lucide-react";
import Link from "next/link";

const TABS = ["All", "Men's", "Women's", "Accessories"];

export default function FeaturedProducts() {
  const [activeTab, setActiveTab] = useState("All");
  const all = getFeaturedProducts();

  const filtered =
    activeTab === "All"
      ? all
      : activeTab === "Men's"
      ? all.filter((p) => p.collectionHandle === "mens-clothing")
      : activeTab === "Women's"
      ? all.filter((p) => p.collectionHandle === "womens-clothing")
      : all.filter((p) => p.collectionHandle === "accessories" || p.collectionHandle === "footwear");

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <h2 className="text-2xl md:text-3xl font-bold text-shopify-text">
            Featured Products
          </h2>
          <p className="text-shopify-text-secondary mt-1">
            Handpicked favorites from our team
          </p>
        </div>
        <Link
          href="/collections/new-arrivals"
          className="flex items-center gap-1 text-sm font-medium text-shopify-green hover:underline"
        >
          View All Products <ArrowRight size={14} />
        </Link>
      </div>

      {/* Tabs */}
      <div className="flex gap-1 mb-8 bg-shopify-bg rounded-lg p-1 w-fit">
        {TABS.map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`px-4 py-2 text-sm font-medium rounded-md transition-all ${
              activeTab === tab
                ? "bg-white text-shopify-text shadow-sm"
                : "text-shopify-text-secondary hover:text-shopify-text"
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
        {filtered.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
