"use client";
import { useWishlistStore } from "@/store/wishlistStore";
import { products } from "@/lib/data";
import ProductCard from "@/components/product/ProductCard";
import { Heart } from "lucide-react";
import Link from "next/link";

export default function WishlistPage() {
  const { items } = useWishlistStore();
  const wishlistProducts = products.filter((p) =>
    items.some((i) => i.productId === p.id)
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-shopify-text">My Wishlist</h1>
          <p className="text-shopify-text-secondary mt-1">
            {wishlistProducts.length} saved item{wishlistProducts.length !== 1 ? "s" : ""}
          </p>
        </div>
      </div>

      {wishlistProducts.length === 0 ? (
        <div className="text-center py-24 flex flex-col items-center">
          <Heart size={56} className="text-gray-200 mb-4" />
          <h2 className="text-lg font-semibold text-shopify-text">Your wishlist is empty</h2>
          <p className="text-shopify-text-secondary text-sm mt-2 mb-6">
            Save items you love by clicking the heart icon on any product
          </p>
          <Link
            href="/"
            className="px-6 py-3 bg-shopify-text text-white rounded-md font-medium text-sm hover:bg-black transition-colors"
          >
            Discover Products
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {wishlistProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
