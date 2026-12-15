import { Suspense } from "react";
import { products } from "@/data/products";
import Storefront from "@/components/Storefront";

function StorefrontFallback() {
  return (
    <div className="flex w-full flex-col gap-7 lg:flex-row">
      <div className="h-80 w-full shrink-0 animate-pulse rounded-xl bg-blue-100/70 lg:w-64" />
      <div className="grid flex-1 grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="h-72 animate-pulse rounded-xl bg-white" />
        ))}
      </div>
    </div>
  );
}

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
        <Suspense fallback={<StorefrontFallback />}>
          <Storefront initialProducts={products} />
        </Suspense>
      </div>
    </main>
  );
}
