"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Search, User, ShoppingCart, Menu, X } from "lucide-react";
import { products } from "@/data/products";
import { productCategories } from "@/data/categories";

export function HooverLogo({ size = "header" }) {
  const dimension =
    size === "drawer"
      ? "h-12 w-12 text-[9px]"
      : "h-11 w-11 sm:h-12 sm:w-12 md:h-14 md:w-14 text-[8.5px] sm:text-[9.5px] md:text-[10.5px]";

  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center rounded-full bg-[#CC0025] text-white font-extrabold tracking-[0.06em] uppercase select-none ring-2 ring-white shadow-sm ${dimension}`}
      aria-hidden="true"
    >
      <span className="leading-none -tracking-[0.01em] font-black">HOOVER</span>
    </span>
  );
}

export default function Header({
  cartCount,
  onOpenCart,
  onOpenMenu,
  onOpenAccount,
  onSelectSection,
}) {
  const [query, setQuery] = useState("");
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const searchContainerRef = useRef(null);

  const normalizedQuery = query.trim().toLowerCase();

  const matchingProducts = normalizedQuery
    ? products.filter(
        (item) =>
          item.title.toLowerCase().includes(normalizedQuery) ||
          item.category.toLowerCase().includes(normalizedQuery) ||
          item.tags.some((t) => t.toLowerCase().includes(normalizedQuery))
      )
    : [];

  const matchingCategories = normalizedQuery
    ? productCategories.filter((cat) =>
        cat.name.toLowerCase().includes(normalizedQuery)
      )
    : [];

  const hasResults =
    matchingProducts.length > 0 || matchingCategories.length > 0;

  useEffect(() => {
    function handleClickOutside(event) {
      if (
        searchContainerRef.current &&
        !searchContainerRef.current.contains(event.target)
      ) {
        setIsSearchOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  function handleNavigate(targetId) {
    setIsSearchOpen(false);
    setQuery("");
    if (onSelectSection) {
      onSelectSection(targetId);
    }
  }

  return (
    <header className="absolute top-3 sm:top-4 md:top-5 left-0 right-0 z-30 px-2.5 sm:px-4 md:px-6">
      <div className="mx-auto max-w-[1380px] relative">
        <div className="flex items-center justify-between gap-2 sm:gap-3 md:gap-4 rounded-full bg-white px-1.5 sm:px-2.5 md:px-3 py-1.5 sm:py-2 shadow-[0_6px_24px_rgba(0,0,0,0.12)]">
          {/* Left: Prominent Red Circular Hoover Logo */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="focus-hoover rounded-full flex items-center shrink-0 cursor-pointer"
            aria-label="Hoover Home"
          >
            <HooverLogo />
          </button>

          {/* Center: White Rounded Search Container */}
          <div
            ref={searchContainerRef}
            className="relative flex-1 min-w-0 max-w-md lg:max-w-lg"
          >
            <label htmlFor="hoover-search" className="sr-only">
              Search Hoover products
            </label>
            <div className="flex items-center gap-1.5 sm:gap-2 rounded-full bg-white border border-[#DCDCDC] px-2.5 sm:px-3.5 py-1.5 sm:py-2 focus-within:border-[#080808] transition-colors">
              <Search
                className="h-4 w-4 text-[#555555] shrink-0"
                strokeWidth={2}
                aria-hidden="true"
              />
              <input
                id="hoover-search"
                type="search"
                value={query}
                onFocus={() => setIsSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setIsSearchOpen(true);
                }}
                placeholder="Search"
                autoComplete="off"
                className="w-full min-w-0 bg-transparent text-[13px] sm:text-[14px] text-[#080808] placeholder:text-[#767676] focus:outline-none [&::-webkit-search-cancel-button]:hidden"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery("")}
                  aria-label="Clear search"
                  className="text-[#767676] hover:text-[#080808] shrink-0 cursor-pointer"
                >
                  <X className="h-3.5 w-3.5" />
                </button>
              )}
            </div>

            {/* Live Frontend Search Results */}
            {isSearchOpen && normalizedQuery && (
              <div className="absolute left-0 right-0 top-[calc(100%+8px)] rounded-2xl bg-white border border-[#EAEAEA] shadow-[0_14px_36px_rgba(0,0,0,0.14)] overflow-hidden z-40">
                {!hasResults ? (
                  <p className="px-4 py-4 text-[13px] text-[#555555] text-center">
                    No matches for &ldquo;{query}&rdquo;. Try &ldquo;vacuum&rdquo;,
                    &ldquo;carpet&rdquo;, or &ldquo;spot&rdquo;.
                  </p>
                ) : (
                  <div className="max-h-72 overflow-y-auto divide-y divide-[#EAEAEA]">
                    {matchingCategories.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#767676]">
                          Categories
                        </p>
                        {matchingCategories.map((cat) => (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleNavigate("#everything-you-need")}
                            className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-[#F3F3F3] text-left transition-colors cursor-pointer"
                          >
                            <span className="h-9 w-9 rounded-full bg-[#F3F3F3] flex items-center justify-center shrink-0 overflow-hidden p-1">
                              <Image
                                src={cat.image}
                                alt={cat.alt}
                                width={32}
                                height={32}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="text-[13px] font-semibold text-[#080808]">
                              {cat.name}
                            </span>
                          </button>
                        ))}
                      </div>
                    )}

                    {matchingProducts.length > 0 && (
                      <div className="p-2">
                        <p className="px-2 py-1 text-[11px] font-bold uppercase tracking-wider text-[#767676]">
                          Products
                        </p>
                        {matchingProducts.map((product) => (
                          <button
                            key={product.id}
                            type="button"
                            onClick={() => handleNavigate("#featured-products")}
                            className="w-full flex items-center gap-3 px-2 py-2 rounded-xl hover:bg-[#F3F3F3] text-left transition-colors cursor-pointer"
                          >
                            <span className="h-10 w-10 rounded-lg bg-[#F3F3F3] flex items-center justify-center shrink-0 overflow-hidden p-1">
                              <Image
                                src={product.image}
                                alt={product.alt}
                                width={36}
                                height={36}
                                className="h-full w-full object-contain"
                              />
                            </span>
                            <span className="min-w-0 flex-1">
                              <span className="block truncate text-[13px] font-semibold text-[#080808]">
                                {product.title}
                              </span>
                              <span className="block text-[12px] text-[#555555]">
                                {typeof product.price === "number"
                                  ? `$${product.price.toFixed(2)}`
                                  : product.category}
                              </span>
                            </span>
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Right: Account, Cart (with badge), Hamburger Menu */}
          <div className="flex items-center gap-0.5 sm:gap-1.5 md:gap-2 pr-1 sm:pr-2 shrink-0">
            <button
              type="button"
              onClick={onOpenAccount}
              aria-label="Open account modal"
              className="focus-hoover flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
            >
              <User className="h-[19px] w-[19px] sm:h-5 sm:w-5" strokeWidth={1.9} />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open cart drawer, ${cartCount} item${
                cartCount === 1 ? "" : "s"
              }`}
              className="focus-hoover relative flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
            >
              <ShoppingCart
                className="h-[19px] w-[19px] sm:h-5 sm:w-5"
                strokeWidth={1.9}
              />
              {cartCount > 0 && (
                <span className="absolute -top-0.5 -right-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-[#CC0025] px-1 text-[10px] font-bold leading-none text-white ring-2 ring-white">
                  {cartCount > 99 ? "99+" : cartCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open navigation menu"
              className="focus-hoover flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] transition-colors cursor-pointer"
            >
              <Menu className="h-[21px] w-[21px] sm:h-[22px] sm:w-[22px]" strokeWidth={2} />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
}
