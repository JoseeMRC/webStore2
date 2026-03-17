"use client";
import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cartStore";
import { formatPrice } from "@/lib/data";
import { ChevronRight, Lock, CreditCard, ShieldCheck } from "lucide-react";
import Input from "@/components/ui/Input";
import Button from "@/components/ui/Button";
import { useRouter } from "next/navigation";

type Step = "information" | "shipping" | "payment";

export default function CheckoutPage() {
  const [step, setStep] = useState<Step>("information");
  const [loading, setLoading] = useState(false);
  const { items, getSubtotal, clearCart } = useCartStore();
  const router = useRouter();

  const [form, setForm] = useState({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    city: "",
    state: "",
    zip: "",
    country: "US",
    phone: "",
    shippingMethod: "standard",
    cardNumber: "",
    cardExpiry: "",
    cardCvc: "",
    cardName: "",
  });

  const subtotal = getSubtotal();
  const shipping = form.shippingMethod === "express" ? 15.99 : form.shippingMethod === "overnight" ? 29.99 : subtotal >= 75 ? 0 : 8.99;
  const tax = subtotal * 0.08;
  const total = subtotal + shipping + tax;

  const updateForm = (field: string, value: string) =>
    setForm((prev) => ({ ...prev, [field]: value }));

  const handlePlaceOrder = async () => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 2000));
    clearCart();
    router.push("/checkout/confirmation");
  };

  const steps: Step[] = ["information", "shipping", "payment"];
  const stepIndex = steps.indexOf(step);

  if (items.length === 0 && !loading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center px-4">
        <h2 className="text-2xl font-bold">Your cart is empty</h2>
        <p className="text-shopify-text-secondary">Add some items to your cart before checking out.</p>
        <Link href="/" className="px-6 py-3 bg-shopify-text text-white rounded-md font-medium hover:bg-black transition-colors">
          Continue Shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-shopify-bg">
      {/* Header */}
      <div className="bg-white border-b border-shopify-border">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between">
          <Link href="/" className="text-xl font-bold text-shopify-text">LUXE</Link>
          <div className="flex items-center gap-2 text-xs text-shopify-text-secondary">
            {steps.map((s, i) => (
              <span key={s} className="flex items-center gap-2">
                <span className={stepIndex >= i ? "text-shopify-text font-medium capitalize" : "capitalize"}>
                  {s}
                </span>
                {i < steps.length - 1 && <ChevronRight size={12} />}
              </span>
            ))}
          </div>
          <div className="flex items-center gap-1 text-xs text-shopify-text-secondary">
            <Lock size={12} />
            <span>Secure</span>
          </div>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Form */}
          <div className="lg:col-span-3 space-y-6">
            {/* Step: Information */}
            {step === "information" && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-shopify-text mb-5">Contact Information</h2>
                <div className="space-y-4">
                  <Input
                    label="Email"
                    type="email"
                    value={form.email}
                    onChange={(e) => updateForm("email", e.target.value)}
                    placeholder="you@example.com"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="First Name"
                      value={form.firstName}
                      onChange={(e) => updateForm("firstName", e.target.value)}
                      placeholder="John"
                    />
                    <Input
                      label="Last Name"
                      value={form.lastName}
                      onChange={(e) => updateForm("lastName", e.target.value)}
                      placeholder="Doe"
                    />
                  </div>
                  <Input
                    label="Address"
                    value={form.address}
                    onChange={(e) => updateForm("address", e.target.value)}
                    placeholder="123 Main St"
                  />
                  <div className="grid grid-cols-3 gap-4">
                    <Input
                      label="City"
                      value={form.city}
                      onChange={(e) => updateForm("city", e.target.value)}
                      placeholder="New York"
                    />
                    <Input
                      label="State"
                      value={form.state}
                      onChange={(e) => updateForm("state", e.target.value)}
                      placeholder="NY"
                    />
                    <Input
                      label="ZIP"
                      value={form.zip}
                      onChange={(e) => updateForm("zip", e.target.value)}
                      placeholder="10001"
                    />
                  </div>
                  <Input
                    label="Phone (optional)"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => updateForm("phone", e.target.value)}
                    placeholder="+1 (555) 000-0000"
                  />
                </div>
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  className="mt-6"
                  onClick={() => setStep("shipping")}
                  disabled={!form.email || !form.firstName || !form.address}
                >
                  Continue to Shipping
                  <ChevronRight size={16} />
                </Button>
              </div>
            )}

            {/* Step: Shipping */}
            {step === "shipping" && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <h2 className="font-semibold text-lg text-shopify-text mb-5">Shipping Method</h2>
                <div className="space-y-3">
                  {[
                    { id: "standard", label: "Standard Shipping", desc: "5-7 business days", price: subtotal >= 75 ? "FREE" : "$8.99" },
                    { id: "express", label: "Express Shipping", desc: "2-3 business days", price: "$15.99" },
                    { id: "overnight", label: "Overnight Shipping", desc: "Next business day", price: "$29.99" },
                  ].map((method) => (
                    <label
                      key={method.id}
                      className={`flex items-center justify-between p-4 border rounded-lg cursor-pointer transition-all ${
                        form.shippingMethod === method.id
                          ? "border-shopify-text bg-gray-50"
                          : "border-shopify-border hover:border-gray-400"
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <input
                          type="radio"
                          name="shipping"
                          value={method.id}
                          checked={form.shippingMethod === method.id}
                          onChange={() => updateForm("shippingMethod", method.id)}
                          className="accent-shopify-text"
                        />
                        <div>
                          <p className="text-sm font-medium text-shopify-text">{method.label}</p>
                          <p className="text-xs text-shopify-text-secondary">{method.desc}</p>
                        </div>
                      </div>
                      <span className={`text-sm font-semibold ${method.price === "FREE" ? "text-shopify-green" : "text-shopify-text"}`}>
                        {method.price}
                      </span>
                    </label>
                  ))}
                </div>
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" onClick={() => setStep("information")}>
                    Back
                  </Button>
                  <Button variant="primary" size="lg" className="flex-1" onClick={() => setStep("payment")}>
                    Continue to Payment
                    <ChevronRight size={16} />
                  </Button>
                </div>
              </div>
            )}

            {/* Step: Payment */}
            {step === "payment" && (
              <div className="bg-white rounded-xl p-6 shadow-sm">
                <div className="flex items-center justify-between mb-5">
                  <h2 className="font-semibold text-lg text-shopify-text">Payment</h2>
                  <div className="flex items-center gap-1 text-xs text-shopify-text-secondary">
                    <ShieldCheck size={14} className="text-shopify-green" />
                    All transactions are encrypted
                  </div>
                </div>
                <div className="p-3 bg-shopify-bg border border-shopify-border rounded-lg flex items-center gap-2 mb-5">
                  <CreditCard size={18} className="text-shopify-text-secondary" />
                  <span className="text-sm text-shopify-text">Credit / Debit Card</span>
                </div>
                <div className="space-y-4">
                  <Input
                    label="Card Number"
                    value={form.cardNumber}
                    onChange={(e) => updateForm("cardNumber", e.target.value)}
                    placeholder="1234 5678 9012 3456"
                    maxLength={19}
                  />
                  <Input
                    label="Name on Card"
                    value={form.cardName}
                    onChange={(e) => updateForm("cardName", e.target.value)}
                    placeholder="John Doe"
                  />
                  <div className="grid grid-cols-2 gap-4">
                    <Input
                      label="Expiry Date"
                      value={form.cardExpiry}
                      onChange={(e) => updateForm("cardExpiry", e.target.value)}
                      placeholder="MM / YY"
                      maxLength={7}
                    />
                    <Input
                      label="Security Code"
                      value={form.cardCvc}
                      onChange={(e) => updateForm("cardCvc", e.target.value)}
                      placeholder="CVC"
                      maxLength={4}
                    />
                  </div>
                </div>
                <div className="flex gap-3 mt-6">
                  <Button variant="outline" size="lg" onClick={() => setStep("shipping")}>
                    Back
                  </Button>
                  <Button
                    variant="secondary"
                    size="lg"
                    className="flex-1"
                    loading={loading}
                    onClick={handlePlaceOrder}
                    disabled={!form.cardNumber || !form.cardName}
                  >
                    {loading ? "Processing..." : `Place Order · ${formatPrice(total)}`}
                  </Button>
                </div>
              </div>
            )}
          </div>

          {/* Order summary */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl p-6 shadow-sm sticky top-24">
              <h3 className="font-semibold text-shopify-text mb-4">Order Summary</h3>
              <div className="space-y-4 max-h-64 overflow-y-auto pr-1">
                {items.map((item) => (
                  <div key={item.id} className="flex gap-3">
                    <div className="relative">
                      <div className="w-16 h-16 bg-gray-100 rounded-lg overflow-hidden shrink-0">
                        <Image
                          src={item.image}
                          alt={item.title}
                          width={64}
                          height={64}
                          className="object-cover w-full h-full"
                        />
                      </div>
                      <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-shopify-text-secondary text-white text-xs rounded-full flex items-center justify-center font-bold">
                        {item.quantity}
                      </span>
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium text-shopify-text truncate">{item.title}</p>
                      {Object.values(item.selectedOptions).length > 0 && (
                        <p className="text-xs text-shopify-text-secondary">
                          {Object.values(item.selectedOptions).join(" / ")}
                        </p>
                      )}
                    </div>
                    <p className="text-sm font-semibold text-shopify-text shrink-0">
                      {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
              <div className="mt-4 pt-4 border-t border-shopify-border space-y-2">
                <div className="flex justify-between text-sm text-shopify-text-secondary">
                  <span>Subtotal</span>
                  <span className="text-shopify-text">{formatPrice(subtotal)}</span>
                </div>
                <div className="flex justify-between text-sm text-shopify-text-secondary">
                  <span>Shipping</span>
                  <span className={shipping === 0 ? "text-shopify-green font-medium" : "text-shopify-text"}>
                    {shipping === 0 ? "FREE" : formatPrice(shipping)}
                  </span>
                </div>
                <div className="flex justify-between text-sm text-shopify-text-secondary">
                  <span>Tax (8%)</span>
                  <span className="text-shopify-text">{formatPrice(tax)}</span>
                </div>
                <div className="flex justify-between font-bold text-shopify-text pt-2 border-t border-shopify-border">
                  <span>Total</span>
                  <span>{formatPrice(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
