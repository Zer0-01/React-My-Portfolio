import { ExternalLink } from "@/components/custom/ExternalLink";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { contactHref } from "@/data/profile";

interface ContactButtonProps {
  className?: string;
}

/** Secondary call to action used in the site navigation. */
export function ContactButton({ className }: ContactButtonProps) {
  return (
    <PortfolioButton asChild variant="outline" className={className}>
      <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
        Let&apos;s talk
      </ExternalLink>
    </PortfolioButton>
  );
}
