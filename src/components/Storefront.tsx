"use client";

import { useMemo, useState } from "react";
import { MAX_PRICE_SLIDER } from "@/data/products";
import { Product } from "@/types/product";
import { filterByCategoryAndBrand, filterByPriceRange } from "@/utils/filters";
import ProductGrid from "./ProductGrid";
import Sidebar from "./Sidebar";

interface StorefrontProps {
  initialProducts: Product[];
}

export default function Storefront({ initialProducts }: StorefrontProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");
  const [selectedBrand, setSelectedBrand] = useState<string>("All");
  const [maxPrice, setMaxPrice] = useState<number>(MAX_PRICE_SLIDER);

  const filteredProducts = useMemo(() => {
    const byCategoryAndBrand = filterByCategoryAndBrand(
      initialProducts,
      selectedCategory,
      selectedBrand
    );
    return filterByPriceRange(byCategoryAndBrand, 0, maxPrice);
  }, [initialProducts, selectedCategory, selectedBrand, maxPrice]);

  const isDefaultView =
    selectedCategory === "All" &&
    selectedBrand === "All" &&
    maxPrice === MAX_PRICE_SLIDER;

  const handleResetFilters = () => {
    setSelectedCategory("All");
    setSelectedBrand("All");
    setMaxPrice(MAX_PRICE_SLIDER);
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
          <h1
            id="product-listing-heading"
            className="text-2xl font-bold tracking-tight text-slate-900 sm:text-[28px]"
          >
            Product Listing
          </h1>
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
