import Link from "next/link";
import { Package, ChevronLeft } from "lucide-react";
import { Metadata } from "next";

export const metadata: Metadata = { title: "My Orders" };

const MOCK_ORDERS = [
  { id: "LX123456", date: "Dec 10, 2024", status: "Delivered", total: 245, items: 3, tracking: "1Z999AA10123456784" },
  { id: "LX789012", date: "Nov 28, 2024", status: "Shipped", total: 89, items: 1, tracking: "1Z999AA10123456785" },
  { id: "LX345678", date: "Nov 15, 2024", status: "Delivered", total: 320, items: 2, tracking: "1Z999AA10123456786" },
];

export default function OrdersPage() {
  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-12">
      <div className="flex items-center gap-3 mb-8">
        <Link href="/account" className="text-shopify-text-secondary hover:text-shopify-text">
          <ChevronLeft size={20} />
        </Link>
        <h1 className="text-2xl font-bold text-shopify-text">Order History</h1>
      </div>

      <div className="space-y-4">
        {MOCK_ORDERS.map((order) => (
          <div key={order.id} className="bg-white rounded-xl border border-shopify-border p-5">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-shopify-bg rounded-lg flex items-center justify-center">
                  <Package size={18} className="text-shopify-text-secondary" />
                </div>
                <div>
                  <p className="font-semibold text-shopify-text">Order #{order.id}</p>
                  <p className="text-xs text-shopify-text-secondary">{order.date} · {order.items} items</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-shopify-text">${order.total}</p>
                <span className={`text-xs px-2 py-0.5 rounded-full font-medium ${
                  order.status === "Delivered" ? "bg-green-100 text-green-700" : "bg-purple-100 text-purple-700"
                }`}>
                  {order.status}
                </span>
              </div>
            </div>
            {order.tracking && (
              <div className="mt-4 pt-4 border-t border-shopify-border flex items-center justify-between">
                <p className="text-xs text-shopify-text-secondary">
                  Tracking: <span className="font-mono font-medium text-shopify-text">{order.tracking}</span>
                </p>
                <button className="text-xs text-shopify-green hover:underline">Track Package</button>
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
