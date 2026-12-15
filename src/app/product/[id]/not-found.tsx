import Link from "next/link";
import { PackageX } from "lucide-react";

export default function ProductNotFound() {
  return (
    <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
      <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-[#0758a8]">
        <PackageX className="h-8 w-8" aria-hidden="true" />
      </div>
      <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
        Product Not Found
      </h1>
      <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
        Sorry, we couldn&apos;t find the product you&apos;re looking for. It may have been removed or the URL ID is invalid.
      </p>
      <Link
        href="/"
        className="mt-6 inline-flex items-center rounded-lg bg-[#0758a8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#064a8e]"
      >
        Browse All Products
      </Link>
    </main>
  );
}
