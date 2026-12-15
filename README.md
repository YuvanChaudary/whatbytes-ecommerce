# Whatbytes Store — Mini E-Commerce Application

A responsive mini e-commerce web application built for the **Whatbytes Frontend Developer Intern Assignment** using **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **React Context API**, and **Lucide React**.

---

## Live Links

- **GitHub Repository:** [https://github.com/YuvanChaudary/whatbytes-ecommerce](https://github.com/YuvanChaudary/whatbytes-ecommerce)
- **Live Vercel Deployment:** *Pending Vercel authentication — deploy by importing this repository at [vercel.com/new](https://vercel.com/new) and replace this line with your live `*.vercel.app` URL.*

---

## Features

- **Home Page (`/`)**
  - Responsive header with logo, centered product search bar, dynamic cart count badge, and user profile menu
  - Left filter sidebar with blue category & price-range (`0–1000`) filter card plus complementary brand & max-price filter card
  - Responsive product grid (`3` columns on desktop, `2` on tablet, `1` on mobile), including a 2-column featured product layout for `Smartphone`
  - Dark navy 3-column footer with quick category links, `About Us` / `Contact` info modal, social media links, and copyright notice
- **Filtering, Search & URL Synchronization**
  - Category filtering (`All`, `Electronics`, `Clothing`, `Home`)
  - Brand filtering (`Apple`, `Sony`, `Nike`, `Ray-Ban`, `Nordace`, `Dyson`, `Breville`, `Muji`)
  - Price-range filtering via range slider and numeric max-price input
  - Case-insensitive string-matching search across titles, descriptions, categories, and brands
  - Combined filter execution with dismissible active-filter pills and empty-state fallback
  - Bidirectional URL query parameter synchronization (e.g. `/?category=electronics&price=0-500&q=watch`) with full state restoration on page refresh or direct URL entry
- **Dynamic Product Detail Pages (`/product/[id]`)**
  - Interactive multi-image gallery, product title, price, category badge, brand, rating stars, key specifications, customer reviews, and related products
  - Quantity selector and `Add to Cart` action with visual confirmation
  - Custom `not-found.tsx` page for invalid product IDs
- **Shopping Cart (`/cart`) & Persistence**
  - Global cart state via React Context (`CartContext`)
  - Hydration-safe `localStorage` persistence using `useSyncExternalStore` (survives browser refresh and syncs across tabs without hydration mismatches)
  - Quantity increment/decrement controls, individual item removal, clear cart action, dynamic free-shipping threshold (`$50+`), subtotal/total calculation, checkout confirmation, and empty cart state

---

## Technology Stack

- **Framework:** Next.js 16.5.2 (App Router, Turbopack)
- **Language:** TypeScript 5
- **Styling:** Tailwind CSS v4
- **Icons:** Lucide React
- **State & Persistence:** React Context API + Browser `localStorage`
- **Testing:** Node.js native test runner (`node --test`)

---

## Project Structure

```text
├── public/
│   └── images/products/        # Studio-style product SVG assets
├── src/
│   ├── app/
│   │   ├── cart/page.tsx       # Shopping cart page (/cart)
│   │   ├── product/[id]/
│   │   │   ├── not-found.tsx   # Invalid product ID 404 UI
│   │   │   └── page.tsx        # Dynamic product detail route (/product/[id])
│   │   ├── globals.css         # Tailwind CSS v4 theme & range slider styles
│   │   ├── layout.tsx          # Root layout with CartProvider, Header & Footer
│   │   └── page.tsx            # Home page (/) with Suspense boundary
│   ├── components/
│   │   ├── Footer.tsx          # Dark navy footer with links & info modal
│   │   ├── Header.tsx          # Blue header with SearchBar, Cart badge & profile menu
│   │   ├── ProductCard.tsx     # Standard & featured product card layouts
│   │   ├── ProductDetailView.tsx # Product gallery, specs, reviews & Add to Cart
│   │   ├── ProductGrid.tsx     # Responsive 3/2/1 grid & empty state
│   │   ├── QuantitySelector.tsx # Reusable +/- quantity control
│   │   ├── SearchBar.tsx       # URL-synced search input
│   │   ├── Sidebar.tsx         # Blue & white filter cards + mobile toggle
│   │   └── Storefront.tsx      # Client storefront coordinating filters & URL params
│   ├── context/
│   │   └── CartContext.tsx     # React Context + hydration-safe localStorage sync
│   ├── data/
│   │   └── products.ts         # Product catalog, categories, brands & lookup helper
│   ├── types/
│   │   └── product.ts          # Product, ProductReview & CartItem interfaces
│   └── utils/
│       └── filters.ts          # Category, brand, price, search & URL param helpers
└── tests/
    └── filters.test.mjs        # Automated unit tests for catalog, filters & URL parsing
```

---

## Installation & Local Development

1. **Clone the repository**
   ```bash
   git clone https://github.com/YuvanChaudary/whatbytes-ecommerce.git
   cd whatbytes-ecommerce
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```
   Open [http://localhost:3000](http://localhost:3000) in your browser.

4. **Run tests, linting, and production build**
   ```bash
   npm test
   npm run lint
   npm run build
   npm start
   ```

---

## Deploying to Vercel

1. Sign in to [Vercel](https://vercel.com) and click **Add New → Project**.
2. Import the public GitHub repository `YuvanChaudary/whatbytes-ecommerce`.
3. Keep the default Next.js build settings (`npm run build`) and click **Deploy**.
4. Once live, copy the generated `https://*.vercel.app` URL into the **Live Links** section above.
