"use client";
import { useCartStore } from "@/store/cartStore";
import { X, ShoppingBag, Plus, Minus, Trash2, ChevronRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { formatPrice } from "@/lib/data";
import Button from "@/components/ui/Button";

export default function CartDrawer() {
  const { items, isOpen, closeCart, removeItem, updateQuantity, getSubtotal } =
    useCartStore();

  const subtotal = getSubtotal();
  const shipping = subtotal >= 75 ? 0 : 8.99;
  const total = subtotal + shipping;
  const freeShippingThreshold = 75;
  const remaining = freeShippingThreshold - subtotal;

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-50 animate-fade-in"
          onClick={closeCart}
        />
      )}

      {/* Drawer */}
      <div
        className={`fixed top-0 right-0 h-full w-full max-w-md bg-white z-50 flex flex-col shadow-2xl transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-shopify-border">
          <div className="flex items-center gap-2">
            <ShoppingBag size={20} />
            <h2 className="font-semibold text-shopify-text">
              Your Cart ({items.reduce((s, i) => s + i.quantity, 0)})
            </h2>
          </div>
          <button
            onClick={closeCart}
            className="p-1.5 rounded-md hover:bg-gray-100 transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Free shipping progress */}
        {subtotal > 0 && (
          <div className="px-5 py-3 bg-shopify-bg border-b border-shopify-border">
            {remaining > 0 ? (
              <p className="text-xs text-shopify-text-secondary mb-1.5">
                Add <span className="font-semibold text-shopify-text">{formatPrice(remaining)}</span> more for free shipping
              </p>
            ) : (
              <p className="text-xs text-shopify-green font-semibold mb-1.5">
                ✓ You qualify for free shipping!
              </p>
            )}
            <div className="w-full bg-gray-200 rounded-full h-1.5">
              <div
                className="bg-shopify-green h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${Math.min((subtotal / freeShippingThreshold) * 100, 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-5 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="flex flex-col items-center justify-center h-full gap-4 text-center">
              <ShoppingBag size={48} className="text-gray-200" />
              <div>
                <p className="font-medium text-shopify-text">Your cart is empty</p>
                <p className="text-sm text-shopify-text-secondary mt-1">
                  Discover our products and find something you love
                </p>
              </div>
              <Button onClick={closeCart} variant="outline" size="lg">
                Continue Shopping
              </Button>
            </div>
          ) : (
            items.map((item) => (
              <div key={item.id} className="flex gap-4">
                <Link
                  href={`/products/${item.handle}`}
                  onClick={closeCart}
                  className="shrink-0"
                >
                  <div className="w-20 h-20 bg-gray-100 rounded-lg overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={80}
                      height={80}
                      className="object-cover w-full h-full"
                    />
                  </div>
                </Link>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <Link
                      href={`/products/${item.handle}`}
                      onClick={closeCart}
                      className="text-sm font-medium text-shopify-text hover:text-shopify-green truncate block"
                    >
                      {item.title}
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-gray-400 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                  {Object.keys(item.selectedOptions).length > 0 && (
                    <p className="text-xs text-shopify-text-secondary mt-0.5">
                      {Object.values(item.selectedOptions).join(" / ")}
                    </p>
                  )}
                  <div className="flex items-center justify-between mt-2">
                    <div className="flex items-center border border-shopify-border rounded-md">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="px-2 py-1 hover:bg-gray-50 transition-colors rounded-l-md"
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3 text-sm font-medium min-w-[2rem] text-center">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="px-2 py-1 hover:bg-gray-50 transition-colors rounded-r-md"
                      >
                        <Plus size={12} />
                      </button>
                    </div>
                    <p className="text-sm font-semibold text-shopify-text">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {items.length > 0 && (
          <div className="border-t border-shopify-border px-5 py-4 space-y-3">
            <div className="space-y-1.5">
              <div className="flex justify-between text-sm text-shopify-text-secondary">
                <span>Subtotal</span>
                <span className="text-shopify-text font-medium">
                  {formatPrice(subtotal)}
                </span>
              </div>
              <div className="flex justify-between text-sm text-shopify-text-secondary">
                <span>Shipping</span>
                <span className={shipping === 0 ? "text-shopify-green font-medium" : "text-shopify-text font-medium"}>
                  {shipping === 0 ? "FREE" : formatPrice(shipping)}
                </span>
              </div>
              <div className="flex justify-between font-semibold text-shopify-text border-t border-shopify-border pt-2 mt-2">
                <span>Estimated total</span>
                <span>{formatPrice(total)}</span>
              </div>
            </div>
            <p className="text-xs text-shopify-text-secondary text-center">
              Taxes calculated at checkout
            </p>
            <Link href="/checkout" onClick={closeCart}>
              <Button variant="primary" size="lg" fullWidth className="mt-2">
                Checkout &nbsp; · &nbsp; {formatPrice(total)}
                <ChevronRight size={16} />
              </Button>
            </Link>
            <button
              onClick={closeCart}
              className="w-full text-sm text-shopify-text-secondary hover:text-shopify-text text-center transition-colors"
            >
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </>
  );
}
