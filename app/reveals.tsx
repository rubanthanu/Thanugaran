"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

export function Reveals() {
  const pathname = usePathname();

  useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motion.matches || !("IntersectionObserver" in window)) return;

    // Keep all content visible until it enters the viewport, even without JS.
    const observer = new IntersectionObserver((entries) => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        observer.unobserve(target);
        if (motion.matches || target.matches(":focus-within")) continue;
        target.animate(
          [{ opacity: 0.55, transform: "translateY(12px)" }, { opacity: 1, transform: "translateY(0)" }],
          { duration: 410, easing: "cubic-bezier(.2,.7,.3,1)" }
        );
      }
    });

    const elements = document.querySelectorAll(
      ".section-head, .project-open, .bio, .education, .skill-row, .contact-actions, .study .split-section"
    );
    for (const el of elements) {
      if (el.getBoundingClientRect().top >= window.innerHeight) observer.observe(el);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
