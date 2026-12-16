import { cn } from "@/lib/utils";

/** The AZ monogram on a 100-unit grid; brand/ holds the exported files made from the same paths. */
const letterA = "M4 90L38 8H56L72.2 47H54.2L47 29.7L22 90ZM76 78H85L90 90H74Z";
const letterZ = "M39.8 47H98L66 78H76L74 90H32L64 59H34.9Z";

interface BrandIconProps {
  /**
   * "monogram": the letters alone; the A takes the current text colour, the Z is amber.
   * "tile": the app icon, on its petrol squircle.
   */
  variant?: "monogram" | "tile";
  className?: string;
}

/** The AZ brand icon. Decorative: the name always sits next to it. */
export function BrandIcon({ variant = "monogram", className }: BrandIconProps) {
  if (variant === "tile") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" focusable="false" className={cn("size-8 shrink-0", className)}>
        <rect width="100" height="100" rx="24" className="fill-inverse-surface" />
        <g transform="translate(11.24 12.76) scale(0.76)">
          <path d={letterA} className="fill-inverse-on-surface" />
          <path d={letterZ} className="fill-action-accent" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="2 6 98 86" aria-hidden="true" focusable="false" className={cn("h-6 w-auto shrink-0", className)}>
      <path d={letterA} className="fill-current" />
      <path d={letterZ} className="fill-action-accent" />
    </svg>
  );
}
