import { products } from "@/data/products";
import Storefront from "@/components/Storefront";

export default function HomePage() {
  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="flex flex-col gap-7 lg:flex-row lg:items-start">
        <Storefront initialProducts={products} />
      </div>
    </main>
  );
}
