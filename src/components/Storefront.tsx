"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { MAX_PRICE_SLIDER } from "@/data/products";
import { Product } from "@/types/product";
import { filterProducts } from "@/utils/filters";
import ProductGrid from "./ProductGrid";
import Sidebar from "./Sidebar";

interface StorefrontProps {
  initialProducts: Product[];
}

export default function Storefront({ initialProducts }: StorefrontProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const searchQuery = searchParams.get("q") ?? "";

  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_SLIDER);

  const filteredProducts = useMemo(
    () =>
      filterProducts(initialProducts, {
        category: selectedCategory,
        brand: selectedBrand,
        minPrice: 0,
        maxPrice,
        searchQuery,
      }),
    [initialProducts, selectedCategory, selectedBrand, maxPrice, searchQuery]
  );

  const isDefaultView =
    selectedCategory === "All" &&
    selectedBrand === "All" &&
    maxPrice === MAX_PRICE_SLIDER &&
    !searchQuery.trim();

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setMaxPrice(MAX_PRICE_SLIDER);
    if (searchQuery) {
      const nextParams = new URLSearchParams(searchParams.toString());
      nextParams.delete("q");
      const qs = nextParams.toString();
      router.replace(qs ? `/?${qs}` : "/", { scroll: false });
    }
  };

  return (
    <>
      <Sidebar
        selectedCategory={selectedCategory}
        selectedBrand={selectedBrand}
        maxPrice={maxPrice}
        onCategoryChange={setSelectedCategory}
        onBrandChange={setSelectedBrand}
        onMaxPriceChange={setMaxPrice}
        onResetFilters={handleResetFilters}
      />

      <section className="flex-1 min-w-0" aria-labelledby="product-listing-heading">
        <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h1
              id="product-listing-heading"
              className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]"
            >
              Product Listing
            </h1>
            {searchQuery.trim() && (
              <p className="mt-1 text-sm text-slate-600">
                Search results for{" "}
                <span className="font-semibold text-slate-900">
                  &ldquo;{searchQuery.trim()}&rdquo;
                </span>
              </p>
            )}
          </div>
          <p className="text-sm text-slate-500">
            Showing {filteredProducts.length} of {initialProducts.length} products
          </p>
        </div>

        <ProductGrid
          products={filteredProducts}
          allowFeaturedSpan={isDefaultView}
          onResetFilters={handleResetFilters}
        />
      </section>
    </>
  );
}
