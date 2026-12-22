import type { ComponentProps } from "react";

import { Surface } from "@/components/custom/Surface";
import { cn } from "@/lib/utils";

/** DESIGN.md card: a flat Surface with 16px corners and responsive 16–32px padding. */
export function BentoCard({ className, ...props }: ComponentProps<typeof Surface>) {
  return <Surface className={cn("min-w-0 rounded-lg p-card", className)} {...props} />;
}
