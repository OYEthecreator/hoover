"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import AnnouncementBar from "./AnnouncementBar";
import Header from "./Header";
import HeroCarousel from "./HeroCarousel";
import HolidayBanner from "./HolidayBanner";
import CategoryIntroduction from "./CategoryIntroduction";
import SaleImageCard from "./SaleImageCard";
import ShippingBenefitsStrip from "./ShippingBenefitsStrip";
import ShopByCategory from "./ShopByCategory";
import ProductSection from "./ProductSection";
import CustomerStories from "./CustomerStories";
import CustomerBenefits from "./CustomerBenefits";
import Footer from "./Footer";
import FloatingDiscount from "./FloatingDiscount";
import CartDrawer from "./CartDrawer";
import NavigationDrawer from "./NavigationDrawer";
import AccountModal from "./AccountModal";

export default function HooverLandingPage() {
  const [cartItems, setCartItems] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAccountOpen, setIsAccountOpen] = useState(false);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const scrollToSection = useCallback((selector) => {
    if (!selector) return;
    const id = selector.startsWith("#") ? selector.slice(1) : selector;
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, []);

  const handleAddToCart = useCallback((product, quantity) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: Math.min(20, item.quantity + quantity) }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          title: product.title,
          price: product.price,
          image: product.image,
          alt: product.alt,
          fit: product.fit,
          quantity,
        },
      ];
    });
  }, []);

  const handleUpdateCartQuantity = useCallback((id, nextQuantity) => {
    if (nextQuantity <= 0) {
      setCartItems((prev) => prev.filter((item) => item.id !== id));
      return;
    }
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.min(20, nextQuantity) }
          : item
      )
    );
  }, []);

  const handleRemoveCartItem = useCallback((id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const handleClearCart = useCallback(() => {
    setCartItems([]);
  }, []);

  return (
    <div className="min-h-screen w-full bg-white text-[#080808]">
      {/* 1. Full-width Announcement Bar */}
      <AnnouncementBar />

      <main>
        {/* 2 & 3. Floating Header over Two-Slide Interactive Hero */}
        <HeroCarousel onCtaClick={scrollToSection}>
          <Header
            cartCount={cartCount}
            onOpenCart={() => setIsCartOpen(true)}
            onOpenMenu={() => setIsMenuOpen(true)}
            onOpenAccount={() => setIsAccountOpen(true)}
            onSelectSection={scrollToSection}
          />
        </HeroCarousel>

        {/* 4. Holiday Promotional Banner */}
        <HolidayBanner onCtaClick={scrollToSection} />

        {/* 5 & 6. Everything You Need, Right Here + Six-Category Grid */}
        <CategoryIntroduction onSelectCategory={scrollToSection} />

        {/* 7. Shop All Sale Promotional Image */}
        <SaleImageCard onCtaClick={scrollToSection} />

        {/* 8. Fast & Free Shipping and Returns Benefits Strip */}
        <ShippingBenefitsStrip />

        {/* 9, 10, 11, 12. Shop By Category + Deep Cleaning, Our Most Loved, Quick Pickups */}
        <ShopByCategory onSelectCategory={scrollToSection} />

        {/* 13 & 14. Clean Starts Here For Less + Horizontal Product Carousel */}
        <ProductSection onAddToCart={handleAddToCart} />

        {/* 15 & 16. Real Messes. Real Solutions + Customer-Generated Video Carousel */}
        <CustomerStories />

        {/* 17. Customer Benefits Panel */}
        <CustomerBenefits />
      </main>

      {/* 18, 19, 20. Footer Accordions, Social Media Links, Copyright & Legal */}
      <Footer />

      {/* Registration Page Link — positioned cleanly after existing footer content */}
      <div
        data-aos="fade-up"
        data-aos-offset="20"
        className="w-full bg-white px-4 sm:px-6 lg:px-8 pt-2 pb-28 sm:pb-24 text-center"
      >
        <div className="mx-auto max-w-[1320px] border-t border-[#EAEAEA] pt-6">
          <Link
            href="/register"
            className="focus-hoover inline-block text-[14px] sm:text-[15px] font-bold text-[#CC0025] underline underline-offset-4 decoration-[#CC0025]/40 hover:text-[#A90020] hover:decoration-[#A90020] transition-colors"
          >
            Register Here
          </Link>
        </div>
      </div>

      {/* 21. Persistent Floating 15% OFF Promotional Ribbon */}
      <FloatingDiscount />

      {/* Interactive On-Page Drawers & Modals */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateCartQuantity}
        onRemoveItem={handleRemoveCartItem}
        onClearCart={handleClearCart}
      />

      <NavigationDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onSelectSection={scrollToSection}
        onOpenAccount={() => setIsAccountOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        cartCount={cartCount}
      />

      <AccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
      />
    </div>
  );
}
