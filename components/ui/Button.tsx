"use client";
import { cn } from "@/lib/utils";
import { ButtonHTMLAttributes, forwardRef } from "react";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "destructive";
  size?: "sm" | "md" | "lg" | "xl" | "icon";
  loading?: boolean;
  fullWidth?: boolean;
}

const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      loading = false,
      fullWidth = false,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const variants = {
      primary:
        "bg-shopify-text text-white hover:bg-black active:scale-[0.98] transition-all",
      secondary:
        "bg-shopify-green text-white hover:bg-shopify-green-dark active:scale-[0.98] transition-all",
      outline:
        "border border-shopify-text text-shopify-text hover:bg-shopify-text hover:text-white transition-all",
      ghost:
        "text-shopify-text hover:bg-gray-100 transition-all",
      destructive:
        "bg-shopify-critical text-white hover:bg-red-700 transition-all",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-sm rounded",
      md: "px-5 py-2.5 text-sm rounded-md",
      lg: "px-6 py-3 text-base rounded-md",
      xl: "px-8 py-4 text-base rounded-md",
      icon: "p-2 rounded-md",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center gap-2 font-medium disabled:opacity-50 disabled:cursor-not-allowed select-none",
          variants[variant],
          sizes[size],
          fullWidth && "w-full",
          className
        )}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="animate-spin h-4 w-4"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
            />
          </svg>
        )}
        {children}
      </button>
    );
  }
);

Button.displayName = "Button";
export default Button;
