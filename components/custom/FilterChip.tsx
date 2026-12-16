import Link from "next/link";
import { Check } from "lucide-react";

import { cn } from "@/lib/utils";

interface FilterChipProps {
  href: string;
  selected: boolean;
  children: React.ReactNode;
}

/**
 * DESIGN.md FilterChip for a single-select filter kept in the URL. A link, so filtering works
 * without JavaScript and survives reloads; the selected chip shows a check and `aria-current`,
 * so its state never relies on colour alone.
 */
export function FilterChip({ href, selected, children }: FilterChipProps) {
  return (
    <Link
      href={href}
      scroll={false}
      aria-current={selected ? "true" : undefined}
      className={cn(
        "inline-flex min-h-control items-center gap-2 rounded-full border px-4 text-label-md transition-colors duration-fast ease-standard",
        selected
          ? "border-primary bg-primary text-primary-foreground"
          : "border-control-outline-neutral bg-surface-neutral-1 text-on-surface hover:bg-surface-neutral-2",
      )}
    >
      {selected && <Check aria-hidden="true" className="size-4" />}
      {children}
    </Link>
  );
}
