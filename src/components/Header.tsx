"use client";

import { Suspense, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ShoppingCart, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import SearchBar from "./SearchBar";

export default function Header() {
  const [profileOpen, setProfileOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { totalItems } = useCart();

  useEffect(() => {
    if (!profileOpen) return;

    const handleClickOutside = (event: MouseEvent) => {
      if (
        profileRef.current &&
        !profileRef.current.contains(event.target as Node)
      ) {
        setProfileOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setProfileOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [profileOpen]);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#0758a8] text-white shadow-sm">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:flex-nowrap sm:gap-6 sm:px-6 lg:px-8">
        {/* Left: Logo */}
        <Link
          href="/"
          aria-label="Whatbytes Store Home"
          className="shrink-0 text-2xl font-bold tracking-tight text-white transition-opacity hover:opacity-90 sm:text-[28px]"
        >
          Logo
        </Link>

        {/* Center: Search Bar */}
        <div className="order-3 flex w-full justify-center sm:order-2 sm:w-auto sm:flex-1">
          <Suspense
            fallback={
              <div className="h-10 w-full max-w-xl rounded-lg border border-white/35 bg-white/10" />
            }
          >
            <SearchBar />
          </Suspense>
        </div>

        {/* Right: Cart button + Profile Avatar */}
        <div className="order-2 flex shrink-0 items-center gap-3 sm:order-3">
          <Link
            href="/cart"
            aria-label={`Shopping cart with ${totalItems} items`}
            className="relative inline-flex items-center gap-2 rounded-lg bg-[#002b5c] px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-[#00224a] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
          >
            <ShoppingCart className="h-4 w-4" aria-hidden="true" />
            <span>Cart</span>
            {totalItems > 0 && (
              <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-white px-1.5 py-0.5 text-[11px] font-bold leading-none text-[#002b5c]">
                {totalItems}
              </span>
            )}
          </Link>

          <div className="relative" ref={profileRef}>
            <button
              type="button"
              onClick={() => setProfileOpen((prev) => !prev)}
              aria-label="User profile menu"
              aria-expanded={profileOpen}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/35 bg-white/15 text-white transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <User className="h-5 w-5" aria-hidden="true" />
            </button>

            {profileOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl border border-slate-200 bg-white py-2 text-slate-800 shadow-lg">
                <div className="border-b border-slate-100 px-4 py-2">
                  <p className="text-xs font-medium text-slate-400">Signed in as</p>
                  <p className="text-sm font-semibold text-slate-900">Guest Shopper</p>
                </div>
                <Link
                  href="/"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0758a8]"
                >
                  Browse Products
                </Link>
                <Link
                  href="/cart"
                  onClick={() => setProfileOpen(false)}
                  className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-50 hover:text-[#0758a8]"
                >
                  View Cart
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
