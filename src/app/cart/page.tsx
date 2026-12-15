"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, CheckCircle2, ShoppingBag, Trash2 } from "lucide-react";
import QuantitySelector from "@/components/QuantitySelector";
import { useCart } from "@/context/CartContext";

const FREE_SHIPPING_THRESHOLD_CENTS = 5000;
const FLAT_SHIPPING_FEE_CENTS = 999;

export default function CartPage() {
  const {
    items,
    totalItems,
    subtotal,
    isHydrated,
    updateQuantity,
    removeItem,
    clearCart,
  } = useCart();
  const [orderPlaced, setOrderPlaced] = useState(false);

  const subtotalCents = Math.round(subtotal * 100);
  const shippingCents =
    subtotalCents === 0 || subtotalCents >= FREE_SHIPPING_THRESHOLD_CENTS
      ? 0
      : FLAT_SHIPPING_FEE_CENTS;
  const orderTotal = (subtotalCents + shippingCents) / 100;
  const shippingCost = shippingCents / 100;
  const remainingForFreeShipping =
    Math.max(0, FREE_SHIPPING_THRESHOLD_CENTS - subtotalCents) / 100;

  const handleCheckout = () => {
    clearCart();
    setOrderPlaced(true);
  };

  if (!isHydrated) {
    return (
      <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="h-8 w-48 animate-pulse rounded-lg bg-slate-200" />
        <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="h-64 animate-pulse rounded-xl bg-white lg:col-span-2" />
          <div className="h-64 animate-pulse rounded-xl bg-white" />
        </div>
      </main>
    );
  }

  if (orderPlaced) {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
          <CheckCircle2 className="h-9 w-9" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Order Confirmed!
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
          Thank you for shopping with Whatbytes Store. Your order has been placed in demo mode and your cart has been cleared.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0758a8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#064a8e]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to Storefront
        </Link>
      </main>
    );
  }

  if (items.length === 0) {
    return (
      <main className="mx-auto flex w-full max-w-3xl flex-1 flex-col items-center justify-center px-4 py-20 text-center">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-blue-50 text-[#0758a8]">
          <ShoppingBag className="h-8 w-8" aria-hidden="true" />
        </div>
        <h1 className="mt-5 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          Your cart is empty
        </h1>
        <p className="mt-2 max-w-md text-sm text-slate-600 sm:text-base">
          Looks like you haven&apos;t added any products yet. Explore our catalog to find electronics, apparel, and home essentials.
        </p>
        <Link
          href="/"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#0758a8] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#064a8e]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Continue Shopping
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Shopping Cart
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            {totalItems} {totalItems === 1 ? "item" : "items"} in your cart
          </p>
        </div>

        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={clearCart}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-slate-200 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
          >
            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            Clear Cart
          </button>

          <Link
            href="/"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#0758a8] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            Continue Shopping
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3 lg:items-start">
        <section className="space-y-4 lg:col-span-2" aria-label="Cart items">
          {items.map(({ product, quantity }) => (
            <article
              key={product.id}
              className="flex flex-col gap-4 rounded-xl border border-slate-200/80 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
            >
              <Link
                href={`/product/${product.id}`}
                className="flex h-24 w-24 shrink-0 items-center justify-center rounded-lg bg-[#fafcff] p-2"
              >
                <Image
                  src={product.image}
                  alt={product.title}
                  width={96}
                  height={96}
                  loading="eager"
                  unoptimized={product.image.endsWith(".svg")}
                  className="h-full w-full object-contain"
                />
              </Link>

              <div className="flex flex-1 flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <Link
                    href={`/product/${product.id}`}
                    className="text-base font-bold text-slate-900 transition-colors hover:text-[#0758a8]"
                  >
                    {product.title}
                  </Link>
                  <p className="mt-0.5 text-xs text-slate-500">
                    {product.category} · {product.brand}
                  </p>
                  <p className="mt-1 text-sm font-semibold text-slate-700">
                    ${product.price.toFixed(2)} each
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 sm:justify-end">
                  <QuantitySelector
                    size="sm"
                    quantity={quantity}
                    onDecrease={() => updateQuantity(product.id, quantity - 1)}
                    onIncrease={() => updateQuantity(product.id, quantity + 1)}
                  />

                  <div className="min-w-20 text-right">
                    <p className="text-lg font-bold text-slate-900">
                      ${((Math.round(product.price * 100) * quantity) / 100).toFixed(2)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => removeItem(product.id)}
                    aria-label={`Remove ${product.title} from cart`}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-lg p-2 text-xs font-semibold text-slate-400 transition-colors hover:bg-red-50 hover:text-red-600 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden="true" />
                    <span className="sm:sr-only">Remove</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </section>

        {/* Order Summary */}
        <aside className="rounded-xl border border-slate-200/80 bg-white p-6 shadow-sm">
          <h2 className="text-lg font-bold text-slate-900">Order Summary</h2>

          <div className="mt-4 space-y-3 text-sm text-slate-600">
            <div className="flex items-center justify-between">
              <span>
                Subtotal ({totalItems} {totalItems === 1 ? "item" : "items"})
              </span>
              <span className="font-semibold text-slate-900">
                ${subtotal.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center justify-between">
              <span>Shipping</span>
              <span className="font-semibold text-slate-900">
                {shippingCost === 0 ? (
                  <span className="text-emerald-600">Free</span>
                ) : (
                  `$${shippingCost.toFixed(2)}`
                )}
              </span>
            </div>

            {remainingForFreeShipping > 0 && (
              <p className="rounded-lg bg-blue-50 px-3 py-2 text-xs text-[#0758a8]">
                Add <strong>${remainingForFreeShipping.toFixed(2)}</strong> more to qualify for free shipping!
              </p>
            )}

            <div className="border-t border-slate-100 pt-3">
              <div className="flex items-center justify-between text-base font-bold text-slate-900">
                <span>Total</span>
                <span>${orderTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <button
            type="button"
            onClick={handleCheckout}
            className="mt-6 w-full cursor-pointer rounded-lg bg-[#0758a8] px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#064a8e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0758a8]"
          >
            Proceed to Checkout
          </button>
        </aside>
      </div>
    </main>
  );
}
