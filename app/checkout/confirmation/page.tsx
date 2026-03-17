import Link from "next/link";
import { CheckCircle, Package, Truck, MapPin } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = { title: "Order Confirmed" };

export default function ConfirmationPage() {
  const orderNumber = `LX${Math.floor(100000 + Math.random() * 900000)}`;

  return (
    <div className="min-h-screen bg-shopify-bg flex flex-col items-center justify-center px-4 py-16">
      <div className="max-w-lg w-full bg-white rounded-2xl shadow-sm p-8 text-center">
        <div className="w-16 h-16 bg-shopify-green-light rounded-full flex items-center justify-center mx-auto mb-5">
          <CheckCircle size={32} className="text-shopify-green" />
        </div>
        <h1 className="text-2xl font-bold text-shopify-text">Order Confirmed!</h1>
        <p className="text-shopify-text-secondary mt-2">
          Thank you for your purchase. We&apos;ll send you a confirmation email shortly.
        </p>
        <div className="mt-5 py-4 px-5 bg-shopify-bg rounded-lg">
          <p className="text-xs text-shopify-text-secondary">Order number</p>
          <p className="font-bold text-shopify-text text-lg">{orderNumber}</p>
        </div>

        {/* Timeline */}
        <div className="mt-8 relative">
          <div className="absolute left-7 top-5 bottom-5 w-0.5 bg-shopify-border" />
          {[
            { icon: CheckCircle, label: "Order Placed", desc: "Just now", done: true },
            { icon: Package, label: "Processing", desc: "1-2 hours", done: false },
            { icon: Truck, label: "Shipped", desc: "1-2 days", done: false },
            { icon: MapPin, label: "Delivered", desc: "5-7 days", done: false },
          ].map(({ icon: Icon, label, desc, done }) => (
            <div key={label} className="flex items-center gap-4 py-3 relative z-10">
              <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${done ? "bg-shopify-green" : "bg-gray-200"}`}>
                <Icon size={14} className={done ? "text-white" : "text-gray-400"} />
              </div>
              <div className="text-left">
                <p className="text-sm font-medium text-shopify-text">{label}</p>
                <p className="text-xs text-shopify-text-secondary">{desc}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-8 flex flex-col gap-3">
          <Link
            href="/account/orders"
            className="w-full py-3 bg-shopify-text text-white rounded-md font-medium text-sm hover:bg-black transition-colors"
          >
            Track Your Order
          </Link>
          <Link
            href="/"
            className="w-full py-3 border border-shopify-border text-shopify-text rounded-md font-medium text-sm hover:bg-shopify-bg transition-colors"
          >
            Continue Shopping
          </Link>
        </div>
      </div>
    </div>
  );
}
