"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Fades each `[data-reveal]` section in once as it scrolls into view (DESIGN.md section reveal).
 * Only sections below the fold are hidden, and only after hydration, so nothing in view flickers
 * and content stays visible without JavaScript. Runs again on each route: the footer outlives a
 * route change, so a section already revealed stays revealed, and one still hidden is shown if the
 * new page brings it into view. Does nothing under reduced motion.
 */
export function SectionReveal() {
  const pathname = usePathname();

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const below: HTMLElement[] = [];
    for (const section of document.querySelectorAll<HTMLElement>('[data-reveal]:not([data-reveal="shown"])')) {
      if (section.getBoundingClientRect().top > window.innerHeight) below.push(section);
      else section.setAttribute("data-reveal", "shown");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          entry.target.setAttribute("data-reveal", "shown");
          observer.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    for (const section of below) {
      section.setAttribute("data-reveal", "hidden");
      observer.observe(section);
    }
    return () => observer.disconnect();
  }, [pathname]);

  return null;
}
