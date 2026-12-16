import type { ComponentProps } from "react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { contactHref } from "@/data/profile";

interface ContactButtonProps {
  variant?: ComponentProps<typeof PortfolioButton>["variant"];
  className?: string;
}

/** The site navigation's single contact action. */
export function ContactButton({ variant = "outline", className }: ContactButtonProps) {
  return (
    <PortfolioButton asChild variant={variant} className={className}>
      <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
        Let&apos;s talk
      </ExternalLink>
    </PortfolioButton>
  );
}
