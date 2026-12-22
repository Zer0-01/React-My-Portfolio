import type { Metadata } from "next";

import { BentoCard } from "@/components/custom/BentoCard";
import { ContactButton } from "@/components/custom/ContactButton";
import { CopyEmailButton } from "@/components/custom/CopyEmailButton";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { PageIntro } from "@/components/custom/PageIntro";
import { PageTransition } from "@/components/custom/PageTransition";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ResumeButton } from "@/components/custom/ResumeButton";
import { email, githubHref, linkedinHref } from "@/data/profile";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Contact",
  description: "Contact Anas Zulkifli about full-time roles and freelance projects, on WhatsApp, by email or on LinkedIn.",
  path: "/contact",
});

/** No contact form: there is no delivery service yet, so the page offers only channels that work. */
export default function ContactPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-container pb-section">
        <PageIntro title="Contact" lead="Tell me about a role or a product you have in mind. WhatsApp and email both reach me directly.">
          <ContactButton size="lg" />
        </PageIntro>

        <div className="mt-12 grid gap-grid lg:mt-20 lg:grid-cols-12">
          <BentoCard as="section" aria-labelledby="email-heading" className="lg:col-span-7">
            <h2 id="email-heading" className="text-headline-sm">
              Email
            </h2>
            <a
              href={`mailto:${email}`}
              className="mt-4 mb-6 inline-flex min-h-control items-center rounded-xs text-body-lg break-all text-link underline underline-offset-4"
            >
              {email}
            </a>
            <CopyEmailButton email={email} />
          </BentoCard>

          <BentoCard as="section" aria-labelledby="profiles-heading" className="lg:col-span-5">
            <h2 id="profiles-heading" className="text-headline-sm">
              Profiles and résumé
            </h2>
            <div className="mt-4 flex flex-wrap gap-3">
              <PortfolioButton asChild variant="secondary">
                <ExternalLink href={linkedinHref}>LinkedIn</ExternalLink>
              </PortfolioButton>
              <PortfolioButton asChild variant="secondary">
                <ExternalLink href={githubHref}>GitHub</ExternalLink>
              </PortfolioButton>
              <ResumeButton variant="secondary" />
            </div>
          </BentoCard>
        </div>
      </main>
    </PageTransition>
  );
}
