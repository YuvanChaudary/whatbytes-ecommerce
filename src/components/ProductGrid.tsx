"use client";

import { PackageSearch } from "lucide-react";
import { Product } from "@/types/product";
import ProductCard from "./ProductCard";

interface ProductGridProps {
  products: Product[];
  allowFeaturedSpan?: boolean;
  onAddToCart?: (product: Product) => void;
  onResetFilters?: () => void;
}

export default function ProductGrid({
  products,
  allowFeaturedSpan = true,
  onAddToCart,
  onResetFilters,
}: ProductGridProps) {
  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-blue-50 text-[#0758a8]">
          <PackageSearch className="h-7 w-7" aria-hidden="true" />
        </div>
        <h3 className="mt-4 text-lg font-bold text-slate-900">
          No products found
        </h3>
        <p className="mt-1.5 max-w-sm text-sm text-slate-600">
          We couldn&apos;t find any products matching your active category, brand, price, or search filters.
        </p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 cursor-pointer rounded-lg bg-[#0758a8] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#064a8e]"
          >
            Clear All Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          featuredLayout={Boolean(allowFeaturedSpan && product.featured)}
          onAddToCart={onAddToCart}
        />
      ))}
    </div>
  );
}
