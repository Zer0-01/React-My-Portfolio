import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

/**
 * DESIGN.md buttons: 44px pills with a small press scale. Overrides the base shadcn Button's default
 * variant, so every variant here starts from the same base classes. Inside a `.cinematic` scope the
 * same variants resolve to the cinematic palette. Use `asChild` with a Link or ExternalLink.
 */
const portfolioButtonVariants = cva(
  [
    "h-auto rounded-full text-label-md shadow-none",
    "transition-[background-color,color,border-color,scale] duration-hover ease-expressive active:duration-press motion-safe:active:scale-98",
    "focus-visible:ring-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-solid focus-visible:outline-ring",
    "disabled:border-transparent disabled:bg-disabled disabled:text-disabled-foreground disabled:opacity-100",
  ],
  {
    variants: {
      variant: {
        /** Dominant action in a local group. */
        primary: "bg-primary text-primary-foreground hover:bg-primary-hover active:bg-primary-pressed",
        /** Amber: one deliberate featured action, mostly in cinematic sections. */
        accent: "bg-accent text-accent-foreground hover:bg-accent-hover active:bg-accent-pressed",
        /** Supporting tonal action. */
        secondary: "bg-secondary text-secondary-foreground hover:bg-secondary-hover active:bg-secondary-hover",
        /** Alternative action with a visible control boundary. */
        outline: "border border-input bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground",
        /** Low-emphasis or icon control. */
        ghost: "bg-transparent text-foreground hover:bg-secondary hover:text-secondary-foreground",
      },
      size: {
        default: "min-h-control px-4 py-2 has-[>svg]:px-4",
        /** Hero and contact calls to action. */
        lg: "min-h-12 px-6 py-3 has-[>svg]:px-6",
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
