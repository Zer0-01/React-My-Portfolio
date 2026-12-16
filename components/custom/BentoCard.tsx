import type { ComponentProps } from "react";

import { Surface } from "@/components/custom/Surface";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md BentoCard: a flat tonal Surface with 16px corners and 24–32px padding. Borderless and
 * shadowless; its level follows the parent surface unless set.
 */
export function BentoCard({ className, ...props }: ComponentProps<typeof Surface>) {
  return <Surface className={cn("min-w-0 rounded-lg p-6 lg:p-8", className)} {...props} />;
}
