"use client";

import { useState, useEffect } from "react";
import { X, CheckCircle2 } from "lucide-react";

export default function AccountModal({ isOpen, onClose }) {
  const [mode, setMode] = useState("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [submittedMessage, setSubmittedMessage] = useState("");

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

  if (!isOpen) return null;

  function handleSubmit(e) {
    e.preventDefault();
    setSubmittedMessage(
      mode === "signin"
        ? "Demo mode only: sign-in preview submitted locally (no backend connected)."
        : "Demo mode only: account preview submitted locally (no backend connected)."
    );
  }

  function switchMode(nextMode) {
    setMode(nextMode);
    setSubmittedMessage("");
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Account access"
    >
      <div
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-[1px]"
      />

      <div className="relative z-10 w-full max-w-[420px] rounded-[24px] bg-white p-6 sm:p-7 shadow-[0_20px_50px_rgba(0,0,0,0.22)]">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close account modal"
          className="focus-hoover absolute top-4 right-4 flex h-9 w-9 items-center justify-center rounded-full hover:bg-[#F3F3F3] text-[#080808] transition-colors cursor-pointer"
        >
          <X className="h-5 w-5" />
        </button>

        <h2 className="text-[24px] font-extrabold tracking-[-0.02em] text-[#080808] mb-1">
          {mode === "signin" ? "Welcome Back" : "Create Account"}
        </h2>
        <p className="text-[13px] text-[#555555] mb-5">
          Manage your Hoover floor care experience on this page.
        </p>

        {/* Mode toggle */}
        <div className="grid grid-cols-2 rounded-full bg-[#F3F3F3] p-1 mb-5">
          <button
            type="button"
            onClick={() => switchMode("signin")}
            className={`rounded-full py-2 text-[13px] font-bold transition-colors cursor-pointer ${
              mode === "signin"
                ? "bg-white text-[#080808] shadow-sm"
                : "text-[#555555] hover:text-[#080808]"
            }`}
          >
            Sign In
          </button>
          <button
            type="button"
            onClick={() => switchMode("register")}
            className={`rounded-full py-2 text-[13px] font-bold transition-colors cursor-pointer ${
              mode === "register"
                ? "bg-white text-[#080808] shadow-sm"
                : "text-[#555555] hover:text-[#080808]"
            }`}
          >
            Register
          </button>
        </div>

        {submittedMessage ? (
          <div className="rounded-2xl bg-[#F3F3F3] p-5 text-center">
            <CheckCircle2 className="h-9 w-9 text-[#CC0025] mx-auto mb-2.5" />
            <p className="text-[14px] font-semibold text-[#080808] mb-4">
              {submittedMessage}
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmittedMessage("");
                onClose();
              }}
              className="focus-hoover rounded-full bg-[#CC0025] hover:bg-[#A90020] px-7 py-2.5 text-[14px] font-bold text-white cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            {mode === "register" && (
              <div>
                <label
                  htmlFor="account-name"
                  className="block text-[13px] font-bold text-[#080808] mb-1.5"
                >
                  Full Name
                </label>
                <input
                  id="account-name"
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Alex Jordan"
                  className="w-full rounded-xl border border-[#DCDCDC] px-3.5 py-2.5 text-[14px] text-[#080808] focus:border-[#080808] focus:outline-none"
                />
              </div>
            )}

            <div>
              <label
                htmlFor="account-email"
                className="block text-[13px] font-bold text-[#080808] mb-1.5"
              >
                Email Address
              </label>
              <input
                id="account-email"
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@example.com"
                className="w-full rounded-xl border border-[#DCDCDC] px-3.5 py-2.5 text-[14px] text-[#080808] focus:border-[#080808] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="account-password"
                className="block text-[13px] font-bold text-[#080808] mb-1.5"
              >
                Password
              </label>
              <input
                id="account-password"
                type="password"
                required
                minLength={6}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-xl border border-[#DCDCDC] px-3.5 py-2.5 text-[14px] text-[#080808] focus:border-[#080808] focus:outline-none"
              />
            </div>

            <button
              type="submit"
              className="focus-hoover w-full rounded-full bg-[#CC0025] hover:bg-[#A90020] py-3.5 text-[15px] font-bold text-white transition-colors cursor-pointer"
            >
              {mode === "signin" ? "Sign In" : "Create Account"}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
