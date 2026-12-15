"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Check, Star } from "lucide-react";
import { Product } from "@/types/product";

interface ProductCardProps {
  product: Product;
  featuredLayout?: boolean;
  onAddToCart?: (product: Product) => void;
}

function StarRating({ rating }: { rating: number }) {
  const filledCount = Math.round(rating);
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rated ${rating} out of 5`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <Star
          key={star}
          className={`h-3.5 w-3.5 ${
            star <= filledCount
              ? "fill-[#0f294a] text-[#0f294a]"
              : "fill-slate-200 text-slate-200"
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

export default function ProductCard({
  product,
  featuredLayout = false,
  onAddToCart,
}: ProductCardProps) {
  const [justAdded, setJustAdded] = useState(false);
  const isSvg = product.image.endsWith(".svg");

  const handleAdd = () => {
    onAddToCart?.(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  if (featuredLayout) {
    return (
      <article className="group flex flex-col justify-between rounded-xl border border-slate-200/70 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md lg:col-span-2 lg:grid lg:grid-cols-2 lg:items-center lg:gap-6 lg:p-5">
        <Link
          href={`/product/${product.id}`}
          className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-[#fafcff] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] lg:aspect-square lg:max-h-72 lg:bg-white"
        >
          <Image
            src={product.image}
            alt={product.title}
            width={280}
            height={340}
            loading="eager"
            unoptimized={isSvg}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="mt-3 flex flex-1 flex-col justify-between lg:mt-0">
          <div>
            <Link
              href={`/product/${product.id}`}
              className="block text-[15px] font-semibold leading-snug text-slate-900 transition-colors hover:text-[#0758a8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] lg:text-2xl lg:font-bold lg:tracking-tight"
            >
              {product.title}
            </Link>
            <div className="mt-1 flex items-center justify-between gap-2 lg:block">
              <p className="text-base font-bold text-slate-900 lg:text-xl">
                ${product.price}
              </p>
              <div className="lg:mt-2">
                <StarRating rating={product.rating} />
              </div>
            </div>
            <p className="mt-3 hidden line-clamp-3 text-sm leading-relaxed text-slate-600 lg:block">
              {product.description}
            </p>
            <div className="mt-3 hidden lg:block">
              <p className="text-xs font-semibold text-slate-900">Category</p>
              <p className="text-sm text-slate-600">{product.category}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            className={`mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] lg:mt-5 lg:px-5 ${
              justAdded
                ? "bg-emerald-600 hover:bg-emerald-700"
                : "bg-[#0758a8] hover:bg-[#064a8e]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-4 w-4" aria-hidden="true" />
                Added to Cart
              </>
            ) : (
              "Add to Cart"
            )}
          </button>
        </div>
      </article>
    );
  }

  return (
    <article className="group flex flex-col justify-between rounded-xl border border-slate-200/70 bg-white p-4 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      <div>
        <Link
          href={`/product/${product.id}`}
          className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-lg bg-[#fafcff] p-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
        >
          <Image
            src={product.image}
            alt={product.title}
            width={260}
            height={200}
            loading="eager"
            unoptimized={isSvg}
            className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
          />
        </Link>

        <div className="mt-3">
          <Link
            href={`/product/${product.id}`}
            className="block text-[15px] font-semibold leading-snug text-slate-900 transition-colors hover:text-[#0758a8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
          >
            {product.title}
          </Link>
          <div className="mt-1 flex items-center justify-between gap-2">
            <p className="text-base font-bold text-slate-900">${product.price}</p>
            <StarRating rating={product.rating} />
          </div>
        </div>
      </div>

      <button
        type="button"
        onClick={handleAdd}
        className={`mt-3.5 inline-flex w-full cursor-pointer items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] ${
          justAdded
            ? "bg-emerald-600 hover:bg-emerald-700"
            : "bg-[#0758a8] hover:bg-[#064a8e]"
        }`}
      >
        {justAdded ? (
          <>
            <Check className="h-4 w-4" aria-hidden="true" />
            Added
          </>
        ) : (
          "Add to Cart"
        )}
      </button>
    </article>
  );
}
