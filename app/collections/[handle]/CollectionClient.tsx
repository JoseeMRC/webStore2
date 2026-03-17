"use client";
import { useState, useMemo } from "react";
import { Collection, Product } from "@/types";
import ProductCard from "@/components/product/ProductCard";
import ProductFilters, { ActiveFilters, SORT_OPTIONS } from "@/components/product/ProductFilters";
import { LayoutGrid, List, ChevronRight } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

interface Props {
  collection: Collection;
  initialProducts: Product[];
}

export default function CollectionClient({ collection, initialProducts }: Props) {
  const [sort, setSort] = useState("featured");
  const [layout, setLayout] = useState<"grid" | "list">("grid");
  const [filters, setFilters] = useState<ActiveFilters>({
    priceRange: [0, 500],
    sizes: [],
    colors: [],
    inStock: false,
  });

  const products = useMemo(() => {
    let result = [...initialProducts];

    // Filter
    result = result.filter((p) => {
      if (filters.inStock && p.inventory === 0) return false;
      if (p.price > filters.priceRange[1]) return false;
      return true;
    });

    // Sort
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "rating":
        result.sort((a, b) => b.rating - a.rating);
        break;
      case "newest":
        result.sort((a, b) => (b.badge === "new" ? 1 : -1) - (a.badge === "new" ? 1 : -1));
        break;
      case "bestselling":
        result.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return result;
  }, [initialProducts, sort, filters]);

  return (
    <div>
      {/* Collection Hero */}
      <div className="relative h-52 md:h-72 overflow-hidden bg-gray-200">
        <Image
          src={collection.image}
          alt={collection.title}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-black/40 flex flex-col items-center justify-center text-white text-center px-4">
          <h1 className="text-3xl md:text-5xl font-bold">{collection.title}</h1>
          <p className="mt-2 text-white/80 max-w-md text-sm md:text-base">
            {collection.description}
          </p>
        </div>
      </div>

      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <nav className="flex items-center gap-1.5 text-xs text-shopify-text-secondary">
          <Link href="/" className="hover:text-shopify-text">Home</Link>
          <ChevronRight size={12} />
          <Link href="/collections" className="hover:text-shopify-text">Collections</Link>
          <ChevronRight size={12} />
          <span className="text-shopify-text font-medium">{collection.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        {/* Desktop: Sort bar */}
        <div className="hidden lg:flex items-center justify-between mb-6 pb-4 border-b border-shopify-border">
          <p className="text-sm text-shopify-text-secondary">
            <span className="font-medium text-shopify-text">{products.length}</span> products
          </p>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-shopify-text-secondary">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="text-sm border border-shopify-border rounded-md px-3 py-1.5 bg-white focus:outline-none focus:ring-1 focus:ring-shopify-text"
              >
                {SORT_OPTIONS.map((o) => (
                  <option key={o.value} value={o.value}>{o.label}</option>
                ))}
              </select>
            </div>
            <div className="flex items-center gap-1 border border-shopify-border rounded-md overflow-hidden">
              <button
                onClick={() => setLayout("grid")}
                className={`p-1.5 transition-colors ${layout === "grid" ? "bg-shopify-text text-white" : "hover:bg-shopify-bg"}`}
              >
                <LayoutGrid size={16} />
              </button>
              <button
                onClick={() => setLayout("list")}
                className={`p-1.5 transition-colors ${layout === "list" ? "bg-shopify-text text-white" : "hover:bg-shopify-bg"}`}
              >
                <List size={16} />
              </button>
            </div>
          </div>
        </div>

        <div className="flex gap-8">
          {/* Filters sidebar */}
          <ProductFilters
            onFilterChange={setFilters}
            onSortChange={setSort}
            sort={sort}
            productCount={products.length}
          />

          {/* Products */}
          <div className="flex-1 min-w-0">
            {products.length === 0 ? (
              <div className="text-center py-20">
                <p className="text-lg font-medium text-shopify-text">No products found</p>
                <p className="text-shopify-text-secondary text-sm mt-2">
                  Try adjusting your filters
                </p>
              </div>
            ) : layout === "list" ? (
              <div className="space-y-4">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} layout="list" />
                ))}
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4 md:gap-5">
                {products.map((p) => (
                  <ProductCard key={p.id} product={p} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
