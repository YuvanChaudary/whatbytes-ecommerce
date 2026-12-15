"use client";

import { useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import { BRANDS, CATEGORIES, MAX_PRICE_SLIDER } from "@/data/products";

interface SidebarProps {
  selectedCategory: string;
  selectedBrand: string;
  minPrice?: number;
  maxPrice: number;
  onCategoryChange: (category: string) => void;
  onBrandChange: (brand: string) => void;
  onMaxPriceChange: (price: number) => void;
  onResetFilters: () => void;
}

export default function Sidebar({
  selectedCategory,
  selectedBrand,
  minPrice = 0,
  maxPrice,
  onCategoryChange,
  onBrandChange,
  onMaxPriceChange,
  onResetFilters,
}: SidebarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [priceDraft, setPriceDraft] = useState<string | null>(null);
  const sliderPercent = Math.min(100, Math.max(0, (maxPrice / MAX_PRICE_SLIDER) * 100));
  const hasActiveFilters =
    selectedCategory !== "All" ||
    selectedBrand !== "All" ||
    minPrice > 0 ||
    maxPrice !== MAX_PRICE_SLIDER;

  return (
    <aside className="w-full shrink-0 lg:w-64" aria-label="Product filters">
      {/* Mobile / Tablet Filter Toggle */}
      <div className="mb-4 flex items-center justify-between lg:hidden">
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-expanded={mobileOpen}
          className="inline-flex items-center gap-2 rounded-lg bg-[#0758a8] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#064a8e]"
        >
          <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
          <span>{mobileOpen ? "Hide Filters" : "Show Filters"}</span>
        </button>

        {hasActiveFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0758a8] hover:underline"
          >
            <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
            Reset
          </button>
        )}
      </div>

      <div className={`${mobileOpen ? "block" : "hidden"} space-y-5 lg:block`}>
        {/* Top Blue Filter Card matching Page 4 reference */}
        <div className="rounded-xl bg-[#0758a8] p-5 text-white shadow-sm">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">Filters</h2>
            {hasActiveFilters && (
              <button
                type="button"
                onClick={onResetFilters}
                title="Reset all filters"
                className="inline-flex items-center gap-1 rounded-md bg-white/15 px-2 py-1 text-xs font-medium text-white transition-colors hover:bg-white/25"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                Reset
              </button>
            )}
          </div>

          {/* Category Radio Group */}
          <div className="mt-4">
            <h3 className="text-sm font-semibold text-white/95">Category</h3>
            <div className="mt-2.5 space-y-2" role="radiogroup" aria-label="Filter by category">
              {CATEGORIES.map((category) => {
                const isSelected =
                  selectedCategory.toLowerCase() === category.toLowerCase();
                return (
                  <label
                    key={category}
                    className="flex cursor-pointer items-center gap-2.5 text-sm text-white/95 transition-opacity hover:opacity-100"
                  >
                    <input
                      type="radio"
                      name="sidebar-category"
                      value={category}
                      checked={isSelected}
                      onChange={() => onCategoryChange(category)}
                      className="peer sr-only"
                    />
                    <span
                      aria-hidden="true"
                      className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-white peer-focus-visible:ring-offset-1 peer-focus-visible:ring-offset-[#0758a8] ${
                        isSelected
                          ? "border-white bg-white/20"
                          : "border-white/55 bg-transparent"
                      }`}
                    >
                      {isSelected && (
                        <span className="h-1.5 w-1.5 rounded-full bg-white" />
                      )}
                    </span>
                    <span className={isSelected ? "font-semibold text-white" : "text-white/90"}>
                      {category}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Price Range Slider */}
          <div className="mt-6">
            <div className="flex items-center justify-between">
              <label htmlFor="price-range-slider" className="text-sm font-semibold text-white/95">
                Price
              </label>
              <span className="text-xs font-medium text-white/90">Up to ${maxPrice}</span>
            </div>
            <div className="mt-3">
              <input
                id="price-range-slider"
                type="range"
                min={0}
                max={MAX_PRICE_SLIDER}
                step={10}
                value={Math.min(maxPrice, MAX_PRICE_SLIDER)}
                onChange={(e) => onMaxPriceChange(Number(e.target.value))}
                style={{
                  background: `linear-gradient(to right, #ffffff ${sliderPercent}%, rgba(255,255,255,0.3) ${sliderPercent}%)`,
                }}
                className="sidebar-range"
              />
              <div className="mt-2 flex items-center justify-between text-xs font-medium text-white/90">
                <span>0</span>
                <span>{MAX_PRICE_SLIDER}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom White Filter Card matching Page 4 reference (Brand + Max Price input) */}
        <div className="rounded-xl border border-slate-200/80 bg-white p-5 text-slate-900 shadow-sm">
          <h3 className="text-lg font-bold tracking-tight text-slate-900">Brand</h3>
          <div className="mt-3 space-y-2" role="radiogroup" aria-label="Filter by brand">
            {BRANDS.map((brand) => {
              const isSelected = selectedBrand.toLowerCase() === brand.toLowerCase();
              return (
                <label
                  key={brand}
                  className="flex cursor-pointer items-center gap-2.5 text-sm text-slate-700 hover:text-slate-950"
                >
                  <input
                    type="radio"
                    name="sidebar-brand"
                    value={brand}
                    checked={isSelected}
                    onChange={() => onBrandChange(brand)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className={`flex h-4 w-4 items-center justify-center rounded-full border-2 transition-colors peer-focus-visible:ring-2 peer-focus-visible:ring-[#0758a8] peer-focus-visible:ring-offset-1 ${
                      isSelected
                        ? "border-[#0758a8] bg-white"
                        : "border-slate-300 bg-white"
                    }`}
                  >
                    {isSelected && (
                      <span className="h-2 w-2 rounded-full bg-[#0758a8]" />
                    )}
                  </span>
                  <span className={isSelected ? "font-semibold text-slate-900" : ""}>
                    {brand}
                  </span>
                </label>
              );
            })}
          </div>

          <div className="mt-5 border-t border-slate-100 pt-4">
            <label
              htmlFor="max-price-input"
              className="block text-sm font-bold text-slate-900"
            >
              Max Price ($)
            </label>
            <input
              id="max-price-input"
              type="number"
              min={0}
              max={5000}
              step={10}
              value={priceDraft !== null ? priceDraft : String(maxPrice)}
              onChange={(e) => {
                const raw = e.target.value;
                setPriceDraft(raw);
                if (raw.trim() === "") return;
                const parsed = Number(raw);
                if (!Number.isNaN(parsed)) {
                  onMaxPriceChange(Math.max(0, Math.min(5000, parsed)));
                }
              }}
              onBlur={() => setPriceDraft(null)}
              className="mt-2 w-full rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-sm font-medium text-slate-800 outline-none transition-colors focus:border-[#0758a8] focus:bg-white"
            />
          </div>
        </div>
      </div>
    </aside>
  );
}
