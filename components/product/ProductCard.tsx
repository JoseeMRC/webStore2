"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Eye } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import Badge from "@/components/ui/Badge";
import Rating from "@/components/ui/Rating";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  product: Product;
  layout?: "grid" | "list";
}

export default function ProductCard({ product, layout = "grid" }: ProductCardProps) {
  const [imgIndex, setImgIndex] = useState(0);
  const [adding, setAdding] = useState(false);
  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);
  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = async (e: React.MouseEvent) => {
    e.preventDefault();
    setAdding(true);
    addItem({
      id: `${product.id}-${Date.now()}`,
      productId: product.id,
      variantId: product.variants[0]?.id || "",
      title: product.title,
      price: product.price,
      quantity: 1,
      image: product.images[0].src,
      selectedOptions: {},
      handle: product.handle,
    });
    await new Promise((r) => setTimeout(r, 600));
    setAdding(false);
  };

  if (layout === "list") {
    return (
      <div className="flex gap-5 p-4 bg-white rounded-xl border border-shopify-border hover:shadow-md transition-shadow">
        <Link href={`/products/${product.handle}`} className="shrink-0">
          <div className="w-32 h-32 rounded-lg overflow-hidden bg-gray-100">
            <Image
              src={product.images[0].src}
              alt={product.images[0].alt}
              width={128}
              height={128}
              className="object-cover w-full h-full"
            />
          </div>
        </Link>
        <div className="flex-1 flex flex-col justify-between">
          <div>
            <p className="text-xs text-shopify-text-secondary mb-1">{product.vendor}</p>
            <Link href={`/products/${product.handle}`}>
              <h3 className="font-medium text-shopify-text hover:text-shopify-green transition-colors">
                {product.title}
              </h3>
            </Link>
            <Rating value={product.rating} count={product.reviewCount} className="mt-1" />
            <p className="text-sm text-shopify-text-secondary mt-2 line-clamp-2">
              {product.description}
            </p>
          </div>
          <div className="flex items-center justify-between mt-3">
            <div className="flex items-center gap-2">
              <span className="font-semibold text-shopify-text">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <span className="text-sm text-shopify-text-secondary line-through">
                  {formatPrice(product.compareAtPrice)}
                </span>
              )}
            </div>
            <button
              onClick={handleAddToCart}
              disabled={adding}
              className="flex items-center gap-1.5 px-4 py-2 bg-shopify-text text-white text-sm font-medium rounded-md hover:bg-black transition-colors disabled:opacity-60"
            >
              <ShoppingBag size={14} />
              {adding ? "Adding..." : "Add to Cart"}
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="group relative bg-white rounded-xl overflow-hidden border border-shopify-border hover:shadow-lg transition-all duration-300 animate-slide-up">
      {/* Image */}
      <Link href={`/products/${product.handle}`} className="block relative aspect-[3/4] overflow-hidden bg-gray-100">
        <Image
          src={product.images[imgIndex].src}
          alt={product.images[imgIndex].alt}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        />
        {product.images.length > 1 && (
          <Image
            src={product.images[1].src}
            alt={product.images[1].alt}
            fill
            className="object-cover absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          />
        )}

        {/* Badges */}
        <div className="absolute top-3 left-3 flex flex-col gap-1.5">
          {product.badge && <Badge variant={product.badge} />}
          {discount > 0 && (
            <span className="inline-block px-2 py-0.5 bg-red-500 text-white text-xs font-semibold rounded">
              -{discount}%
            </span>
          )}
        </div>

        {/* Quick actions */}
        <div className="absolute top-3 right-3 flex flex-col gap-2 translate-x-10 group-hover:translate-x-0 transition-transform duration-200">
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleItem(product.id);
            }}
            className={cn(
              "w-8 h-8 rounded-full flex items-center justify-center shadow-md transition-colors",
              wishlisted
                ? "bg-red-500 text-white"
                : "bg-white text-shopify-text hover:bg-red-50 hover:text-red-500"
            )}
          >
            <Heart size={14} className={wishlisted ? "fill-current" : ""} />
          </button>
          <Link
            href={`/products/${product.handle}`}
            className="w-8 h-8 rounded-full bg-white text-shopify-text flex items-center justify-center shadow-md hover:bg-shopify-bg transition-colors"
          >
            <Eye size={14} />
          </Link>
        </div>

        {/* Thumbnail strip */}
        {product.images.length > 1 && (
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
            {product.images.map((_, i) => (
              <button
                key={i}
                onMouseEnter={() => setImgIndex(i)}
                className={cn(
                  "w-1.5 h-1.5 rounded-full transition-colors",
                  i === imgIndex ? "bg-white" : "bg-white/50"
                )}
              />
            ))}
          </div>
        )}

        {/* Out of stock overlay */}
        {product.inventory === 0 && (
          <div className="absolute inset-0 bg-white/60 flex items-center justify-center">
            <span className="bg-gray-800 text-white text-sm px-3 py-1 rounded-full font-medium">
              Sold Out
            </span>
          </div>
        )}
      </Link>

      {/* Info */}
      <div className="p-4">
        <p className="text-xs text-shopify-text-secondary mb-0.5">{product.vendor}</p>
        <Link href={`/products/${product.handle}`}>
          <h3 className="text-sm font-medium text-shopify-text hover:text-shopify-green transition-colors leading-snug line-clamp-2">
            {product.title}
          </h3>
        </Link>
        <Rating
          value={product.rating}
          count={product.reviewCount}
          className="mt-1.5"
        />
        <div className="flex items-center justify-between mt-2">
          <div className="flex items-baseline gap-2">
            <span className="font-semibold text-shopify-text">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-xs text-shopify-text-secondary line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Add to cart hover button */}
      <div className="px-4 pb-4 -mt-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
        <button
          onClick={handleAddToCart}
          disabled={adding || product.inventory === 0}
          className={cn(
            "w-full py-2 text-sm font-medium rounded-md transition-all",
            product.inventory === 0
              ? "bg-gray-100 text-gray-400 cursor-not-allowed"
              : adding
              ? "bg-shopify-green text-white"
              : "bg-shopify-text text-white hover:bg-black"
          )}
        >
          {product.inventory === 0 ? "Sold Out" : adding ? "✓ Added!" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}
