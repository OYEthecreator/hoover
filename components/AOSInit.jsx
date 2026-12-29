"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import AOS from "aos";
import "aos/dist/aos.css";

export default function AOSInit() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReduced) {
      document.documentElement.classList.remove("aos-initialized");
      document.documentElement.setAttribute("data-aos-reduced", "true");
      return;
    }

    document.documentElement.classList.add("aos-initialized");

    AOS.init({
      duration: 650,
      easing: "ease-out-cubic",
      once: true,
      offset: 55,
      delay: 0,
      anchorPlacement: "top-bottom",
      disable: false,
    });

    const refreshTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 120);

    return () => clearTimeout(refreshTimer);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (document.documentElement.getAttribute("data-aos-reduced") === "true") {
      return;
    }

    const navTimer = setTimeout(() => {
      AOS.refreshHard();
    }, 80);

    return () => clearTimeout(navTimer);
  }, [pathname]);

  return null;
}
