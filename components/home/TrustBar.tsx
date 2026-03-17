import { Truck, RotateCcw, ShieldCheck, Headphones } from "lucide-react";

const features = [
  {
    icon: Truck,
    title: "Free Shipping",
    description: "On orders over $75",
  },
  {
    icon: RotateCcw,
    title: "Easy Returns",
    description: "30-day return policy",
  },
  {
    icon: ShieldCheck,
    title: "Secure Checkout",
    description: "SSL encrypted payments",
  },
  {
    icon: Headphones,
    title: "24/7 Support",
    description: "We're always here to help",
  },
];

export default function TrustBar() {
  return (
    <section className="bg-shopify-bg border-y border-shopify-border">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="flex flex-col sm:flex-row items-center sm:items-start gap-3 text-center sm:text-left"
            >
              <div className="w-10 h-10 rounded-full bg-shopify-text flex items-center justify-center shrink-0">
                <feature.icon size={18} className="text-white" />
              </div>
              <div>
                <p className="font-semibold text-shopify-text text-sm">
                  {feature.title}
                </p>
                <p className="text-xs text-shopify-text-secondary mt-0.5">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
