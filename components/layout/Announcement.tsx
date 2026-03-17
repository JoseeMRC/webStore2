"use client";
import { useState } from "react";
import { X } from "lucide-react";

export default function Announcement() {
  const [visible, setVisible] = useState(true);
  if (!visible) return null;

  return (
    <div className="bg-shopify-text text-white text-xs py-2 px-4 flex items-center justify-center relative">
      <p className="text-center">
        Free shipping on orders over $75 &nbsp;·&nbsp;{" "}
        <span className="underline cursor-pointer">Shop Now</span>
      </p>
      <button
        onClick={() => setVisible(false)}
        className="absolute right-4 hover:opacity-70 transition-opacity"
      >
        <X size={14} />
      </button>
    </div>
  );
}
