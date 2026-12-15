import { Product } from "@/types/product";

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
