import type { ComponentProps } from "react";

interface ExternalLinkProps extends Omit<ComponentProps<"a">, "target" | "rel"> {
  href: string;
  /** Announced to screen readers after the label, e.g. "opens WhatsApp in a new tab". */
  newTabHint?: string;
}

/** A link that opens in a new tab, says so to screen readers, and isolates the opened page. */
export function ExternalLink({ children, newTabHint = "opens in a new tab", ...props }: ExternalLinkProps) {
  return (
    <a target="_blank" rel="noopener noreferrer" {...props}>
      {children}
      <span className="sr-only"> ({newTabHint})</span>
    </a>
  );
}
