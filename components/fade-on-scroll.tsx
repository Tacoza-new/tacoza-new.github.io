"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

// Fades in [data-fade] elements as they scroll into view, on tablets and up.
// Content is visible by default: only elements still below the screen are
// hidden first, so nothing waits for this script.
export default function FadeOnScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (!window.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)").matches) return;
    const waiting = Array.from(document.querySelectorAll<HTMLElement>("[data-fade]")).filter(
      (el) => el.getBoundingClientRect().top > window.innerHeight,
    );
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.classList.remove("fade-wait");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -80px 0px" },
    );
    for (const el of waiting) {
      el.classList.add("fade-wait");
      observer.observe(el);
    }
    return () => {
      observer.disconnect();
      for (const el of waiting) el.classList.remove("fade-wait");
    };
  }, [pathname]);

  return null;
}
