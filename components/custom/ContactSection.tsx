import { ExternalLink } from "@/components/custom/ExternalLink";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ResumeButton } from "@/components/custom/ResumeButton";
import { contactHref, email } from "@/data/profile";

/**
 * DESIGN.md contact: an inverse petrol panel with an amber call to action. The contact form is not
 * built yet (it needs a delivery service), so the panel offers WhatsApp, email and the résumé.
 */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" data-reveal className="w-full scroll-mt-28 pt-section">
      <div className="rounded-xl bg-inverse-surface p-6 text-inverse-on-surface md:p-8 lg:p-12">
        <h2 id="contact-heading" className="text-headline-lg">
          Have a product in mind?
        </h2>
        <p className="mt-4 max-w-reading text-body-lg text-inverse-muted">
          Tell me what you&apos;re building. Message me on WhatsApp or send an email.
        </p>

        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PortfolioButton asChild variant="accent" className="focus-visible:outline-inverse-on-surface">
            <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
              Let&apos;s work together
            </ExternalLink>
          </PortfolioButton>
          <ResumeButton variant="outline-inverse" />
        </div>

        <p className="mt-6 text-body-md text-inverse-muted">
          Or email{" "}
          <a
            href={`mailto:${email}`}
            className="rounded-xs text-inverse-on-surface underline underline-offset-4 focus-visible:outline-inverse-on-surface"
          >
            {email}
          </a>
        </p>
      </div>
    </section>
  );
}
