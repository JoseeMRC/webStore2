"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Heart, ShoppingBag, Minus, Plus, Share2, ChevronRight, Star, Truck, RotateCcw, ShieldCheck, ZoomIn } from "lucide-react";
import { Product } from "@/types";
import { formatPrice } from "@/lib/data";
import { useCartStore } from "@/store/cartStore";
import { useWishlistStore } from "@/store/wishlistStore";
import Badge from "@/components/ui/Badge";
import Rating from "@/components/ui/Rating";
import ProductCard from "@/components/product/ProductCard";
import { cn } from "@/lib/utils";
import toast from "react-hot-toast";

interface Props {
  product: Product;
  related: Product[];
}

export default function ProductDetailClient({ product, related }: Props) {
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, string>>({});
  const [quantity, setQuantity] = useState(1);
  const [adding, setAdding] = useState(false);
  const [zoom, setZoom] = useState(false);
  const [activeTab, setActiveTab] = useState<"description" | "reviews" | "shipping">("description");

  const addItem = useCartStore((s) => s.addItem);
  const { toggleItem, isWishlisted } = useWishlistStore();
  const wishlisted = isWishlisted(product.id);

  const discount = product.compareAtPrice
    ? Math.round(((product.compareAtPrice - product.price) / product.compareAtPrice) * 100)
    : 0;

  const handleAddToCart = async () => {
    setAdding(true);
    addItem({
      id: `${product.id}-${Object.values(selectedOptions).join("-")}-${Date.now()}`,
      productId: product.id,
      variantId: product.variants[0]?.id || "",
      title: product.title,
      price: product.price,
      quantity,
      image: product.images[0].src,
      selectedOptions,
      handle: product.handle,
    });
    toast.success(`${product.title} added to cart!`);
    await new Promise((r) => setTimeout(r, 600));
    setAdding(false);
  };

  const handleShare = async () => {
    try {
      await navigator.share({ title: product.title, url: window.location.href });
    } catch {
      navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied!");
    }
  };

  return (
    <div>
      {/* Breadcrumb */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3">
        <nav className="flex items-center gap-1.5 text-xs text-shopify-text-secondary">
          <Link href="/" className="hover:text-shopify-text">Home</Link>
          <ChevronRight size={12} />
          <Link href={`/collections/${product.collectionHandle}`} className="hover:text-shopify-text capitalize">
            {product.collectionHandle.replace(/-/g, " ")}
          </Link>
          <ChevronRight size={12} />
          <span className="text-shopify-text font-medium truncate">{product.title}</span>
        </nav>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 xl:gap-16">
          {/* Gallery */}
          <div className="space-y-3">
            {/* Main image */}
            <div
              className="relative aspect-square rounded-2xl overflow-hidden bg-gray-100 cursor-zoom-in"
              onClick={() => setZoom(!zoom)}
            >
              <Image
                src={product.images[selectedImage].src}
                alt={product.images[selectedImage].alt}
                fill
                priority
                className={cn(
                  "object-cover transition-transform duration-500",
                  zoom ? "scale-150" : "scale-100"
                )}
                sizes="(max-width: 1024px) 100vw, 50vw"
              />
              <button className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/80 flex items-center justify-center shadow-sm">
                <ZoomIn size={14} className="text-shopify-text" />
              </button>
              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge} />
                </div>
              )}
            </div>

            {/* Thumbnails */}
            <div className="flex gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => {
                    setSelectedImage(i);
                    setZoom(false);
                  }}
                  className={cn(
                    "relative w-16 h-16 rounded-lg overflow-hidden border-2 transition-all",
                    i === selectedImage
                      ? "border-shopify-text"
                      : "border-transparent hover:border-gray-300"
                  )}
                >
                  <Image
                    src={img.src}
                    alt={img.alt}
                    fill
                    className="object-cover"
                    sizes="64px"
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div className="flex flex-col gap-5">
            {/* Header */}
            <div>
              <p className="text-sm text-shopify-green font-medium mb-1">{product.vendor}</p>
              <h1 className="text-2xl md:text-3xl font-bold text-shopify-text leading-tight">
                {product.title}
              </h1>
              <div className="flex items-center gap-3 mt-2">
                <Rating value={product.rating} count={product.reviewCount} size="md" />
                <span className="text-xs text-shopify-text-secondary">
                  {product.reviewCount} reviews
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center gap-3">
              <span className="text-3xl font-bold text-shopify-text">
                {formatPrice(product.price)}
              </span>
              {product.compareAtPrice && (
                <>
                  <span className="text-lg text-shopify-text-secondary line-through">
                    {formatPrice(product.compareAtPrice)}
                  </span>
                  <span className="px-2 py-0.5 bg-red-100 text-red-600 text-sm font-semibold rounded">
                    Save {discount}%
                  </span>
                </>
              )}
            </div>

            {/* Stock indicator */}
            <div className="flex items-center gap-2">
              {product.inventory > 0 ? (
                <>
                  <div className="w-2 h-2 rounded-full bg-shopify-green" />
                  <span className="text-sm text-shopify-text">
                    {product.inventory <= 5 ? (
                      <span className="text-amber-600 font-medium">
                        Only {product.inventory} left in stock!
                      </span>
                    ) : (
                      "In stock — ships within 24 hours"
                    )}
                  </span>
                </>
              ) : (
                <>
                  <div className="w-2 h-2 rounded-full bg-red-500" />
                  <span className="text-sm text-red-600 font-medium">Out of stock</span>
                </>
              )}
            </div>

            {/* Options */}
            {product.options.map((option) => (
              <div key={option.id}>
                <div className="flex items-center justify-between mb-2">
                  <p className="text-sm font-semibold text-shopify-text">
                    {option.name}:
                    {selectedOptions[option.name] && (
                      <span className="font-normal text-shopify-text-secondary ml-1">
                        {selectedOptions[option.name]}
                      </span>
                    )}
                  </p>
                  {option.name === "Size" && (
                    <Link href="/size-guide" className="text-xs text-shopify-green hover:underline">
                      Size Guide
                    </Link>
                  )}
                </div>
                <div className="flex flex-wrap gap-2">
                  {option.values.map((value) => {
                    const isSelected = selectedOptions[option.name] === value;
                    const isUnavailable = option.name === "Size" &&
                      product.variants.find((v) => v.name.includes(value))?.available === false;

                    return (
                      <button
                        key={value}
                        onClick={() =>
                          setSelectedOptions((prev) => ({ ...prev, [option.name]: value }))
                        }
                        disabled={isUnavailable}
                        className={cn(
                          "px-4 py-2 text-sm border rounded-md transition-all relative",
                          isSelected
                            ? "bg-shopify-text text-white border-shopify-text"
                            : isUnavailable
                            ? "border-gray-200 text-gray-300 cursor-not-allowed line-through"
                            : "border-shopify-border text-shopify-text hover:border-shopify-text"
                        )}
                      >
                        {value}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}

            {/* Quantity */}
            <div>
              <p className="text-sm font-semibold text-shopify-text mb-2">Quantity</p>
              <div className="flex items-center border border-shopify-border rounded-md w-fit">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-4 py-2.5 hover:bg-gray-50 transition-colors rounded-l-md"
                >
                  <Minus size={16} />
                </button>
                <span className="px-6 py-2.5 font-medium min-w-[4rem] text-center border-x border-shopify-border">
                  {quantity}
                </span>
                <button
                  onClick={() => setQuantity(Math.min(product.inventory, quantity + 1))}
                  className="px-4 py-2.5 hover:bg-gray-50 transition-colors rounded-r-md"
                >
                  <Plus size={16} />
                </button>
              </div>
            </div>

            {/* CTA buttons */}
            <div className="flex gap-3">
              <button
                onClick={handleAddToCart}
                disabled={adding || product.inventory === 0}
                className={cn(
                  "flex-1 flex items-center justify-center gap-2 py-3.5 rounded-md font-semibold text-sm transition-all",
                  product.inventory === 0
                    ? "bg-gray-200 text-gray-400 cursor-not-allowed"
                    : adding
                    ? "bg-shopify-green text-white"
                    : "bg-shopify-text text-white hover:bg-black"
                )}
              >
                <ShoppingBag size={18} />
                {product.inventory === 0 ? "Sold Out" : adding ? "Added to Cart! ✓" : "Add to Cart"}
              </button>
              <button
                onClick={() => toggleItem(product.id)}
                className={cn(
                  "w-12 h-12 rounded-md border flex items-center justify-center transition-colors",
                  wishlisted
                    ? "bg-red-50 border-red-300 text-red-500"
                    : "border-shopify-border text-shopify-text hover:border-red-300 hover:text-red-500"
                )}
              >
                <Heart size={18} className={wishlisted ? "fill-current" : ""} />
              </button>
              <button
                onClick={handleShare}
                className="w-12 h-12 rounded-md border border-shopify-border flex items-center justify-center text-shopify-text hover:bg-shopify-bg transition-colors"
              >
                <Share2 size={18} />
              </button>
            </div>

            {/* Buy now */}
            {product.inventory > 0 && (
              <Link
                href="/checkout"
                onClick={() => {
                  if (!adding) handleAddToCart();
                }}
                className="w-full flex items-center justify-center py-3.5 rounded-md bg-shopify-green text-white font-semibold text-sm hover:bg-shopify-green-dark transition-colors"
              >
                Buy it Now
              </Link>
            )}

            {/* Trust badges */}
            <div className="grid grid-cols-3 gap-3 pt-2 border-t border-shopify-border">
              {[
                { icon: Truck, text: "Free shipping over $75" },
                { icon: RotateCcw, text: "30-day returns" },
                { icon: ShieldCheck, text: "Secure checkout" },
              ].map(({ icon: Icon, text }) => (
                <div key={text} className="flex flex-col items-center text-center gap-1.5">
                  <Icon size={18} className="text-shopify-text-secondary" />
                  <span className="text-xs text-shopify-text-secondary leading-tight">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs: Description / Reviews / Shipping */}
        <div className="mt-16">
          <div className="flex border-b border-shopify-border">
            {(["description", "reviews", "shipping"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={cn(
                  "px-6 py-3 text-sm font-medium capitalize transition-colors border-b-2 -mb-px",
                  activeTab === tab
                    ? "border-shopify-text text-shopify-text"
                    : "border-transparent text-shopify-text-secondary hover:text-shopify-text"
                )}
              >
                {tab === "reviews" ? `Reviews (${product.reviewCount})` : tab.charAt(0).toUpperCase() + tab.slice(1)}
              </button>
            ))}
          </div>

          <div className="py-8">
            {activeTab === "description" && (
              <div className="max-w-2xl">
                <p className="text-shopify-text leading-relaxed">{product.description}</p>
                <ul className="mt-4 space-y-2">
                  {["Premium quality materials", "Ethically sourced and produced", "Designed for long-lasting wear", "Easy care instructions"].map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-shopify-text">
                      <span className="w-1.5 h-1.5 rounded-full bg-shopify-green shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {activeTab === "reviews" && (
              <div className="max-w-3xl">
                {/* Rating summary */}
                <div className="flex items-center gap-8 mb-8 p-6 bg-shopify-bg rounded-xl">
                  <div className="text-center">
                    <p className="text-5xl font-bold text-shopify-text">{product.rating}</p>
                    <Rating value={product.rating} showCount={false} size="lg" className="justify-center mt-1" />
                    <p className="text-sm text-shopify-text-secondary mt-1">
                      {product.reviewCount} reviews
                    </p>
                  </div>
                  <div className="flex-1 space-y-1.5">
                    {[5, 4, 3, 2, 1].map((star) => (
                      <div key={star} className="flex items-center gap-2">
                        <span className="text-xs w-4 text-shopify-text-secondary">{star}</span>
                        <Star size={12} className="fill-amber-400 text-amber-400" />
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-amber-400 rounded-full"
                            style={{
                              width: star === 5 ? "70%" : star === 4 ? "20%" : star === 3 ? "7%" : "3%",
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-6">
                  {product.reviews.length > 0 ? (
                    product.reviews.map((review) => (
                      <div key={review.id} className="border-b border-shopify-border pb-6">
                        <div className="flex items-start justify-between gap-4">
                          <div>
                            <div className="flex items-center gap-2 mb-1">
                              <Rating value={review.rating} showCount={false} />
                              {review.verified && (
                                <span className="text-xs text-shopify-green font-medium">✓ Verified</span>
                              )}
                            </div>
                            <p className="font-semibold text-shopify-text">{review.title}</p>
                          </div>
                          <p className="text-xs text-shopify-text-secondary shrink-0">{review.date}</p>
                        </div>
                        <p className="mt-2 text-sm text-shopify-text">{review.body}</p>
                        <p className="mt-2 text-xs text-shopify-text-secondary">— {review.author}</p>
                      </div>
                    ))
                  ) : (
                    <p className="text-shopify-text-secondary text-sm">No written reviews yet.</p>
                  )}
                </div>
              </div>
            )}

            {activeTab === "shipping" && (
              <div className="max-w-2xl space-y-4">
                {[
                  { title: "Standard Shipping", desc: "Free on orders over $75. Otherwise $8.99. Delivered in 5-7 business days." },
                  { title: "Express Shipping", desc: "$15.99. Delivered in 2-3 business days." },
                  { title: "Overnight Shipping", desc: "$29.99. Order before 2pm for next-day delivery." },
                  { title: "Returns", desc: "Free returns within 30 days of purchase. Item must be unworn with tags attached." },
                ].map(({ title, desc }) => (
                  <div key={title} className="flex gap-3">
                    <div className="w-1.5 h-1.5 rounded-full bg-shopify-green mt-2 shrink-0" />
                    <div>
                      <p className="font-semibold text-sm text-shopify-text">{title}</p>
                      <p className="text-sm text-shopify-text-secondary mt-0.5">{desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {related.length > 0 && (
          <div className="mt-8">
            <h2 className="text-2xl font-bold text-shopify-text mb-6">You May Also Like</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-5">
              {related.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
