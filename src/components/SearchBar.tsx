"use client";

import { FormEvent, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";

export default function SearchBar() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const urlQuery = searchParams.get("q") ?? "";
  const [draft, setDraft] = useState<string | null>(null);

  const query = draft !== null ? draft : urlQuery;

  const updateSearchUrl = (nextValue: string, preferPush = false) => {
    const params = new URLSearchParams(
      pathname === "/" ? searchParams.toString() : ""
    );
    const trimmed = nextValue.trim();

    if (trimmed) {
      params.set("q", trimmed);
    } else {
      params.delete("q");
    }

    const qs = params.toString();
    const target = qs ? `/?${qs}` : "/";
    const current =
      pathname === "/" && searchParams.toString()
        ? `/?${searchParams.toString()}`
        : pathname;

    if (pathname === "/") {
      if (target === current) return;
      if (preferPush) {
        router.push(target, { scroll: false });
      } else {
        router.replace(target, { scroll: false });
      }
    } else {
      router.push(target);
    }
  };

  const handleChange = (value: string) => {
    setDraft(value);
    if (pathname === "/") {
      const wasEmpty = !urlQuery.trim();
      const willBeEmpty = !value.trim();
      updateSearchUrl(value, wasEmpty !== willBeEmpty);
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    updateSearchUrl(query, true);
    setDraft(null);
  };

  const handleClear = () => {
    setDraft(null);
    updateSearchUrl("", true);
  };

  return (
    <form
      onSubmit={handleSubmit}
      role="search"
      aria-label="Search products"
      className="relative flex-1 max-w-xl"
    >
      <Search
        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-white/80"
        aria-hidden="true"
      />
      <input
        type="search"
        value={query}
        onChange={(e) => handleChange(e.target.value)}
        onBlur={() => {
          if (pathname === "/") {
            setDraft(null);
          }
        }}
        placeholder="Search for products..."
        aria-label="Search for products"
        className="w-full rounded-lg border border-white/45 bg-white/10 py-2.5 pl-10 pr-9 text-sm text-white placeholder:text-white/75 outline-none transition-colors focus:border-white focus:bg-white/15 [&::-webkit-search-cancel-button]:hidden"
      />
      {query && (
        <button
          type="button"
          onClick={handleClear}
          aria-label="Clear search"
          className="absolute right-2.5 top-1/2 -translate-y-1/2 rounded-full p-1 text-white/80 transition-colors hover:bg-white/20 hover:text-white focus-visible:outline-2 focus-visible:outline-white"
        >
          <X className="h-3.5 w-3.5" />
        </button>
      )}
    </form>
  );
}
