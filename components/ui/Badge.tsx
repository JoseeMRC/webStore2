import { cn } from "@/lib/utils";

interface BadgeProps {
  variant?: "sale" | "new" | "bestseller" | "limited" | "soldout";
  className?: string;
}

const badgeConfig = {
  sale: { label: "Sale", class: "bg-red-500 text-white" },
  new: { label: "New", class: "bg-shopify-green text-white" },
  bestseller: { label: "Best Seller", class: "bg-amber-500 text-white" },
  limited: { label: "Limited", class: "bg-purple-600 text-white" },
  soldout: { label: "Sold Out", class: "bg-gray-500 text-white" },
};

export default function Badge({ variant = "new", className }: BadgeProps) {
  const config = badgeConfig[variant];
  return (
    <span
      className={cn(
        "inline-block px-2 py-0.5 text-xs font-semibold uppercase tracking-wide rounded",
        config.class,
        className
      )}
    >
      {config.label}
    </span>
  );
}
