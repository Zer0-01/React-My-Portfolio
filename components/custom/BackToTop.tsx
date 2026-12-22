"use client";

import { useEffect, useState } from "react";
import { ArrowUp } from "lucide-react";

import { PortfolioButton } from "@/components/custom/PortfolioButton";

/** Shown once the visitor has scrolled past roughly one and a half screens. */
const showAfterViewports = 1.5;

/**
 * DESIGN.md BackToTop: appears only after meaningful scrolling, scrolls instantly under reduced
 * motion, and moves focus to the page heading so keyboard users continue from the top.
 */
export function BackToTop() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => {
      const footer = document.querySelector("body > footer")?.getBoundingClientRect();
      // The footer has its own "Back to top" link, so the button steps aside there.
      const footerVisible = footer !== undefined && footer.top < window.innerHeight;
      setVisible(!footerVisible && window.scrollY > window.innerHeight * showAfterViewports);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  const scrollToTop = () => {
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });

    const heading = document.querySelector<HTMLElement>("main h1");
    if (heading) {
      heading.tabIndex = -1;
      heading.focus({ preventScroll: true });
    }
  };

  // Not rendered while hidden, so it is never an invisible tab stop.
  if (!visible) return null;

  return (
    <PortfolioButton
      type="button"
      variant="secondary"
      size="icon"
      aria-label="Back to top"
      onClick={scrollToTop}
      className="fixed right-4 bottom-4 z-(--z-header) border shadow-floating animate-in fade-in-0 animation-duration-enter md:bottom-6"
    >
      <ArrowUp aria-hidden="true" className="size-5" />
    </PortfolioButton>
  );
}
