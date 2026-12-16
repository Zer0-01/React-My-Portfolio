import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md "Buttons, links and icons". Overrides the base shadcn Button's default variant, so
 * every variant here starts from the same base classes. Use `asChild` with a Link or ExternalLink.
 */
const portfolioButtonVariants = cva(
  [
    "h-auto rounded-sm text-label-md shadow-none",
    "transition-colors duration-fast ease-standard",
    "focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-focus",
    "disabled:bg-disabled-surface disabled:text-disabled-text disabled:opacity-100",
    "aria-disabled:pointer-events-none aria-disabled:bg-disabled-surface aria-disabled:text-disabled-text aria-disabled:opacity-100",
  ],
  {
    variants: {
      variant: {
        /** Dominant action in a local group. */
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        /** Highest-priority conversion or contact action. Use sparingly. */
        accent: "bg-action-accent text-on-action-accent hover:bg-action-accent-hover active:bg-action-accent-pressed",
        /** Supporting action on a tonal primary surface. */
        tonal: "bg-surface-primary-2 text-on-surface-primary hover:bg-surface-primary-3 active:bg-surface-primary-3",
        /** Alternative action: transparent with an essential control outline. */
        outline:
          "border border-control-outline-neutral bg-transparent text-on-surface hover:bg-surface-neutral-2 active:bg-surface-neutral-3",
        /** Low-emphasis navigation or icon control. */
        ghost: "bg-transparent text-on-surface hover:bg-surface-neutral-2 active:bg-surface-neutral-3",
        /** Ghost on an inverse petrol panel (floating nav, contact panel). */
        "ghost-inverse":
          "bg-transparent text-inverse-on-surface hover:bg-inverse-on-surface/10 active:bg-inverse-on-surface/15 focus-visible:outline-inverse-on-surface",
        /** Outline on an inverse petrol panel. */
        "outline-inverse":
          "border border-inverse-muted bg-transparent text-inverse-on-surface hover:bg-inverse-on-surface/10 active:bg-inverse-on-surface/15 focus-visible:outline-inverse-on-surface",
      },
      size: {
        default: "min-h-control px-4 py-2 has-[>svg]:px-4",
        icon: "size-control p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  },
);

type PortfolioButtonProps = Omit<ComponentProps<typeof Button>, "variant" | "size"> &
  VariantProps<typeof portfolioButtonVariants>;

export function PortfolioButton({ variant, size, className, ...props }: PortfolioButtonProps) {
  return <Button className={cn(portfolioButtonVariants({ variant, size }), className)} {...props} />;
}
