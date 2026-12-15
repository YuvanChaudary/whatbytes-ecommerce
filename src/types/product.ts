export type ProductCategory = "Electronics" | "Clothing" | "Home";

export interface ProductReview {
  id: string;
  author: string;
  rating: number;
  date: string;
  comment: string;
}

export interface Product {
  id: string;
  title: string;
  price: number;
  category: ProductCategory;
  brand: string;
  description: string;
  image: string;
  images: string[];
  rating: number;
  reviewCount: number;
  featured?: boolean;
  specs: string[];
  reviews: ProductReview[];
}

export interface CartItem {
  product: Product;
  quantity: number;
}
