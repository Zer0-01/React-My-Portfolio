"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Pause, Play } from "lucide-react";

import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { usePointerEffects } from "@/lib/usePointerEffects";

/**
 * The hero's one visual: architectural line art orbiting the portrait. The art is decorative; it
 * pauses from its button, offscreen and in hidden tabs, and is static under reduced motion.
 */
export function HeroArt({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);
  const [onScreen, setOnScreen] = useState(true);
  const parallax = usePointerEffects();
  const { scrollY } = useScroll();
  const drift = useTransform(scrollY, [0, 800], [0, 48]);

  useEffect(() => {
    if (!ref.current) return;
    let intersecting = true;
    const update = () => setOnScreen(intersecting && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      intersecting = entry.isIntersecting;
      update();
    });
    observer.observe(ref.current);
    document.addEventListener("visibilitychange", update);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", update);
    };
  }, []);

  return (
    <div ref={ref} data-ambient={paused || !onScreen ? "paused" : "running"} className="relative isolate">
      <motion.svg
        viewBox="0 0 600 720"
        aria-hidden="true"
        focusable="false"
        style={{ y: parallax ? drift : 0 }}
        className="absolute inset-0 -z-10 size-full overflow-visible"
        fill="none"
      >
        <g className="stroke-border" strokeWidth="1">
          <path d="M-60 120H660M-60 360H660M-60 600H660M60 -40V760M300 -40V760M540 -40V760" />
          <circle cx="300" cy="360" r="330" />
          <circle cx="300" cy="360" r="400" strokeDasharray="2 10" />
        </g>
        <g className="origin-center animate-orbit transform-fill">
          <circle cx="300" cy="360" r="330" />
          <path d="M300 30A330 330 0 0 1 630 360" className="stroke-accent" strokeWidth="3" />
          <circle cx="630" cy="360" r="9" className="fill-accent" />
          <circle cx="-30" cy="360" r="6" className="fill-primary" />
        </g>
        <g className="animate-float">
          <path d="M520 20L640 -20L600 100Z" className="fill-card stroke-primary" />
          <path d="M520 20L600 100L570 34Z" className="fill-primary/40" />
        </g>
      </motion.svg>

      {children}

      <PortfolioButton
        type="button"
        variant="secondary"
        size="icon"
        aria-label={paused ? "Play background animation" : "Pause background animation"}
        onClick={() => setPaused((value) => !value)}
        className="absolute right-3 bottom-3 motion-reduce:hidden"
      >
        {paused ? <Play aria-hidden="true" className="size-5" /> : <Pause aria-hidden="true" className="size-5" />}
      </PortfolioButton>
    </div>
  );
}
