import type { HTMLAttributes } from "react";

import { cn } from "@/lib/utils";

export type SurfaceTone = "card" | "muted" | "secondary" | "cinematic";

const tones: Record<SurfaceTone, string> = {
  card: "border bg-card text-card-foreground",
  muted: "bg-muted text-foreground",
  secondary: "bg-secondary text-secondary-foreground",
  /** Petrol showcase. `.cinematic` rescopes every token for descendants, in both themes. */
  cinematic: "cinematic bg-card text-card-foreground",
};

interface SurfaceProps extends HTMLAttributes<HTMLElement> {
  as?: "div" | "section" | "article" | "aside" | "li";
  tone?: SurfaceTone;
}

/** A flat DESIGN.md surface: fill, foreground and border. Shape and spacing belong to the caller. */
export function Surface({ as: Element = "div", tone = "card", className, ...props }: SurfaceProps) {
  return <Element className={cn(tones[tone], className)} {...props} />;
}
