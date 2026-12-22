"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { motion, useSpring } from "framer-motion";

import { usePointerEffects } from "@/lib/usePointerEffects";

const maxOffset = 6;
const spring = { stiffness: 250, damping: 20 };

/** Shifts a button's label a few pixels toward the pointer. The button and its hit area never move. */
export function Magnetic({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLSpanElement>(null);
  const enabled = usePointerEffects();
  const x = useSpring(0, spring);
  const y = useSpring(0, spring);

  useEffect(() => {
    const target = ref.current?.closest("a, button");
    if (!enabled || !(target instanceof HTMLElement)) return;

    const move = (event: PointerEvent) => {
      const box = target.getBoundingClientRect();
      x.set(((event.clientX - box.left) / box.width - 0.5) * 2 * maxOffset);
      y.set(((event.clientY - box.top) / box.height - 0.5) * maxOffset);
    };
    const reset = () => {
      x.set(0);
      y.set(0);
    };

    target.addEventListener("pointermove", move);
    target.addEventListener("pointerleave", reset);
    return () => {
      target.removeEventListener("pointermove", move);
      target.removeEventListener("pointerleave", reset);
      reset();
    };
  }, [enabled, x, y]);

  return (
    <motion.span ref={ref} style={{ x, y }} className="inline-flex items-center gap-2">
      {children}
    </motion.span>
  );
}
