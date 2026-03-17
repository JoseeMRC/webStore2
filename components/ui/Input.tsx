import { cn } from "@/lib/utils";
import { InputHTMLAttributes, forwardRef } from "react";

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ className, label, error, id, ...props }, ref) => {
    return (
      <div className="w-full">
        {label && (
          <label
            htmlFor={id}
            className="block text-sm font-medium text-shopify-text mb-1"
          >
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={id}
          className={cn(
            "w-full px-3 py-2.5 border rounded-md text-sm text-shopify-text placeholder-gray-400 bg-white",
            "focus:outline-none focus:ring-2 focus:ring-shopify-text focus:border-transparent",
            "transition-colors",
            error
              ? "border-shopify-critical"
              : "border-shopify-border hover:border-gray-400",
            className
          )}
          {...props}
        />
        {error && (
          <p className="mt-1 text-xs text-shopify-critical">{error}</p>
        )}
      </div>
    );
  }
);

Input.displayName = "Input";
export default Input;
