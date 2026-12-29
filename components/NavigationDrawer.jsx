"use client";

import { useEffect } from "react";
import { X } from "lucide-react";
import { navigationLinks } from "@/data/navigation";
import { HooverLogo } from "./Header";

export default function NavigationDrawer({
  isOpen,
  onClose,
  onSelectSection,
  onOpenAccount,
  onOpenCart,
  cartCount,
}) {
  useEffect(() => {
    if (!isOpen) return;
    function onKeyDown(e) {
      if (e.key === "Escape") onClose();
    }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  function handleLinkClick(href) {
    onClose();
    setTimeout(() => {
      onSelectSection(href);
    }, 120);
  }

  return (
    <div
      className={`fixed inset-0 z-50 transition-opacity duration-300 ${
        isOpen
          ? "pointer-events-auto opacity-100"
          : "pointer-events-none opacity-0"
      }`}
      aria-hidden={!isOpen}
    >
      {/* Backdrop */}
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-[1px]"
      />

      {/* Drawer */}
      <nav
        role="dialog"
        aria-modal="true"
        aria-label="Site navigation"
        className={`absolute top-0 right-0 flex h-full w-full max-w-[360px] flex-col bg-white shadow-[-10px_0_40px_rgba(0,0,0,0.18)] transition-transform duration-300 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b border-[#EAEAEA] px-5 py-4">
          <div className="flex items-center gap-3">
            <HooverLogo size="drawer" />
            <span className="text-[16px] font-extrabold text-[#080808]">
              Menu
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="focus-hoover flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F3F3F3] text-[#080808] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <ul className="flex-1 overflow-y-auto px-4 py-4 divide-y divide-[#EAEAEA]">
          {navigationLinks.map((link) => (
            <li key={link.href}>
              <button
                type="button"
                onClick={() => handleLinkClick(link.href)}
                className="focus-hoover w-full py-4 px-2 text-left text-[17px] font-bold text-[#080808] hover:text-[#CC0025] transition-colors cursor-pointer"
              >
                {link.label}
              </button>
            </li>
          ))}
        </ul>

        <div className="border-t border-[#EAEAEA] p-5 flex flex-col gap-2.5 bg-[#F9F9F9]">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenCart();
            }}
            className="focus-hoover w-full rounded-full bg-[#CC0025] hover:bg-[#A90020] py-3 text-[14px] font-bold text-white transition-colors cursor-pointer"
          >
            View Cart ({cartCount})
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenAccount();
            }}
            className="focus-hoover w-full rounded-full border border-[#DCDCDC] bg-white hover:bg-[#F3F3F3] py-3 text-[14px] font-bold text-[#080808] transition-colors cursor-pointer"
          >
            Account
          </button>
        </div>
      </nav>
    </div>
  );
}
