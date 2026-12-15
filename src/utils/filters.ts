import { BRANDS, CATEGORIES, MAX_PRICE_SLIDER } from "@/data/products";
import { Product } from "@/types/product";

export interface FilterCriteria {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
}

export function normalizeCategoryParam(raw: string | null): string {
  if (!raw) return "All";
  const match = CATEGORIES.find(
    (category) => category.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? "All";
}

export function normalizeBrandParam(raw: string | null): string {
  if (!raw) return "All";
  const match = BRANDS.find(
    (brand) => brand.toLowerCase() === raw.trim().toLowerCase()
  );
  return match ?? "All";
}

export function parsePriceParam(raw: string | null): {
  minPrice: number;
  maxPrice: number;
} {
  if (!raw) {
    return { minPrice: 0, maxPrice: MAX_PRICE_SLIDER };
  }

  const trimmed = raw.trim();
  if (!trimmed) {
    return { minPrice: 0, maxPrice: MAX_PRICE_SLIDER };
  }

  if (trimmed.includes("-")) {
    const parts = trimmed.split("-");
    if (parts.length !== 2) {
      return { minPrice: 0, maxPrice: MAX_PRICE_SLIDER };
    }
    const [minStr, maxStr] = parts;
    if (minStr.trim() === "" || maxStr.trim() === "") {
      return { minPrice: 0, maxPrice: MAX_PRICE_SLIDER };
    }
    const parsedMin = Number(minStr);
    const parsedMax = Number(maxStr);
    if (Number.isFinite(parsedMin) && Number.isFinite(parsedMax)) {
      const safeMin = Math.max(0, parsedMin);
      const safeMax = Math.max(safeMin, Math.min(5000, parsedMax));
      return { minPrice: safeMin, maxPrice: safeMax };
    }
  } else {
    const parsedMax = Number(trimmed);
    if (Number.isFinite(parsedMax)) {
      return {
        minPrice: 0,
        maxPrice: Math.max(0, Math.min(5000, parsedMax)),
      };
    }
  }

  return { minPrice: 0, maxPrice: MAX_PRICE_SLIDER };
}

export function filterByCategoryAndBrand(
  items: Product[],
  category: string,
  brand: string
): Product[] {
  const normalizedCategory = category.trim().toLowerCase();
  const normalizedBrand = brand.trim().toLowerCase();

  return items.filter((product) => {
    const matchesCategory =
      !normalizedCategory ||
      normalizedCategory === "all" ||
      product.category.toLowerCase() === normalizedCategory;

    const matchesBrand =
      !normalizedBrand ||
      normalizedBrand === "all" ||
      product.brand.toLowerCase() === normalizedBrand;

    return matchesCategory && matchesBrand;
  });
}

export function filterByPriceRange(
  items: Product[],
  minPrice: number,
  maxPrice: number
): Product[] {
  return items.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );
}

export function filterBySearch(
  items: Product[],
  searchQuery: string
): Product[] {
  const normalized = searchQuery.trim().toLowerCase();
  if (!normalized) return items;

  return items.filter(
    (product) =>
      product.title.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized) ||
      product.category.toLowerCase().includes(normalized) ||
      product.brand.toLowerCase().includes(normalized)
  );
}

export function filterProducts(
  items: Product[],
  criteria: FilterCriteria
): Product[] {
  const byCategoryAndBrand = filterByCategoryAndBrand(
    items,
    criteria.category,
    criteria.brand
  );
  const byPrice = filterByPriceRange(
    byCategoryAndBrand,
    criteria.minPrice,
    criteria.maxPrice
  );
  return filterBySearch(byPrice, criteria.searchQuery);
}
