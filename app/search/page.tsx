"use client";
import { useSearchParams } from "next/navigation";
import { useMemo, Suspense } from "react";
import { searchProducts } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import { Search } from "lucide-react";
import Link from "next/link";

function SearchResults() {
  const params = useSearchParams();
  const q = params.get("q") || "";
  const results = useMemo(() => (q ? searchProducts(q) : []), [q]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-shopify-text">
          {q ? `Search results for "${q}"` : "Search"}
        </h1>
        {q && (
          <p className="text-shopify-text-secondary mt-1">
            {results.length} product{results.length !== 1 ? "s" : ""} found
          </p>
        )}
      </div>

      {!q ? (
        <div className="text-center py-20">
          <Search size={48} className="text-gray-200 mx-auto mb-4" />
          <p className="text-shopify-text-secondary">Start typing to search our products</p>
        </div>
      ) : results.length === 0 ? (
        <div className="text-center py-20">
          <Search size={48} className="text-gray-200 mx-auto mb-4" />
          <h2 className="text-lg font-semibold text-shopify-text">No results found</h2>
          <p className="text-shopify-text-secondary text-sm mt-2 mb-6">
            We couldn&apos;t find anything matching &ldquo;{q}&rdquo;. Try different keywords.
          </p>
          <Link
            href="/collections"
            className="px-6 py-3 bg-shopify-text text-white rounded-md font-medium text-sm hover:bg-black transition-colors"
          >
            Browse Collections
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}

export default function SearchPage() {
  return (
    <Suspense>
      <SearchResults />
    </Suspense>
  );
}
