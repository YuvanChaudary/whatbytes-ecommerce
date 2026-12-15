"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, ShieldCheck, ShoppingCart, Star, Truck } from "lucide-react";
import { useCart } from "@/context/CartContext";
import { Product } from "@/types/product";
import QuantitySelector from "./QuantitySelector";

interface ProductDetailViewProps {
  product: Product;
  relatedProducts: Product[];
}

export default function ProductDetailView({
  product,
  relatedProducts,
}: ProductDetailViewProps) {
  const { addItem } = useCart();
  const galleryImages =
    product.images.length > 0 ? product.images : [product.image];
  const [selectedImageIndex, setSelectedImageIndex] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const isAddingRef = useRef(false);
  const feedbackTimerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (feedbackTimerRef.current !== null) {
        window.clearTimeout(feedbackTimerRef.current);
      }
    };
  }, []);

  const activeImage = galleryImages[selectedImageIndex] ?? product.image;

  const handleAddToCart = () => {
    if (isAddingRef.current || addedFeedback) return;
    isAddingRef.current = true;
    addItem(product, quantity);
    setAddedFeedback(true);
    if (feedbackTimerRef.current !== null) {
      window.clearTimeout(feedbackTimerRef.current);
    }
    feedbackTimerRef.current = window.setTimeout(() => {
      isAddingRef.current = false;
      setAddedFeedback(false);
      feedbackTimerRef.current = null;
    }, 1100);
  };

  return (
    <div className="space-y-10">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-sm text-slate-500">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-medium text-[#0758a8] transition-colors hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Products
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/?category=${product.category.toLowerCase()}`}
          className="transition-colors hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
        >
          {product.category}
        </Link>
        <span aria-hidden="true">/</span>
        <span className="truncate font-medium text-slate-900">{product.title}</span>
      </nav>

      {/* Main Product Section */}
      <div className="grid grid-cols-1 gap-6 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 md:grid-cols-2 lg:gap-10 lg:p-8">
        {/* Left: Image Section */}
        <div className="space-y-4">
          <div className="flex aspect-[4/3] w-full items-center justify-center overflow-hidden rounded-xl border border-slate-100 bg-[#fafcff] p-4 sm:p-6">
            <Image
              src={activeImage}
              alt={`${product.title} view ${selectedImageIndex + 1}`}
              width={480}
              height={380}
              priority
              unoptimized={activeImage.endsWith(".svg")}
              className="h-full w-full object-contain transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>

          {galleryImages.length > 1 && (
            <div className="grid grid-cols-3 gap-3">
              {galleryImages.map((imgSrc, index) => {
                const isActive = index === selectedImageIndex;
                return (
                  <button
                    key={`${imgSrc}-${index}`}
                    type="button"
                    onClick={() => setSelectedImageIndex(index)}
                    aria-label={`View image ${index + 1} of ${product.title}`}
                    className={`flex aspect-[4/3] cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 bg-[#fafcff] p-2 transition-all focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] ${
                      isActive
                        ? "border-[#0758a8] ring-2 ring-[#0758a8]/20"
                        : "border-slate-200 hover:border-slate-300"
                    }`}
                  >
                    <Image
                      src={imgSrc}
                      alt={`${product.title} thumbnail ${index + 1}`}
                      width={120}
                      height={90}
                      unoptimized={imgSrc.endsWith(".svg")}
                      className="h-full w-full object-contain"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Right: Product Details */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                href={`/?category=${product.category.toLowerCase()}`}
                className="rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-[#0758a8] transition-colors hover:bg-blue-100"
              >
                {product.category}
              </Link>
              {product.brand && (
                <span className="text-xs font-medium text-slate-500">
                  Brand: <strong className="text-slate-800">{product.brand}</strong>
                </span>
              )}
            </div>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              {product.title}
            </h1>

            {product.rating > 0 && (
              <div className="mt-3 flex flex-wrap items-center gap-3">
                <div
                  className="flex items-center gap-0.5"
                  aria-label={`Rated ${product.rating} out of 5`}
                >
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-4 w-4 ${
                        star <= Math.round(product.rating)
                          ? "fill-[#0f294a] text-[#0f294a]"
                          : "fill-slate-200 text-slate-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <span className="text-sm font-semibold text-slate-800">
                  {product.rating.toFixed(1)}
                </span>
                {product.reviewCount > 0 && (
                  <span className="text-sm text-slate-500">
                    ({product.reviewCount} reviews)
                  </span>
                )}
              </div>
            )}

            <p className="mt-5 text-2xl font-bold text-slate-900 sm:text-3xl">
              ${product.price.toFixed(2)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600 sm:text-base">
              {product.description}
            </p>

            {product.specs.length > 0 && (
              <div className="mt-6 border-t border-slate-100 pt-5">
                <h2 className="text-sm font-bold uppercase tracking-wide text-slate-900">
                  Key Highlights
                </h2>
                <ul className="mt-2.5 space-y-1.5 text-sm text-slate-600">
                  {product.specs.map((spec) => (
                    <li key={spec} className="flex items-start gap-2">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0758a8]"
                      />
                      <span>{spec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Purchase Controls */}
          <div className="mt-8 border-t border-slate-100 pt-6">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div>
                <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-slate-500">
                  Quantity
                </span>
                <QuantitySelector
                  quantity={quantity}
                  onDecrease={() => setQuantity((q) => Math.max(1, q - 1))}
                  onIncrease={() => setQuantity((q) => Math.min(99, q + 1))}
                />
              </div>

              <div className="flex-1">
                <button
                  type="button"
                  onClick={handleAddToCart}
                  disabled={addedFeedback}
                  className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8] disabled:cursor-default ${
                    addedFeedback
                      ? "bg-emerald-600"
                      : "bg-[#0758a8] hover:bg-[#064a8e]"
                  }`}
                >
                  {addedFeedback ? (
                    <>
                      <Check className="h-4 w-4" aria-hidden="true" />
                      Added {quantity} to Cart
                    </>
                  ) : (
                    <>
                      <ShoppingCart className="h-4 w-4" aria-hidden="true" />
                      Add to Cart — ${(product.price * quantity).toFixed(2)}
                    </>
                  )}
                </button>
              </div>
            </div>

            {addedFeedback && (
              <div
                role="status"
                aria-live="polite"
                className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-lg border border-emerald-200 bg-emerald-50 px-3.5 py-2 text-xs font-medium text-emerald-800"
              >
                <span>
                  Added {quantity} × {product.title} to your cart.
                </span>
                <Link
                  href="/cart"
                  className="font-bold text-emerald-900 underline hover:no-underline"
                >
                  View Cart →
                </Link>
              </div>
            )}

            <div className="mt-5 grid grid-cols-1 gap-3 text-xs text-slate-600 sm:grid-cols-2">
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#0758a8]" aria-hidden="true" />
                <span>Free express shipping over $50</span>
              </div>
              <div className="flex items-center gap-2 rounded-lg bg-slate-50 px-3 py-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#0758a8]" aria-hidden="true" />
                <span>30-day hassle-free returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Customer Reviews Section (omitted if no reviews exist) */}
      {product.reviews.length > 0 && (
        <section
          className="rounded-2xl border border-slate-200/80 bg-white p-4 shadow-sm sm:p-6 lg:p-8"
          aria-labelledby="reviews-heading"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 id="reviews-heading" className="text-xl font-bold text-slate-900">
              Customer Reviews ({product.reviews.length})
            </h2>
            <span className="text-sm font-medium text-slate-500">
              Average rating: {product.rating.toFixed(1)} / 5.0
            </span>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 md:grid-cols-2">
            {product.reviews.map((review) => (
              <article
                key={review.id}
                className="rounded-xl border border-slate-100 bg-slate-50/60 p-4"
              >
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-bold text-slate-900">{review.author}</p>
                  <span className="text-xs text-slate-400">{review.date}</span>
                </div>
                <div className="mt-1.5 flex items-center gap-0.5">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${
                        star <= review.rating
                          ? "fill-[#0f294a] text-[#0f294a]"
                          : "fill-slate-200 text-slate-200"
                      }`}
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  {review.comment}
                </p>
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section aria-labelledby="related-heading">
          <h2 id="related-heading" className="mb-4 text-xl font-bold text-slate-900">
            Related in {product.category}
          </h2>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {relatedProducts.map((related) => (
              <Link
                key={related.id}
                href={`/product/${related.id}`}
                className="group flex items-center gap-4 rounded-xl border border-slate-200/70 bg-white p-4 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
              >
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-lg bg-[#fafcff] p-2">
                  <Image
                    src={related.image}
                    alt={related.title}
                    width={80}
                    height={80}
                    loading="eager"
                    unoptimized={related.image.endsWith(".svg")}
                    className="h-full w-full object-contain"
                  />
                </div>
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-semibold text-slate-900 group-hover:text-[#0758a8]">
                    {related.title}
                  </h3>
                  <p className="mt-0.5 text-sm font-bold text-slate-900">
                    ${related.price}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-500">{related.brand}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
