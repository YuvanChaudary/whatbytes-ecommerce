import { Product } from "@/types/product";

export interface FilterCriteria {
  category: string;
  brand: string;
  minPrice: number;
  maxPrice: number;
  searchQuery: string;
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
