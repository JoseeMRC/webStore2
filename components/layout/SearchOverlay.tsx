"use client";
import { useEffect, useRef, useState } from "react";
import { Search, X, TrendingUp, Clock } from "lucide-react";
import { useUIStore } from "@/store/uiStore";
import { searchProducts } from "@/lib/data";
import { Product } from "@/types";
import { formatPrice } from "@/lib/data";
import Image from "next/image";
import Link from "next/link";

const TRENDING = ["White Tee", "Cashmere Sweater", "Leather Bag", "Sneakers"];
const RECENT_KEY = "recent-searches";

export default function SearchOverlay() {
  const { searchOpen, closeSearch } = useUIStore();
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<Product[]>([]);
  const [recent, setRecent] = useState<string[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (searchOpen) {
      inputRef.current?.focus();
      const stored = localStorage.getItem(RECENT_KEY);
      if (stored) setRecent(JSON.parse(stored));
    } else {
      setQuery("");
      setResults([]);
    }
  }, [searchOpen]);

  useEffect(() => {
    if (query.length > 1) {
      setResults(searchProducts(query).slice(0, 6));
    } else {
      setResults([]);
    }
  }, [query]);

  const handleSearch = (term: string) => {
    const updated = [term, ...recent.filter((r) => r !== term)].slice(0, 5);
    setRecent(updated);
    localStorage.setItem(RECENT_KEY, JSON.stringify(updated));
    closeSearch();
  };

  if (!searchOpen) return null;

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      <div
        className="absolute inset-0 bg-black/40 backdrop-blur-sm"
        onClick={closeSearch}
      />
      <div className="relative bg-white w-full shadow-xl">
        <div className="max-w-3xl mx-auto px-4">
          <div className="flex items-center gap-3 py-4 border-b border-shopify-border">
            <Search size={20} className="text-shopify-text-secondary shrink-0" />
            <input
              ref={inputRef}
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter" && query) handleSearch(query);
                if (e.key === "Escape") closeSearch();
              }}
              placeholder="Search products..."
              className="flex-1 text-lg text-shopify-text placeholder-gray-400 outline-none bg-transparent"
            />
            {query && (
              <button onClick={() => setQuery("")}>
                <X size={18} className="text-gray-400 hover:text-shopify-text" />
              </button>
            )}
            <button
              onClick={closeSearch}
              className="text-sm text-shopify-text-secondary hover:text-shopify-text ml-2"
            >
              Cancel
            </button>
          </div>

          <div className="py-6 max-h-[70vh] overflow-y-auto">
            {results.length > 0 ? (
              <div>
                <p className="text-xs font-semibold text-shopify-text-secondary uppercase tracking-wide mb-3">
                  Products
                </p>
                <div className="space-y-2">
                  {results.map((product) => (
                    <Link
                      key={product.id}
                      href={`/products/${product.handle}`}
                      onClick={() => handleSearch(product.title)}
                      className="flex items-center gap-3 p-2 rounded-lg hover:bg-gray-50 transition-colors"
                    >
                      <div className="w-12 h-12 rounded-md overflow-hidden bg-gray-100 shrink-0">
                        <Image
                          src={product.images[0].src}
                          alt={product.images[0].alt}
                          width={48}
                          height={48}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-shopify-text truncate">
                          {product.title}
                        </p>
                        <p className="text-xs text-shopify-text-secondary">
                          {product.category}
                        </p>
                      </div>
                      <p className="text-sm font-semibold text-shopify-text">
                        {formatPrice(product.price)}
                      </p>
                    </Link>
                  ))}
                </div>
                <Link
                  href={`/search?q=${encodeURIComponent(query)}`}
                  onClick={() => handleSearch(query)}
                  className="block mt-4 text-sm text-shopify-green hover:underline"
                >
                  View all results for &ldquo;{query}&rdquo;
                </Link>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-8">
                {recent.length > 0 && (
                  <div>
                    <p className="text-xs font-semibold text-shopify-text-secondary uppercase tracking-wide mb-3 flex items-center gap-1">
                      <Clock size={12} /> Recent
                    </p>
                    <ul className="space-y-2">
                      {recent.map((term) => (
                        <li key={term}>
                          <button
                            onClick={() => {
                              setQuery(term);
                            }}
                            className="text-sm text-shopify-text hover:text-shopify-green transition-colors"
                          >
                            {term}
                          </button>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                <div>
                  <p className="text-xs font-semibold text-shopify-text-secondary uppercase tracking-wide mb-3 flex items-center gap-1">
                    <TrendingUp size={12} /> Trending
                  </p>
                  <ul className="space-y-2">
                    {TRENDING.map((term) => (
                      <li key={term}>
                        <button
                          onClick={() => {
                            setQuery(term);
                          }}
                          className="text-sm text-shopify-text hover:text-shopify-green transition-colors"
                        >
                          {term}
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
