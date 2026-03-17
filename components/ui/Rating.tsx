import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

interface RatingProps {
  value: number;
  count?: number;
  size?: "sm" | "md" | "lg";
  showCount?: boolean;
  className?: string;
}

export default function Rating({
  value,
  count,
  size = "sm",
  showCount = true,
  className,
}: RatingProps) {
  const starSizes = { sm: 12, md: 16, lg: 20 };
  const starSize = starSizes[size];

  return (
    <div className={cn("flex items-center gap-1", className)}>
      <div className="flex">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            size={starSize}
            className={cn(
              star <= Math.floor(value)
                ? "fill-amber-400 text-amber-400"
                : star - 0.5 <= value
                ? "fill-amber-200 text-amber-400"
                : "fill-gray-200 text-gray-300"
            )}
          />
        ))}
      </div>
      {showCount && count !== undefined && (
        <span className="text-xs text-shopify-text-secondary">
          ({count.toLocaleString()})
        </span>
      )}
    </div>
  );
}
