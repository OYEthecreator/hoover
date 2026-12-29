"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import { heroSlides } from "@/data/categories";
import HeroSlide from "./HeroSlide";

export default function HeroCarousel({ children, onCtaClick }) {
  const totalSlides = heroSlides.length; // Exactly 2 slides
  const [activeIndex, setActiveIndex] = useState(0);
  const [dragOffsetPx, setDragOffsetPx] = useState(0);
  const [isDragging, setIsDragging] = useState(false);
  const [isPaused, setIsPaused] = useState(false);

  const startXRef = useRef(0);
  const startYRef = useRef(0);
  const isHorizontalSwipeRef = useRef(null);
  const pointerActiveRef = useRef(false);
  const containerRef = useRef(null);

  const goToSlide = useCallback(
    (index) => {
      const clamped = Math.max(0, Math.min(totalSlides - 1, index));
      setActiveIndex(clamped);
    },
    [totalSlides]
  );

  // Subtle auto-rotation respecting prefers-reduced-motion and pausing on interaction
  useEffect(() => {
    if (isPaused || isDragging) return;
    if (typeof window === "undefined") return;
    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReduced) return;

    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % totalSlides);
    }, 7000);

    return () => clearInterval(timer);
  }, [isPaused, isDragging, totalSlides]);

  function finishDrag(deltaX) {
    const threshold = 55;
    if (deltaX <= -threshold && activeIndex < totalSlides - 1) {
      goToSlide(activeIndex + 1);
    } else if (deltaX >= threshold && activeIndex > 0) {
      goToSlide(activeIndex - 1);
    }
    setDragOffsetPx(0);
    setIsDragging(false);
    isHorizontalSwipeRef.current = null;
    pointerActiveRef.current = false;
  }

  // Touch handlers (keeps vertical scrolling smooth while enabling horizontal swipe)
  function handleTouchStart(e) {
    if (e.touches.length !== 1) return;
    setIsPaused(true);
    startXRef.current = e.touches[0].clientX;
    startYRef.current = e.touches[0].clientY;
    isHorizontalSwipeRef.current = null;
    setIsDragging(true);
  }

  function handleTouchMove(e) {
    if (e.touches.length !== 1) return;
    const dx = e.touches[0].clientX - startXRef.current;
    const dy = e.touches[0].clientY - startYRef.current;

    if (isHorizontalSwipeRef.current === null) {
      if (Math.abs(dx) > 8 || Math.abs(dy) > 8) {
        isHorizontalSwipeRef.current = Math.abs(dx) > Math.abs(dy);
      }
    }

    if (isHorizontalSwipeRef.current) {
      // Damp resistance at edges so it feels tactile and native
      const atLeftEdge = activeIndex === 0 && dx > 0;
      const atRightEdge = activeIndex === totalSlides - 1 && dx < 0;
      setDragOffsetPx(atLeftEdge || atRightEdge ? dx * 0.25 : dx);
    }
  }

  function handleTouchEnd() {
    if (isHorizontalSwipeRef.current) {
      finishDrag(dragOffsetPx);
    } else {
      setDragOffsetPx(0);
      setIsDragging(false);
      isHorizontalSwipeRef.current = null;
    }
  }

  // Desktop mouse drag handlers
  function handleMouseDown(e) {
    if (e.target.closest("button")) return;
    pointerActiveRef.current = true;
    setIsPaused(true);
    startXRef.current = e.clientX;
    setIsDragging(true);
  }

  function handleMouseMove(e) {
    if (!pointerActiveRef.current) return;
    const dx = e.clientX - startXRef.current;
    const atLeftEdge = activeIndex === 0 && dx > 0;
    const atRightEdge = activeIndex === totalSlides - 1 && dx < 0;
    setDragOffsetPx(atLeftEdge || atRightEdge ? dx * 0.25 : dx);
  }

  function handleMouseUp() {
    if (!pointerActiveRef.current) return;
    finishDrag(dragOffsetPx);
  }

  function handleKeyDown(e) {
    if (e.key === "ArrowRight") {
      setIsPaused(true);
      goToSlide((activeIndex + 1) % totalSlides);
    } else if (e.key === "ArrowLeft") {
      setIsPaused(true);
      goToSlide((activeIndex - 1 + totalSlides) % totalSlides);
    }
  }

  return (
    <section
      aria-label="Featured promotions"
      aria-roledescription="carousel"
      className="relative w-full overflow-hidden"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => {
        setIsPaused(false);
        if (pointerActiveRef.current) {
          finishDrag(dragOffsetPx);
        }
      }}
      onKeyDown={handleKeyDown}
    >
      {/* Floating Header stays outside the sliding track */}
      {children}

      {/* Sliding track containing EXACTLY 2 slides */}
      <div
        ref={containerRef}
        className={`flex w-full overflow-hidden ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
      >
        <div
          className="flex w-full will-change-transform"
          style={{
            transform: `translate3d(calc(-${activeIndex * 100}% + ${dragOffsetPx}px), 0, 0)`,
            transition: isDragging
              ? "none"
              : "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {heroSlides.map((slide, index) => (
            <HeroSlide
              key={slide.id}
              slide={slide}
              isPriority={index === 0}
              onCtaClick={onCtaClick}
            />
          ))}
        </div>
      </div>

      {/* Subtle two-slide indicator dots (no arrow buttons) */}
      <div
        className="absolute bottom-5 sm:bottom-6 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2.5"
        role="tablist"
        aria-label="Choose hero slide"
      >
        {heroSlides.map((slide, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-label={`View slide ${idx + 1}: ${slide.eyebrow}`}
              onClick={() => {
                setIsPaused(true);
                goToSlide(idx);
              }}
              className={`focus-hoover h-2 rounded-full transition-all duration-300 cursor-pointer ${
                isActive
                  ? "w-7 bg-white shadow-sm"
                  : "w-2 bg-white/55 hover:bg-white/85"
              }`}
            />
          );
        })}
      </div>
    </section>
  );
}
