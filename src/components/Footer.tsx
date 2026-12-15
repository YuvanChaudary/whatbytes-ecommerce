"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { X } from "lucide-react";

type InfoTopic = "about" | "contact" | null;

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.6-1.5H16.8V4.9c-.3 0-1.4-.1-2.6-.1-2.6 0-4.3 1.6-4.3 4.5V11H7.3v3h2.6v8h3.6z" />
    </svg>
  );
}

function TwitterIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
      <path d="M21.5 6.6c-.7.3-1.4.5-2.2.6.8-.5 1.4-1.2 1.7-2.1-.7.4-1.6.8-2.4.9-.7-.8-1.7-1.2-2.8-1.2-2.1 0-3.8 1.7-3.8 3.8 0 .3 0 .6.1.9-3.2-.2-6-1.7-7.9-4-.3.6-.5 1.2-.5 1.9 0 1.3.7 2.5 1.7 3.2-.6 0-1.2-.2-1.7-.5v.1c0 1.9 1.3 3.4 3.1 3.8-.3.1-.7.1-1 .1-.2 0-.5 0-.7-.1.5 1.5 1.9 2.6 3.6 2.7-1.3 1-3 1.6-4.8 1.6-.3 0-.6 0-.9-.1 1.7 1.1 3.7 1.7 5.9 1.7 7 0 10.9-5.8 10.9-10.9v-.5c.7-.5 1.4-1.2 1.9-2z" />
    </svg>
  );
}

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
    </svg>
  );
}

export default function Footer() {
  const [activeTopic, setActiveTopic] = useState<InfoTopic>(null);

  useEffect(() => {
    if (!activeTopic) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setActiveTopic(null);
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [activeTopic]);

  return (
    <footer className="mt-auto w-full bg-[#002b5c] text-white">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 sm:grid-cols-3">
          {/* Column 1: Filters */}
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">Filters</h2>
            <ul className="mt-3 flex flex-wrap gap-x-5 gap-y-2 text-sm text-slate-200 sm:flex-col sm:gap-y-2">
              <li>
                <Link href="/" className="transition-colors hover:text-white hover:underline">
                  All
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=electronics"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Electronics
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=clothing"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Clothing
                </Link>
              </li>
              <li>
                <Link
                  href="/?category=home"
                  className="transition-colors hover:text-white hover:underline"
                >
                  Home
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: About Us */}
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">About Us</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-200">
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic("about")}
                  className="cursor-pointer transition-colors hover:text-white hover:underline"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => setActiveTopic("contact")}
                  className="cursor-pointer transition-colors hover:text-white hover:underline"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Column 3: Follow Us */}
          <div>
            <h2 className="text-lg font-bold tracking-tight text-white">Follow Us</h2>
            <div className="mt-3 flex items-center gap-3">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0758a8] text-white transition-colors hover:bg-[#0c6bc9]"
              >
                <FacebookIcon />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Twitter"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0758a8] text-white transition-colors hover:bg-[#0c6bc9]"
              >
                <TwitterIcon />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Follow us on Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0758a8] text-white transition-colors hover:bg-[#0c6bc9]"
              >
                <InstagramIcon />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-8 border-t border-white/15 pt-6 text-xs text-slate-300">
          © 2026 Whatbytes Store. All rights reserved.
        </div>
      </div>

      {/* Info Modal for About Us / Contact */}
      {activeTopic && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="footer-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4"
          onClick={() => setActiveTopic(null)}
        >
          <div
            className="w-full max-w-md rounded-2xl bg-white p-6 text-slate-800 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h3 id="footer-modal-title" className="text-lg font-bold text-slate-900">
                {activeTopic === "about" ? "About Whatbytes Store" : "Contact Us"}
              </h3>
              <button
                type="button"
                onClick={() => setActiveTopic(null)}
                aria-label="Close modal"
                className="rounded-full p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-600"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            {activeTopic === "about" ? (
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Whatbytes Store is a curated modern storefront offering high-quality electronics,
                everyday apparel, and minimalist home essentials at transparent prices.
              </p>
            ) : (
              <div className="mt-3 space-y-2 text-sm text-slate-600">
                <p>Have a question about an order or product?</p>
                <p className="font-medium text-slate-900">Email: support@whatbytes-store.example</p>
                <p className="font-medium text-slate-900">Hours: Mon – Fri, 9:00 AM – 6:00 PM</p>
              </div>
            )}
          </div>
        </div>
      )}
    </footer>
  );
}
