"use client";

import { useEffect } from "react";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ShoppingBag, Truck } from "lucide-react";

const FREE_SHIPPING_THRESHOLD = 100;

export default function CartDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQuantity,
  onRemoveItem,
  onClearCart,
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

  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const totalCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const remainingForFreeShipping = Math.max(
    0,
    FREE_SHIPPING_THRESHOLD - subtotal
  );
  const shippingProgress = Math.min(
    100,
    (subtotal / FREE_SHIPPING_THRESHOLD) * 100
  );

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

      {/* Drawer Panel */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Shopping cart"
        className={`absolute inset-y-0 right-0 flex h-full w-[min(100vw,420px)] max-w-full flex-col bg-white shadow-[-10px_0_40px_rgba(0,0,0,0.22)] transition-transform duration-200 ease-out ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[#EAEAEA] px-5 py-4">
          <div className="flex items-center gap-2.5">
            <h2 className="text-[19px] font-extrabold text-[#080808]">
              Your Cart
            </h2>
            <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-[#F3F3F3] px-2 text-[12px] font-bold text-[#080808]">
              {totalCount}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close cart drawer"
            className="focus-hoover flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F3F3F3] text-[#080808] transition-colors cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        <div className="bg-[#F3F3F3] px-5 py-3.5 border-b border-[#EAEAEA]">
          <div className="flex items-center gap-2 text-[13px] font-semibold text-[#080808] mb-2">
            <Truck className="h-4 w-4 text-[#CC0025] shrink-0" />
            {remainingForFreeShipping === 0 && items.length > 0 ? (
              <span>You unlocked Fast &amp; Free Shipping!</span>
            ) : (
              <span>
                Add{" "}
                <span className="text-[#CC0025] font-bold">
                  ${remainingForFreeShipping.toFixed(2)}
                </span>{" "}
                more for Fast &amp; Free Shipping
              </span>
            )}
          </div>
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#DCDCDC]">
            <div
              className="h-full rounded-full bg-[#CC0025] transition-all duration-300"
              style={{ width: `${shippingProgress}%` }}
            />
          </div>
        </div>

        {/* Body */}
        <div className="flex-1 overflow-y-auto px-5 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center px-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F3F3F3] text-[#767676] mb-4">
                <ShoppingBag className="h-7 w-7" strokeWidth={1.7} />
              </span>
              <h3 className="text-[17px] font-bold text-[#080808] mb-1.5">
                Your cart is empty
              </h3>
              <p className="text-[14px] text-[#555555] max-w-[240px] mb-6">
                Explore our Holiday Deals and add Hoover favorites to get
                started.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="focus-hoover rounded-full bg-[#CC0025] hover:bg-[#A90020] px-7 py-3 text-[14px] font-bold text-white transition-colors cursor-pointer"
              >
                Continue Shopping
              </button>
            </div>
          ) : (
            <ul className="divide-y divide-[#EAEAEA]">
              {items.map((item) => (
                <li key={item.id} className="flex gap-4 py-4 first:pt-0">
                  <div className="relative h-20 w-20 shrink-0 rounded-xl bg-[#F7F7F7] border border-[#EAEAEA] overflow-hidden">
                    <Image
                      src={item.image}
                      alt={item.alt}
                      fill
                      sizes="80px"
                      className={item.fit === "cover" ? "object-cover" : "object-contain p-1.5"}
                    />
                  </div>
                  <div className="flex flex-1 flex-col min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-[14px] font-bold leading-snug text-[#080808]">
                        {item.title}
                      </h3>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.id)}
                        aria-label={`Remove ${item.title}`}
                        className="focus-hoover text-[#767676] hover:text-[#CC0025] p-1 transition-colors cursor-pointer shrink-0"
                      >
                        <Trash2 className="h-4 w-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-[15px] font-extrabold text-[#080808]">
                      ${(item.price * item.quantity).toFixed(2)}
                    </p>
                    <div className="mt-2.5 inline-flex w-fit items-center rounded-full border border-[#DCDCDC] bg-white px-1 py-0.5">
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity - 1)
                        }
                        aria-label="Decrease quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] cursor-pointer"
                      >
                        <Minus className="h-3 w-3" />
                      </button>
                      <span className="w-6 text-center text-[13px] font-bold tabular-nums">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          onUpdateQuantity(item.id, item.quantity + 1)
                        }
                        aria-label="Increase quantity"
                        className="flex h-6 w-6 items-center justify-center rounded-full text-[#080808] hover:bg-[#F3F3F3] cursor-pointer"
                      >
                        <Plus className="h-3 w-3" />
                      </button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer summary */}
        {items.length > 0 && (
          <div className="border-t border-[#EAEAEA] bg-white px-5 py-5">
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-[14px] font-semibold text-[#555555]">
                Subtotal
              </span>
              <span className="text-[20px] font-extrabold text-[#080808]">
                ${subtotal.toFixed(2)}
              </span>
            </div>
            <p className="text-[12px] text-[#767676] mb-4">
              30 Day Free Returns. Frontend demo cart — no checkout page is
              connected.
            </p>
            <div className="flex flex-col gap-2">
              <button
                type="button"
                onClick={onClose}
                className="focus-hoover w-full rounded-full bg-[#CC0025] hover:bg-[#A90020] py-3.5 text-[15px] font-bold text-white transition-colors cursor-pointer"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={onClearCart}
                className="focus-hoover w-full rounded-full bg-[#F3F3F3] hover:bg-[#EAEAEA] py-2.5 text-[13px] font-semibold text-[#555555] transition-colors cursor-pointer"
              >
                Clear Cart
              </button>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
