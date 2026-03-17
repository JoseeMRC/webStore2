"use client";
import { useState } from "react";
import { ChevronDown, ChevronUp, X, SlidersHorizontal } from "lucide-react";
import { cn } from "@/lib/utils";

interface FilterProps {
  onFilterChange: (filters: ActiveFilters) => void;
  onSortChange: (sort: string) => void;
  sort: string;
  productCount: number;
}

export interface ActiveFilters {
  priceRange: [number, number];
  sizes: string[];
  colors: string[];
  inStock: boolean;
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL", "6", "7", "8", "9", "10", "11", "28", "30", "32", "34", "36"];
const COLORS = ["White", "Black", "Navy", "Gray", "Camel", "Ivory", "Blush", "Sage", "Tan", "Cognac"];
const SORT_OPTIONS = [
  { value: "featured", label: "Featured" },
  { value: "newest", label: "Newest" },
  { value: "price-asc", label: "Price: Low to High" },
  { value: "price-desc", label: "Price: High to Low" },
  { value: "rating", label: "Top Rated" },
  { value: "bestselling", label: "Best Selling" },
];

function FilterSection({
  title,
  children,
  defaultOpen = true,
}: {
  title: string;
  children: React.ReactNode;
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="border-b border-shopify-border pb-4 mb-4">
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-2 font-medium text-sm text-shopify-text hover:text-shopify-green transition-colors"
      >
        {title}
        {open ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
      </button>
      {open && <div className="mt-3">{children}</div>}
    </div>
  );
}

export default function ProductFilters({
  onFilterChange,
  onSortChange,
  sort,
  productCount,
}: FilterProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [filters, setFilters] = useState<ActiveFilters>({
    priceRange: [0, 500],
    sizes: [],
    colors: [],
    inStock: false,
  });

  const updateFilters = (partial: Partial<ActiveFilters>) => {
    const next = { ...filters, ...partial };
    setFilters(next);
    onFilterChange(next);
  };

  const toggleArray = (arr: string[], val: string) =>
    arr.includes(val) ? arr.filter((v) => v !== val) : [...arr, val];

  const activeCount =
    filters.sizes.length +
    filters.colors.length +
    (filters.inStock ? 1 : 0) +
    (filters.priceRange[1] < 500 ? 1 : 0);

  const resetFilters = () => {
    const reset: ActiveFilters = { priceRange: [0, 500], sizes: [], colors: [], inStock: false };
    setFilters(reset);
    onFilterChange(reset);
  };

  const FilterContent = () => (
    <>
      <FilterSection title="Availability">
        <label className="flex items-center gap-2 cursor-pointer">
          <input
            type="checkbox"
            checked={filters.inStock}
            onChange={(e) => updateFilters({ inStock: e.target.checked })}
            className="rounded border-gray-300 text-shopify-green focus:ring-shopify-green"
          />
          <span className="text-sm text-shopify-text">In Stock Only</span>
        </label>
      </FilterSection>

      <FilterSection title="Price Range">
        <div className="space-y-3">
          <input
            type="range"
            min={0}
            max={500}
            value={filters.priceRange[1]}
            onChange={(e) =>
              updateFilters({ priceRange: [0, Number(e.target.value)] })
            }
            className="w-full accent-shopify-text"
          />
          <div className="flex justify-between text-xs text-shopify-text-secondary">
            <span>$0</span>
            <span className="font-medium text-shopify-text">
              Up to ${filters.priceRange[1]}
            </span>
          </div>
        </div>
      </FilterSection>

      <FilterSection title="Size">
        <div className="flex flex-wrap gap-1.5">
          {SIZES.map((size) => (
            <button
              key={size}
              onClick={() =>
                updateFilters({ sizes: toggleArray(filters.sizes, size) })
              }
              className={cn(
                "px-2.5 py-1 text-xs border rounded transition-all",
                filters.sizes.includes(size)
                  ? "bg-shopify-text text-white border-shopify-text"
                  : "border-shopify-border text-shopify-text hover:border-shopify-text"
              )}
            >
              {size}
            </button>
          ))}
        </div>
      </FilterSection>

      <FilterSection title="Color">
        <div className="flex flex-wrap gap-2">
          {COLORS.map((color) => (
            <button
              key={color}
              onClick={() =>
                updateFilters({ colors: toggleArray(filters.colors, color) })
              }
              className={cn(
                "px-3 py-1 text-xs border rounded-full transition-all",
                filters.colors.includes(color)
                  ? "bg-shopify-text text-white border-shopify-text"
                  : "border-shopify-border text-shopify-text hover:border-shopify-text"
              )}
            >
              {color}
            </button>
          ))}
        </div>
      </FilterSection>
    </>
  );

  return (
    <>
      {/* Desktop sidebar */}
      <div className="hidden lg:block w-60 shrink-0">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-shopify-text">Filters</h3>
          {activeCount > 0 && (
            <button
              onClick={resetFilters}
              className="text-xs text-shopify-green hover:underline flex items-center gap-1"
            >
              <X size={12} /> Clear all
            </button>
          )}
        </div>
        <FilterContent />
      </div>

      {/* Mobile filter bar */}
      <div className="lg:hidden flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileOpen(true)}
            className="flex items-center gap-2 px-4 py-2 border border-shopify-border rounded-md text-sm font-medium hover:bg-shopify-bg transition-colors"
          >
            <SlidersHorizontal size={16} />
            Filters
            {activeCount > 0 && (
              <span className="w-5 h-5 bg-shopify-text text-white text-xs rounded-full flex items-center justify-center">
                {activeCount}
              </span>
            )}
          </button>
          <p className="text-sm text-shopify-text-secondary">
            {productCount} products
          </p>
        </div>
        <select
          value={sort}
          onChange={(e) => onSortChange(e.target.value)}
          className="text-sm border border-shopify-border rounded-md px-3 py-2 bg-white focus:outline-none focus:ring-1 focus:ring-shopify-text"
        >
          {SORT_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>
      </div>

      {/* Mobile drawer */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />
          <div className="absolute right-0 top-0 h-full w-80 bg-white shadow-xl flex flex-col animate-slide-in-right">
            <div className="flex items-center justify-between px-5 py-4 border-b border-shopify-border">
              <h3 className="font-semibold">Filters</h3>
              <button onClick={() => setMobileOpen(false)}>
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <FilterContent />
            </div>
            <div className="px-5 py-4 border-t border-shopify-border flex gap-3">
              <button
                onClick={resetFilters}
                className="flex-1 py-2.5 border border-shopify-border rounded-md text-sm font-medium hover:bg-shopify-bg"
              >
                Clear All
              </button>
              <button
                onClick={() => setMobileOpen(false)}
                className="flex-1 py-2.5 bg-shopify-text text-white rounded-md text-sm font-medium hover:bg-black"
              >
                Apply Filters
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

export { SORT_OPTIONS };
