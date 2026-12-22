"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";

import { usePointerEffects } from "@/lib/usePointerEffects";

const maxDegrees = 3;
const spring = { stiffness: 200, damping: 25 };

/** Tilts a card's media as the pointer moves over the surrounding <article>, whose hit area stays still. */
export function Tilt({ children, className }: { children: ReactNode; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const enabled = usePointerEffects();
  const rotateX = useSpring(0, spring);
  const rotateY = useSpring(0, spring);

  useEffect(() => {
    const card = ref.current?.closest("article");
    if (!enabled || !card) return;

    const move = (event: PointerEvent) => {
      const box = card.getBoundingClientRect();
      rotateY.set(((event.clientX - box.left) / box.width - 0.5) * 2 * maxDegrees);
      rotateX.set(((event.clientY - box.top) / box.height - 0.5) * -2 * maxDegrees);
    };
    const reset = () => {
      rotateX.set(0);
      rotateY.set(0);
    };

    card.addEventListener("pointermove", move);
    card.addEventListener("pointerleave", reset);
    return () => {
      card.removeEventListener("pointermove", move);
      card.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [enabled, rotateX, rotateY]);

  return (
    <motion.div ref={ref} style={{ rotateX, rotateY, transformPerspective: 1000 }} className={className}>
      {children}
    </motion.div>
  );
}
