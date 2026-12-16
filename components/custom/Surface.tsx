"use client";

import { createContext, useContext, type HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type SurfaceFamily = "neutral" | "primary" | "secondary";
export type SurfaceLevel = 0 | 1 | 2 | 3;

const SurfaceContext = createContext<{ family: SurfaceFamily; level: SurfaceLevel }>({
  family: "neutral",
  level: 0,
});

// Literal class names so Tailwind can find them.
const backgrounds: Record<SurfaceFamily, Record<SurfaceLevel, string>> = {
  neutral: { 0: "bg-surface-neutral-0", 1: "bg-surface-neutral-1", 2: "bg-surface-neutral-2", 3: "bg-surface-neutral-3" },
  primary: { 0: "bg-surface-primary-0", 1: "bg-surface-primary-1", 2: "bg-surface-primary-2", 3: "bg-surface-primary-3" },
  secondary: {
    0: "bg-surface-secondary-0",
    1: "bg-surface-secondary-1",
    2: "bg-surface-secondary-2",
    3: "bg-surface-secondary-3",
  },
};

const foregrounds: Record<SurfaceFamily, string> = {
  neutral: "text-on-surface",
  primary: "text-on-surface-primary",
  secondary: "text-on-surface-secondary",
};

/** Border strength follows the component's own level; level 0 has no border. */
const borders: Record<SurfaceFamily, Record<Exclude<SurfaceLevel, 0>, string>> = {
  neutral: { 1: "border border-border-neutral-1", 2: "border border-border-neutral-2", 3: "border border-border-neutral-3" },
  primary: { 1: "border border-border-primary-1", 2: "border border-border-primary-2", 3: "border border-border-primary-3" },
  secondary: {
    1: "border border-border-secondary-1",
    2: "border border-border-secondary-2",
    3: "border border-border-secondary-3",
  },
};

interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "article" | "aside" | "header" | "footer" | "li";
  /** Defaults to the parent surface's family; the page root is neutral. */
  family?: SurfaceFamily;
  /**
   * Defaults to one level above the parent surface, capped at 3. Set 0 only for a deliberately
   * independent full-width section that starts a new root.
   */
  level?: SurfaceLevel;
  /** Only when the boundary carries meaning. Decorative surfaces stay borderless. */
  bordered?: boolean;
}

/**
 * DESIGN.md contextual tonal hierarchy: fills and foregrounds by family and level, and passes its
 * family and level to nested surfaces. Shape and spacing belong to the composing component.
 */
export function Surface({ as: Element = "div", family, level, bordered = false, className, ...props }: SurfaceProps) {
  const parent = useContext(SurfaceContext);
  const resolvedFamily = family ?? parent.family;
  const resolvedLevel = level ?? (Math.min(parent.level + 1, 3) as SurfaceLevel);

  return (
    <SurfaceContext.Provider value={{ family: resolvedFamily, level: resolvedLevel }}>
      <Element
        data-surface={`${resolvedFamily}-${resolvedLevel}`}
        className={cn(
          backgrounds[resolvedFamily][resolvedLevel],
          foregrounds[resolvedFamily],
          bordered && resolvedLevel > 0 && borders[resolvedFamily][resolvedLevel as Exclude<SurfaceLevel, 0>],
          className,
        )}
        {...props}
      />
    </SurfaceContext.Provider>
  );
}
