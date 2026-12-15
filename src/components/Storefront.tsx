"use client";

import { useMemo, useRef } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { X } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { MAX_PRICE_SLIDER } from "@/data/products";
import { Product } from "@/types/product";
import {
  filterProducts,
  normalizeBrandParam,
  normalizeCategoryParam,
  parsePriceParam,
} from "@/utils/filters";
import ProductGrid from "./ProductGrid";
import Sidebar from "./Sidebar";

interface StorefrontProps {
  initialProducts: Product[];
}

export default function Storefront({ initialProducts }: StorefrontProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { addItem } = useCart();
  const lastPricePushRef = useRef(0);

  const selectedCategory = normalizeCategoryParam(searchParams.get("category"));
  const selectedBrand = normalizeBrandParam(searchParams.get("brand"));
  const { minPrice, maxPrice } = parsePriceParam(searchParams.get("price"));
  const searchQuery = searchParams.get("q") ?? "";

  const updateUrlParams = (
    updates: {
      category?: string;
      brand?: string;
      minPrice?: number;
      maxPrice?: number;
      q?: string;
    },
    historyMode: "push" | "replace" = "push"
  ) => {
    const nextCategory = updates.category ?? selectedCategory;
    const nextBrand = updates.brand ?? selectedBrand;
    const nextMinPrice = updates.minPrice ?? minPrice;
    const nextMaxPrice = updates.maxPrice ?? maxPrice;
    const nextQuery = updates.q !== undefined ? updates.q : searchQuery;

    const params = new URLSearchParams();

    if (nextCategory !== "All") {
      params.set("category", nextCategory.toLowerCase());
    }
    if (nextBrand !== "All") {
      params.set("brand", nextBrand.toLowerCase());
    }
    if (nextMinPrice > 0 || nextMaxPrice !== MAX_PRICE_SLIDER) {
      params.set("price", `${nextMinPrice}-${nextMaxPrice}`);
    }
    if (nextQuery.trim()) {
      params.set("q", nextQuery.trim());
    }

    const qs = params.toString();
    const target = qs ? `/?${qs}` : "/";
    const currentQs = searchParams.toString();
    const current = currentQs ? `/?${currentQs}` : "/";
    if (target === current) return;

    if (historyMode === "push") {
      router.push(target, { scroll: false });
    } else {
      router.replace(target, { scroll: false });
    }
  };

  const filteredProducts = useMemo(
    () =>
      filterProducts(initialProducts, {
        category: selectedCategory,
        brand: selectedBrand,
        minPrice,
        maxPrice,
        searchQuery,
      }),
    [initialProducts, selectedCategory, selectedBrand, minPrice, maxPrice, searchQuery]
  );

  const isDefaultView =
    selectedCategory === "All" &&
    selectedBrand === "All" &&
    minPrice === 0 &&
    maxPrice === MAX_PRICE_SLIDER &&
    !searchQuery.trim();

  const handleResetFilters = () => {
    if (searchParams.toString() === "") return;
    router.push("/", { scroll: false });
  };

  const handlePriceChange = (nextMax: number) => {
    const now = Date.now();
    const shouldPush = now - lastPricePushRef.current > 400;
    if (shouldPush) {
      lastPricePushRef.current = now;
    }
    updateUrlParams(
      { minPrice: 0, maxPrice: nextMax },
      shouldPush ? "push" : "replace"
    );
  };

  return (
    <>
      <Sidebar
        selectedCategory={selectedCategory}
        selectedBrand={selectedBrand}
        minPrice={minPrice}
        maxPrice={maxPrice}
        onCategoryChange={(category) => updateUrlParams({ category }, "push")}
        onBrandChange={(brand) => updateUrlParams({ brand }, "push")}
        onMaxPriceChange={handlePriceChange}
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
            {!isDefaultView && (
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                {selectedCategory !== "All" && (
                  <button
                    type="button"
                    onClick={() => updateUrlParams({ category: "All" })}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758a8] transition-colors hover:bg-blue-100"
                  >
                    Category: {selectedCategory}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {selectedBrand !== "All" && (
                  <button
                    type="button"
                    onClick={() => updateUrlParams({ brand: "All" })}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758a8] transition-colors hover:bg-blue-100"
                  >
                    Brand: {selectedBrand}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {(minPrice > 0 || maxPrice !== MAX_PRICE_SLIDER) && (
                  <button
                    type="button"
                    onClick={() =>
                      updateUrlParams({ minPrice: 0, maxPrice: MAX_PRICE_SLIDER })
                    }
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758a8] transition-colors hover:bg-blue-100"
                  >
                    Price: ${minPrice} – ${maxPrice}
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
                {searchQuery.trim() && (
                  <button
                    type="button"
                    onClick={() => updateUrlParams({ q: "" })}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758a8] transition-colors hover:bg-blue-100"
                  >
                    Search: &ldquo;{searchQuery.trim()}&rdquo;
                    <X className="h-3 w-3" aria-hidden="true" />
                  </button>
                )}
              </div>
            )}
          </div>
          <p className="text-sm text-slate-500">
            Showing {filteredProducts.length} of {initialProducts.length} products
          </p>
        </div>

        <ProductGrid
          products={filteredProducts}
          allowFeaturedSpan={isDefaultView}
          onAddToCart={(product) => addItem(product, 1)}
          onResetFilters={handleResetFilters}
        />
      </section>
    </>
  );
}
