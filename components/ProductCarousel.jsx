"use client";

import { useRef } from "react";
import { products } from "@/data/products";
import ProductCard from "./ProductCard";

export default function ProductCarousel({ onAddToCart }) {
  const scrollerRef = useRef(null);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    scrollLeft: 0,
  });

  function handleMouseDown(e) {
    if (e.target.closest("button")) return;
    const el = scrollerRef.current;
    if (!el) return;
    dragStateRef.current.isDown = true;
    dragStateRef.current.startX = e.pageX - el.offsetLeft;
    dragStateRef.current.scrollLeft = el.scrollLeft;
  }

  function handleMouseMove(e) {
    if (!dragStateRef.current.isDown) return;
    const el = scrollerRef.current;
    if (!el) return;
    e.preventDefault();
    const x = e.pageX - el.offsetLeft;
    const walk = (x - dragStateRef.current.startX) * 1.15;
    el.scrollLeft = dragStateRef.current.scrollLeft - walk;
  }

  function stopDrag() {
    dragStateRef.current.isDown = false;
  }

  return (
    <div className="w-full rounded-[28px] bg-[#F3F3F3] py-6 sm:py-8">
      {/* Native horizontal touch scroll + desktop drag — NO arrow buttons */}
      <div
        ref={scrollerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={stopDrag}
        onMouseLeave={stopDrag}
        className="no-scrollbar flex gap-4 sm:gap-5 overflow-x-auto snap-x snap-mandatory px-4 sm:px-6 lg:px-7 pb-1 cursor-grab active:cursor-grabbing lg:grid lg:grid-cols-4 lg:overflow-visible lg:cursor-default"
      >
        {products.map((product) => (
          <div
            key={product.id}
            className="w-[82vw] max-w-[320px] sm:w-[310px] lg:w-auto lg:max-w-none shrink-0 snap-start"
          >
            <ProductCard product={product} onAddToCart={onAddToCart} />
          </div>
        ))}
      </div>
    </div>
  );
}
