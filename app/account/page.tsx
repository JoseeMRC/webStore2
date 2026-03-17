"use client";
import { useState } from "react";
import { User, Package, Heart, MapPin, CreditCard, Settings, LogOut, ChevronRight, ShoppingBag } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Tab = "overview" | "orders" | "wishlist" | "addresses" | "settings";

const MOCK_ORDERS = [
  { id: "LX123456", date: "Dec 10, 2024", status: "delivered", total: 245, items: 3 },
  { id: "LX789012", date: "Nov 28, 2024", status: "shipped", total: 89, items: 1 },
  { id: "LX345678", date: "Nov 15, 2024", status: "delivered", total: 320, items: 2 },
];

const statusColors = {
  pending: "bg-amber-100 text-amber-700",
  processing: "bg-blue-100 text-blue-700",
  shipped: "bg-purple-100 text-purple-700",
  delivered: "bg-green-100 text-green-700",
  cancelled: "bg-red-100 text-red-700",
};

export default function AccountPage() {
  const [tab, setTab] = useState<Tab>("overview");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showLogin, setShowLogin] = useState(true);
  const [loginForm, setLoginForm] = useState({ email: "", password: "" });

  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-shopify-bg flex items-center justify-center px-4 py-16">
        <div className="max-w-md w-full bg-white rounded-2xl shadow-sm p-8">
          <div className="text-center mb-8">
            <div className="w-12 h-12 bg-shopify-bg rounded-full flex items-center justify-center mx-auto mb-3">
              <User size={24} className="text-shopify-text" />
            </div>
            <h1 className="text-2xl font-bold text-shopify-text">
              {showLogin ? "Sign in to your account" : "Create an account"}
            </h1>
            <p className="text-shopify-text-secondary text-sm mt-1">
              {showLogin ? "Welcome back!" : "Join LUXE for a better experience"}
            </p>
          </div>

          <form onSubmit={(e) => { e.preventDefault(); setIsLoggedIn(true); }} className="space-y-4">
            {!showLogin && (
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-shopify-text mb-1">First Name</label>
                  <input
                    className="w-full px-3 py-2.5 border border-shopify-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-shopify-text"
                    placeholder="John"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-shopify-text mb-1">Last Name</label>
                  <input
                    className="w-full px-3 py-2.5 border border-shopify-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-shopify-text"
                    placeholder="Doe"
                  />
                </div>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-shopify-text mb-1">Email</label>
              <input
                type="email"
                value={loginForm.email}
                onChange={(e) => setLoginForm({ ...loginForm, email: e.target.value })}
                className="w-full px-3 py-2.5 border border-shopify-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-shopify-text"
                placeholder="you@example.com"
              />
            </div>
            <div>
              <div className="flex justify-between items-center mb-1">
                <label className="block text-sm font-medium text-shopify-text">Password</label>
                {showLogin && (
                  <Link href="/account/reset" className="text-xs text-shopify-green hover:underline">
                    Forgot password?
                  </Link>
                )}
              </div>
              <input
                type="password"
                value={loginForm.password}
                onChange={(e) => setLoginForm({ ...loginForm, password: e.target.value })}
                className="w-full px-3 py-2.5 border border-shopify-border rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-shopify-text"
                placeholder="••••••••"
              />
            </div>
            <button
              type="submit"
              className="w-full py-3 bg-shopify-text text-white rounded-md font-semibold text-sm hover:bg-black transition-colors"
            >
              {showLogin ? "Sign In" : "Create Account"}
            </button>
          </form>

          <p className="text-center text-sm text-shopify-text-secondary mt-6">
            {showLogin ? "Don't have an account?" : "Already have an account?"}{" "}
            <button
              onClick={() => setShowLogin(!showLogin)}
              className="text-shopify-green font-medium hover:underline"
            >
              {showLogin ? "Create one" : "Sign in"}
            </button>
          </p>

          <div className="mt-6 pt-6 border-t border-shopify-border">
            <div className="relative flex items-center mb-4">
              <div className="flex-1 border-t border-shopify-border" />
              <span className="px-3 text-xs text-shopify-text-secondary">Or continue with</span>
              <div className="flex-1 border-t border-shopify-border" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              {["Google", "Apple"].map((provider) => (
                <button
                  key={provider}
                  onClick={() => setIsLoggedIn(true)}
                  className="py-2.5 border border-shopify-border rounded-md text-sm font-medium text-shopify-text hover:bg-shopify-bg transition-colors"
                >
                  {provider}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    );
  }

  const navItems = [
    { id: "overview" as Tab, icon: User, label: "Overview" },
    { id: "orders" as Tab, icon: Package, label: "Orders" },
    { id: "wishlist" as Tab, icon: Heart, label: "Wishlist" },
    { id: "addresses" as Tab, icon: MapPin, label: "Addresses" },
    { id: "settings" as Tab, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
      <h1 className="text-2xl font-bold text-shopify-text mb-8">My Account</h1>

      <div className="flex flex-col md:flex-row gap-8">
        {/* Sidebar */}
        <aside className="md:w-56 shrink-0">
          <div className="bg-white rounded-xl border border-shopify-border overflow-hidden">
            <div className="p-4 bg-shopify-bg border-b border-shopify-border">
              <div className="w-10 h-10 bg-shopify-text rounded-full flex items-center justify-center text-white font-bold mb-2">
                J
              </div>
              <p className="font-semibold text-shopify-text text-sm">John Doe</p>
              <p className="text-xs text-shopify-text-secondary">john@example.com</p>
            </div>
            <nav className="p-2">
              {navItems.map(({ id, icon: Icon, label }) => (
                <button
                  key={id}
                  onClick={() => setTab(id)}
                  className={cn(
                    "w-full flex items-center justify-between px-3 py-2.5 rounded-md text-sm transition-colors",
                    tab === id
                      ? "bg-shopify-text text-white"
                      : "text-shopify-text hover:bg-shopify-bg"
                  )}
                >
                  <span className="flex items-center gap-2.5">
                    <Icon size={15} />
                    {label}
                  </span>
                  {tab !== id && <ChevronRight size={14} />}
                </button>
              ))}
              <button
                onClick={() => setIsLoggedIn(false)}
                className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-md text-sm text-red-500 hover:bg-red-50 transition-colors mt-2 border-t border-shopify-border"
              >
                <LogOut size={15} /> Sign Out
              </button>
            </nav>
          </div>
        </aside>

        {/* Content */}
        <div className="flex-1 min-w-0">
          {tab === "overview" && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: "Total Orders", value: "12", icon: ShoppingBag },
                  { label: "Wishlist Items", value: "5", icon: Heart },
                  { label: "Points Earned", value: "2,450", icon: CreditCard },
                ].map(({ label, value, icon: Icon }) => (
                  <div key={label} className="bg-white rounded-xl p-5 border border-shopify-border">
                    <Icon size={20} className="text-shopify-text-secondary mb-3" />
                    <p className="text-2xl font-bold text-shopify-text">{value}</p>
                    <p className="text-sm text-shopify-text-secondary mt-0.5">{label}</p>
                  </div>
                ))}
              </div>

              <div className="bg-white rounded-xl border border-shopify-border p-5">
                <h3 className="font-semibold text-shopify-text mb-4">Recent Orders</h3>
                <div className="space-y-3">
                  {MOCK_ORDERS.slice(0, 3).map((order) => (
                    <div key={order.id} className="flex items-center justify-between py-2 border-b border-shopify-border last:border-0">
                      <div>
                        <p className="text-sm font-medium text-shopify-text">#{order.id}</p>
                        <p className="text-xs text-shopify-text-secondary">{order.date} · {order.items} items</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <span className={cn("text-xs px-2 py-0.5 rounded-full font-medium capitalize", statusColors[order.status as keyof typeof statusColors])}>
                          {order.status}
                        </span>
                        <span className="text-sm font-semibold text-shopify-text">${order.total}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {tab === "orders" && (
            <div className="bg-white rounded-xl border border-shopify-border">
              <div className="p-5 border-b border-shopify-border">
                <h3 className="font-semibold text-shopify-text">Order History</h3>
              </div>
              <div className="divide-y divide-shopify-border">
                {MOCK_ORDERS.map((order) => (
                  <div key={order.id} className="p-5 hover:bg-shopify-bg transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-shopify-text">Order #{order.id}</p>
                        <p className="text-sm text-shopify-text-secondary mt-0.5">{order.date} · {order.items} items</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className={cn("text-xs px-2.5 py-1 rounded-full font-medium capitalize", statusColors[order.status as keyof typeof statusColors])}>
                          {order.status}
                        </span>
                        <span className="font-semibold text-shopify-text">${order.total}</span>
                        <button className="text-shopify-green text-sm hover:underline">View</button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "wishlist" && (
            <div className="bg-white rounded-xl border border-shopify-border p-5">
              <h3 className="font-semibold text-shopify-text mb-4">Wishlist</h3>
              <div className="text-center py-10">
                <Heart size={40} className="text-gray-200 mx-auto mb-3" />
                <p className="text-shopify-text-secondary text-sm">Your wishlist is empty</p>
                <Link href="/" className="mt-4 inline-block text-sm text-shopify-green hover:underline">
                  Start adding items
                </Link>
              </div>
            </div>
          )}

          {tab === "addresses" && (
            <div className="bg-white rounded-xl border border-shopify-border p-5">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-shopify-text">Saved Addresses</h3>
                <button className="text-sm text-shopify-green hover:underline font-medium">+ Add Address</button>
              </div>
              <div className="border-2 border-dashed border-shopify-border rounded-xl p-8 text-center">
                <MapPin size={32} className="text-gray-300 mx-auto mb-2" />
                <p className="text-sm text-shopify-text-secondary">No saved addresses yet</p>
              </div>
            </div>
          )}

          {tab === "settings" && (
            <div className="space-y-4">
              <div className="bg-white rounded-xl border border-shopify-border p-5">
                <h3 className="font-semibold text-shopify-text mb-4">Personal Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  {[
                    { label: "First Name", value: "John" },
                    { label: "Last Name", value: "Doe" },
                    { label: "Email", value: "john@example.com" },
                    { label: "Phone", value: "+1 555 000 0000" },
                  ].map(({ label, value }) => (
                    <div key={label}>
                      <label className="block text-xs font-medium text-shopify-text-secondary mb-1">{label}</label>
                      <input
                        defaultValue={value}
                        className="w-full px-3 py-2 border border-shopify-border rounded-md text-sm focus:outline-none focus:ring-1 focus:ring-shopify-text"
                      />
                    </div>
                  ))}
                </div>
                <button className="mt-4 px-5 py-2 bg-shopify-text text-white rounded-md text-sm font-medium hover:bg-black transition-colors">
                  Save Changes
                </button>
              </div>
              <div className="bg-white rounded-xl border border-shopify-border p-5">
                <h3 className="font-semibold text-shopify-text mb-4">Email Preferences</h3>
                <div className="space-y-3">
                  {[
                    "New arrivals and collections",
                    "Sale and promotional offers",
                    "Order updates",
                    "Wishlist reminders",
                  ].map((pref) => (
                    <label key={pref} className="flex items-center justify-between cursor-pointer">
                      <span className="text-sm text-shopify-text">{pref}</span>
                      <input type="checkbox" defaultChecked className="accent-shopify-green w-4 h-4" />
                    </label>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
