# Whatbytes E-Commerce Application

A responsive, production-quality mini e-commerce web application built for the **Whatbytes Frontend Developer Intern Assignment** using **Next.js (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, **React Context API**, **Browser `localStorage`**, and **Lucide React**.

---

## 1. Project Overview

**Whatbytes Store** provides a complete client-side storefront workflow modeled closely after the assignment's reference UI:

- **Home Page (`/`):** Blue header with logo, search bar, dynamic cart badge, and profile menu; blue/white left filter sidebar; 3/2/1 responsive product listing grid; and dark navy footer.
- **Dynamic Product Detail Pages (`/product/[id]`):** Dedicated product pages with image display, metadata, highlights, customer reviews, quantity selector, and duplicate-safe `Add to Cart` action.
- **Shopping Cart Page (`/cart`):** Shared cart listing with quantity controls, item removal, integer-cents subtotal/shipping/total calculation, and `localStorage` persistence across reloads.

---

## 2. Technology Stack

| Technology | Version / Role |
| :--- | :--- |
| **Next.js** | `16.5.2` (App Router, Turbopack, `cacheComponents`, `partialPrefetching`) |
| **React & React DOM** | `19.3.1` (`useMemo`, `useCallback`, `useRef`, `useSyncExternalStore`) |
| **TypeScript** | `5.x` (strict typing across product catalog, filters, and cart state) |
| **Tailwind CSS** | `4.3.3` (`@tailwindcss/turbopack` + custom range slider styles) |
| **Lucide React** | `1.92.0` (UI icons across header, sidebar, product cards, detail view, and cart) |
| **React Context API** | Shared `CartProvider` and `useCart()` hook across all routes |
| **Browser `localStorage`** | Client-side cart persistence (`whatbytes-ecommerce-cart-v1`) |
| **Node.js Test Runner** | `node --test` unit test suite (`tests/filters.test.mjs`) |

---

## 3. Application Features

- Responsive Home Page matching the reference layout (`3` columns desktop, `2` columns tablet, `1` column mobile, with a 2-column featured desktop card for `Smartphone`)
- Category filtering (`All`, `Electronics`, `Clothing`, `Home`) and optional Brand filtering (`Apple`, `Sony`, `Nike`, `Ray-Ban`, `Nordace`, `Dyson`, `Breville`, `Muji`)
- Price range filtering (`0–1000` slider and `0–5000` numeric `Max Price ($)` input)
- Case-insensitive, partial string-matching search (`SearchBar`)
- Combined filter execution with dismissible active-filter chips and empty-state reset (`"No products found"`)
- Bidirectional URL query parameter synchronization (`/?category=electronics&price=0-1000`) with reload and browser Back/Forward support
- Dynamic Next.js product detail pages (`/product/[id]`) with `notFound()` handling
- Quantity selection (`1–99`) and double-click-guarded `Add to Cart` feedback
- Full Shopping Cart page (`/cart`) with `+`/`-` controls, item removal, clear cart, free-shipping threshold (`$50+`), and `"Your cart is empty"` state
- Hydration-safe `localStorage` cart persistence synchronized with the header cart badge

---

## 4. How Each Logic Was Implemented

### A. Category Filtering

Category constants (`CATEGORIES`) and product records are stored in `src/data/products.ts`. `Storefront` (`src/components/Storefront.tsx`) reads the active category from URL search parameters via `normalizeCategoryParam` (`src/utils/filters.ts`), which maps URL values case-insensitively back to canonical category names (`"All"`, `"Electronics"`, `"Clothing"`, `"Home"`), and passes the filtered list through `filterByCategoryAndBrand`. Clicking a category radio in `Sidebar` (`src/components/Sidebar.tsx`) or a category link in `Footer` (`src/components/Footer.tsx`) updates the URL and re-runs `filterProducts` inside `useMemo`.

```ts
// src/utils/filters.ts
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
```

### B. Price Range Filtering

Price boundaries (`minPrice`, `maxPrice`) are parsed from `?price=...` by `parsePriceParam` (`src/utils/filters.ts`), defaulting to `0–1000` (`MAX_PRICE_SLIDER`). Malformed inputs (such as `"-"`, `"100-"`, `"-500"`, or non-numeric strings) fall back safely to `0–1000`. `Sidebar` exposes both the `0–1000` range slider and a `0–5000` numeric `Max Price ($)` input, while `filterByPriceRange` applies inclusive boundary checks (`product.price >= minPrice && product.price <= maxPrice`) before combining with category, brand, and search results.

```ts
// src/utils/filters.ts
export function filterByPriceRange(
  items: Product[],
  minPrice: number,
  maxPrice: number
): Product[] {
  return items.filter(
    (product) => product.price >= minPrice && product.price <= maxPrice
  );
}
```

### C. Search Filtering – String Matching

`SearchBar` (`src/components/SearchBar.tsx`) captures user input in the header and syncs `?q=...` to the URL on `/` (or navigates to `/?q=...` from `/product/[id]` or `/cart`). `filterBySearch` (`src/utils/filters.ts`) trims leading/trailing whitespace, converts the query to lowercase, and checks partial `.includes()` matches across four fields: `title`, `description`, `category`, and `brand`. `filterProducts` chains category/brand filtering, price filtering, and search together so every filter refines the same result set.

```ts
// src/utils/filters.ts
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
```

### D. URL-Based Filter Synchronization

URL query parameters are the single source of truth for Home Page filter state using Next.js `useSearchParams`, `useRouter`, and `usePathname` (inside a `<Suspense>` boundary in `src/app/page.tsx` and `src/components/Header.tsx`).

- **Reading & Restoring State:** `Storefront` derives `selectedCategory`, `selectedBrand`, `minPrice`, `maxPrice`, and `searchQuery` directly from `useSearchParams()`. Opening `/?category=electronics&price=0-1000` directly or refreshing the browser immediately restores `Electronics` + `$0–$1000` without any `useEffect` sync loop.
- **Updating & Browser History:** Discrete actions (category, brand, chip removal, reset, search submit/clear) call `router.push(..., { scroll: false })` so browser **Back** and **Forward** traverse filter states cleanly, while rapid slider drags/keystrokes throttle history pushes (`router.replace` within `400ms` on slider changes) and omit default parameters cleanly.

```ts
// src/components/Storefront.tsx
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
  if (nextCategory !== "All") params.set("category", nextCategory.toLowerCase());
  if (nextBrand !== "All") params.set("brand", nextBrand.toLowerCase());
  if (nextMinPrice > 0 || nextMaxPrice !== MAX_PRICE_SLIDER) {
    params.set("price", `${nextMinPrice}-${nextMaxPrice}`);
  }
  if (nextQuery.trim()) params.set("q", nextQuery.trim());

  const qs = params.toString();
  const target = qs ? `/?${qs}` : "/";
  const current = searchParams.toString() ? `/?${searchParams.toString()}` : "/";
  if (target === current) return;

  if (historyMode === "push") {
    router.push(target, { scroll: false });
  } else {
    router.replace(target, { scroll: false });
  }
};
```

### E. Cart State Management

React Context API (`CartProvider` and `useCart` in `src/context/CartContext.tsx`) was chosen over Redux/Zustand because the assignment requires lightweight client-side shared state without extra state libraries. `CartProvider` wraps the entire app in `src/app/layout.tsx`, keeping `Header` (badge count), `Storefront` (quick Add to Cart), `ProductDetailView` (Add to Cart with quantity), and `CartPage` (item management and order summary) synchronized on a single source of truth.

- **Adding & Deduplication:** `addItem(product, quantity)` increments the existing item's `quantity` (capped at `99`) when `product.id` already exists in the cart, or appends a new entry.
- **Updating & Removing:** `updateQuantity(productId, quantity)` clamps `1–99` (or removes when `<= 0`), while `removeItem` and `clearCart` update storage immediately.
- **Precision Totals:** `subtotal` computes integer cents (`Math.round(entry.product.price * 100) * entry.quantity`) before dividing by `100` to prevent floating-point drift.

```tsx
// src/context/CartContext.tsx
const addItem = useCallback((product: Product, quantity = 1) => {
  const safeQuantity = Math.max(1, Math.floor(quantity));
  const current = parseStoredCart(getCartSnapshot());
  const existing = current.find((entry) => entry.product.id === product.id);

  const next = existing
    ? current.map((entry) =>
        entry.product.id === product.id
          ? { ...entry, quantity: Math.min(99, entry.quantity + safeQuantity) }
          : entry
      )
    : [...current, { product, quantity: Math.min(99, safeQuantity) }];

  writeCartToStorage(next);
}, []);
```

### F. Dynamic Routing

Dynamic product pages are implemented in `src/app/product/[id]/page.tsx`. Next.js passes `params: Promise<{ id: string }>`, which is awaited and looked up via `getProductById(id)` (`src/data/products.ts`). `generateStaticParams()` pre-generates static routes for all 11 catalog products, `generateMetadata()` sets per-product titles/descriptions, and `ProductCard` links directly via `<Link href={/product/${product.id}}>`. When an unknown ID is requested, `notFound()` renders `src/app/product/[id]/not-found.tsx`.

```tsx
// src/app/product/[id]/page.tsx
export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { id } = await params;
  const product = getProductById(id);

  if (!product) {
    notFound();
  }

  const relatedProducts = products
    .filter(
      (item) => item.category === product.category && item.id !== product.id
    )
    .slice(0, 3);

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <ProductDetailView product={product} relatedProducts={relatedProducts} />
    </main>
  );
}
```

### G. Conditional Rendering

Each route handles empty, invalid, and populated states explicitly:

- **Home Page (`ProductGrid.tsx`):** Renders the responsive product grid when `products.length > 0`, or a `"No products found"` panel with `"Clear All Filters"` when `products.length === 0`.
- **Product Detail Page (`src/app/product/[id]/page.tsx`, `not-found.tsx`, `ProductDetailView.tsx`):** Renders the full product view for valid IDs, renders `ProductNotFound` (`"Product Not Found"`) on invalid IDs, renders the thumbnail gallery only when `galleryImages.length > 1`, and omits the reviews section if `product.reviews.length === 0`.
- **Cart Page (`src/app/cart/page.tsx`):** Renders a loading skeleton before hydration (`!isHydrated`), an `"Order Confirmed!"` panel after demo checkout (`orderPlaced`), `"Your cart is empty"` with `"Continue Shopping"` when `items.length === 0`, and the item list + Order Summary otherwise.

```tsx
// src/components/ProductGrid.tsx
if (products.length === 0) {
  return (
    <div className="flex flex-col items-center justify-center rounded-xl border border-slate-200/80 bg-white px-6 py-16 text-center shadow-sm">
      <PackageSearch className="h-7 w-7 text-[#0758a8]" aria-hidden="true" />
      <h3 className="mt-4 text-lg font-bold text-slate-900">No products found</h3>
      {onResetFilters && (
        <button type="button" onClick={onResetFilters}>
          Clear All Filters
        </button>
      )}
    </div>
  );
}
```

### H. `localStorage` Persistence

`CartContext.tsx` persists only minimal item references (`{ product: { id }, quantity }`) under `whatbytes-ecommerce-cart-v1` via `writeCartToStorage` whenever items are added, updated, removed, or cleared.

- **Hydration Safety:** `useSyncExternalStore` reads `"[]"` on the server (`getCartServerSnapshot`) and `localStorage` on the client (`getCartSnapshot`), plus `isHydrated` (`false` on server, `true` on client), eliminating React hydration mismatches without `setState` inside `useEffect`.
- **Resilience & Cross-Tab Sync:** `parseStoredCart` safely catches malformed JSON, validates each `product.id` against `getProductById`, rejects non-positive quantities, and merges duplicate IDs. Subscriptions listen to both `"storage"` and custom `"whatbytes-cart-updated"` events so `Header` and `/cart` update immediately.

```ts
// src/context/CartContext.tsx
const rawCartJson = useSyncExternalStore(
  subscribeToCart,
  getCartSnapshot,
  getCartServerSnapshot
);

const isHydrated = useSyncExternalStore(
  subscribeHydration,
  () => true,
  () => false
);
```

---

## 5. Application Architecture

```text
├── docs/
│   └── screenshots/                # Verified UI screenshots for documentation
├── public/
│   └── images/products/            # 11 studio-style SVG product illustrations
├── src/
│   ├── app/
│   │   ├── cart/
│   │   │   └── page.tsx            # Shopping Cart route (/cart)
│   │   ├── product/
│   │   │   └── [id]/
│   │   │       ├── not-found.tsx   # Invalid product ID 404 UI
│   │   │       └── page.tsx        # Dynamic Product Detail route (/product/[id])
│   │   ├── globals.css             # Tailwind v4 theme tokens & range slider CSS
│   │   ├── layout.tsx              # Root layout wrapping CartProvider, Header & Footer
│   │   └── page.tsx                # Home Page (/) with Suspense boundary
│   ├── components/
│   │   ├── Footer.tsx              # Navy footer, category links & About/Contact modal
│   │   ├── Header.tsx              # Blue header, SearchBar, Cart badge & profile menu
│   │   ├── ProductCard.tsx         # Standard card & desktop 2-col featured card
│   │   ├── ProductDetailView.tsx   # Image view, details, quantity & double-click guard
│   │   ├── ProductGrid.tsx         # Responsive 3/2/1 grid & empty state
│   │   ├── QuantitySelector.tsx    # Reusable -/+ quantity control (min 1, max 99)
│   │   ├── SearchBar.tsx           # URL-synced search input
│   │   ├── Sidebar.tsx             # Blue & white filter cards + mobile toggle
│   │   └── Storefront.tsx          # Coordinates URL params, filterProducts & grid
│   ├── context/
│   │   └── CartContext.tsx         # Shared cart state & localStorage persistence
│   ├── data/
│   │   └── products.ts             # 11-item catalog, CATEGORIES, BRANDS & getProductById
│   ├── types/
│   │   └── product.ts              # Product, ProductReview, ProductCategory & CartItem
│   └── utils/
│       └── filters.ts              # Pure filtering & URL param normalization helpers
└── tests/
    └── filters.test.mjs            # Unit tests for catalog, filters & URL parsing
```

---

## 6. Application Flow

1. User opens `/` (`HomePage` renders `Storefront` inside `<Suspense>`).
2. `Storefront` reads URL parameters via `useSearchParams()` and computes `filteredProducts` from `products`.
3. User clicks a category (`Sidebar`), adjusts max price (`0–1000` slider or numeric input), selects a brand, or types into `SearchBar`.
4. `Storefront` / `SearchBar` synchronizes active filters into URL query parameters (`/?category=...&price=...&q=...`) using `router.push` / `router.replace`.
5. User clicks a `ProductCard` to navigate to `/product/[id]`.
6. Next.js resolves `params.id` with `getProductById(id)` (or renders `not-found.tsx` if invalid).
7. User adjusts quantity with `QuantitySelector` and clicks `Add to Cart`.
8. `CartContext.addItem` updates cart state and writes `{ product: { id }, quantity }` to `localStorage`.
9. `Header` immediately reflects the updated `totalItems` badge across all pages.
10. User navigates to `/cart`, increments/decrements quantities or removes items, and sees integer-cents Subtotal, Shipping (`Free` at `$50+`, `$9.99` below `$50`), and Total update immediately.
11. Reloading the browser restores both URL-based filters on `/` and `localStorage` cart contents across `/`, `/product/[id]`, and `/cart`.

---

## 7. Installation and Local Development

**Prerequisites:** Node.js `>= 20` (verified on `v22.23.5`) and `npm`.

```bash
# 1. Clone the repository
git clone https://github.com/YuvanChaudary/whatbytes-ecommerce.git
cd whatbytes-ecommerce

# 2. Install dependencies
npm install

# 3. Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

```bash
# 4. Run unit tests, TypeScript check, ESLint, and production build
npm test
npx tsc --noEmit
npm run lint
npm run build
npm start
```

---

## 8. Screenshots and Live Demo

- **GitHub Repository:** [https://github.com/YuvanChaudary/whatbytes-ecommerce](https://github.com/YuvanChaudary/whatbytes-ecommerce)
- **Live Vercel Deployment:** *Pending Vercel authentication — import `YuvanChaudary/whatbytes-ecommerce` at [vercel.com/new](https://vercel.com/new) and replace this line with your live `*.vercel.app` URL.*

### Home Page (`/`)
![Whatbytes Store Home Page](docs/screenshots/home-page.png)

### Product Detail Page (`/product/smartphone`)
![Whatbytes Store Product Detail Page](docs/screenshots/product-detail-page.png)

### Shopping Cart Page (`/cart`)
![Whatbytes Store Shopping Cart Page](docs/screenshots/cart-page.png)

---

## 9. Assignment Requirements Checklist

| Requirement | Verified Status |
| :--- | :--- |
| Responsive Home Page (`/`) matching reference layout | **Complete** |
| Category filtering (`All`, `Electronics`, `Clothing`, `Home`) | **Complete** |
| Price range filtering (`0–1000` slider & numeric max price) | **Complete** |
| Brand filtering (optional sidebar card) | **Complete** |
| Case-insensitive partial string search | **Complete** |
| Combined search, category, brand & price filtering | **Complete** |
| URL-based filter sync (`/?category=...&price=...`) + Back/Forward | **Complete** |
| Dynamic product routing (`/product/[id]`) + `notFound()` | **Complete** |
| Quantity selector & double-click-guarded Add to Cart | **Complete** |
| Shared React Context cart state & dynamic Header badge | **Complete** |
| Hydration-safe `localStorage` cart persistence | **Complete** |
| Complete Shopping Cart page (`/cart`) with empty state | **Complete** |
| Unit tests, TypeScript check, ESLint & `next build` | **Complete** |
| Live Vercel deployment URL | **Pending Vercel login / import** |
