"use client";

import { useState } from "react";
import Image from "next/image";
import { Star, Minus, Plus, Check } from "lucide-react";

function StarRating({ rating, reviews }) {
  const fullStars = Math.floor(rating);
  const hasPartial = rating - fullStars >= 0.25;

  return (
    <div className="flex items-center gap-1.5" aria-label={`Rated ${rating} out of 5 based on ${reviews} reviews`}>
      <div className="flex items-center gap-0.5" aria-hidden="true">
        {[1, 2, 3, 4, 5].map((star) => {
          const isFilled = star <= fullStars;
          const isHalf = !isFilled && star === fullStars + 1 && hasPartial;
          return (
            <span key={star} className="relative inline-flex h-4 w-4">
              <Star className="h-4 w-4 text-[#D8D8D8]" fill="#D8D8D8" strokeWidth={0} />
              {(isFilled || isHalf) && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: isFilled ? "100%" : "45%" }}
                >
                  <Star className="h-4 w-4 text-[#F5A623]" fill="#F5A623" strokeWidth={0} />
                </span>
              )}
            </span>
          );
        })}
      </div>
      <span className="text-[13px] font-bold text-[#080808]">{rating.toFixed(1)}</span>
      <span className="text-[13px] text-[#555555]">({reviews})</span>
    </div>
  );
}

export default function ProductCard({ product, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const hasPrice = typeof product.price === "number";

  function handleDecrease() {
    setQuantity((prev) => Math.max(1, prev - 1));
  }

  function handleIncrease() {
    setQuantity((prev) => Math.min(20, prev + 1));
  }

  function handleAdd() {
    if (!hasPrice) return;
    onAddToCart(product, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  }

  return (
    <article className="flex h-full flex-col justify-between rounded-[22px] bg-white border border-[#EAEAEA] p-4 sm:p-5 transition-shadow duration-300 hover:shadow-[0_10px_28px_rgba(0,0,0,0.06)]">
      <div>
        {/* Product Image Container */}
        <div className={`relative mb-4 aspect-square w-full overflow-hidden rounded-[16px] ${product.fit === "cover" ? "bg-[#EAEAEA]" : "bg-[#FFFFFF] border border-[#F0F0F0]"}`}>
          <Image
            src={product.image}
            alt={product.alt}
            fill
            sizes="(max-width: 640px) 78vw, (max-width: 1024px) 44vw, 310px"
            draggable={false}
            className={`${product.fit === "cover" ? "object-cover" : "object-contain p-4"} object-center transition-transform duration-300 hover:scale-[1.03]`}
          />
        </div>

        {/* Category Tags */}
        <div className="flex flex-wrap items-center gap-1.5 mb-2.5">
          {product.tags.map((tag) => (
            <span
              key={tag}
              className="inline-flex items-center rounded-full bg-[#F3F3F3] px-2.5 py-1 text-[11px] font-semibold text-[#555555]"
            >
              {tag}
            </span>
          ))}
        </div>

        {/* Product Title */}
        <h3 className="text-[16px] sm:text-[17px] font-bold leading-[1.3] text-[#080808] mb-2.5 min-h-[2.6em]">
          {product.title}
        </h3>

        {/* Rating */}
        <div className="mb-3 min-h-[20px]">
          {typeof product.rating === "number" ? (
            <StarRating rating={product.rating} reviews={product.reviews} />
          ) : (
            <span className="text-[12px] font-medium text-[#767676]">
              Specifications replaceable
            </span>
          )}
        </div>

        {/* Pricing */}
        <div className="mb-4 min-h-[34px] flex flex-wrap items-center gap-x-2.5 gap-y-1.5">
          {hasPrice ? (
            <>
              <span className="text-[20px] sm:text-[22px] font-extrabold tracking-[-0.02em] text-[#080808]">
                ${product.price.toFixed(2)}
              </span>
              {typeof product.originalPrice === "number" && (
                <span className="text-[14px] font-medium text-[#767676] line-through">
                  ${product.originalPrice.toFixed(2)}
                </span>
              )}
              {product.savings && (
                <span className="inline-flex items-center rounded-full bg-[#CC0025]/10 px-2.5 py-0.5 text-[12px] font-bold text-[#CC0025]">
                  {product.savings}
                </span>
              )}
            </>
          ) : (
            <span className="inline-flex items-center rounded-full bg-[#F3F3F3] px-3 py-1 text-[12px] font-semibold text-[#555555]">
              {product.priceLabel || "Price pending"}
            </span>
          )}
        </div>
      </div>

      {/* Quantity Control + Add to Cart */}
      <div className="flex items-center gap-2.5 pt-1">
        <div
          className="inline-flex shrink-0 items-center justify-between rounded-full border border-[#DCDCDC] bg-white px-1.5 py-1.5"
          aria-label={`Quantity for ${product.title}`}
        >
          <button
            type="button"
            onClick={handleDecrease}
            aria-label="Decrease quantity"
            disabled={!hasPrice || quantity <= 1}
            className="focus-hoover flex h-7 w-7 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Minus className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
          <span className="w-7 text-center text-[14px] font-bold text-[#080808] tabular-nums">
            {quantity}
          </span>
          <button
            type="button"
            onClick={handleIncrease}
            aria-label="Increase quantity"
            disabled={!hasPrice}
            className="focus-hoover flex h-7 w-7 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] disabled:opacity-35 disabled:cursor-not-allowed transition-colors cursor-pointer"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2.2} />
          </button>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={!hasPrice}
          className={`focus-hoover flex-1 inline-flex items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-[13px] sm:text-[14px] font-bold transition-all ${
            !hasPrice
              ? "bg-[#F3F3F3] text-[#767676] cursor-not-allowed"
              : justAdded
              ? "bg-[#080808] text-white cursor-pointer"
              : "bg-[#CC0025] hover:bg-[#A90020] text-white active:scale-[0.98] cursor-pointer"
          }`}
        >
          {justAdded ? (
            <>
              <Check className="h-4 w-4" strokeWidth={2.5} />
              <span>Added</span>
            </>
          ) : hasPrice ? (
            "Add to Cart"
          ) : (
            "Placeholder"
          )}
        </button>
      </div>
    </article>
  );
}
