import type { ComponentProps } from "react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { Magnetic } from "@/components/custom/Magnetic";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { contactHref } from "@/data/profile";

type ContactButtonProps = Pick<ComponentProps<typeof PortfolioButton>, "variant" | "size" | "className">;

/** The direct contact action: opens a WhatsApp conversation. */
export function ContactButton(props: ContactButtonProps) {
  return (
    <PortfolioButton asChild {...props}>
      <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
        <Magnetic>Message me on WhatsApp</Magnetic>
      </ExternalLink>
    </PortfolioButton>
  );
}
