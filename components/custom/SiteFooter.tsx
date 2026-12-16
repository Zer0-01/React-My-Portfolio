import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { CursorMark } from "@/components/custom/CursorMark";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { catalogLink, navSections } from "@/data/navigation";
import { contactHref, cvHref, email, githubHref, linkedinHref } from "@/data/profile";

const profileLinks = [
  { label: "LinkedIn", href: linkedinHref },
  { label: "GitHub", href: githubHref },
];

const footerLinkClass =
  "inline-flex min-h-control items-center rounded-sm text-label-md text-on-surface-muted underline-offset-4 transition-colors duration-fast ease-standard hover:text-on-surface hover:underline";

export function SiteFooter() {
  // Set at build time; refreshed on every deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="page-container">
      {/* DESIGN.md contact panel: inverse petrol with an amber call to action. */}
      <section
        aria-labelledby="footer-cta-heading"
        className="rounded-xl bg-inverse-surface p-6 text-inverse-on-surface md:p-8 lg:p-12"
      >
        <h2 id="footer-cta-heading" className="text-headline-lg">Have a product in mind?</h2>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <PortfolioButton asChild variant="accent" className="focus-visible:outline-inverse-on-surface">
            <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
              Let&apos;s work together
            </ExternalLink>
          </PortfolioButton>
          <PortfolioButton asChild variant="outline-inverse">
            <ExternalLink href={cvHref}>View CV</ExternalLink>
          </PortfolioButton>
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
      </section>

      <div className="mt-12 flex flex-col gap-8 border-t border-divider py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <CursorMark />
          <div className="font-mono text-technical">
            <p className="text-on-surface">Anas Zulkifli</p>
            <p className="text-on-surface-muted">Software Engineer</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex gap-12">
          <ul>
            {navSections.map((section) => (
              <li key={section.id}>
                <Link href={`/#${section.id}`} className={footerLinkClass}>
                  {section.label}
                </Link>
              </li>
            ))}
            <li>
              <Link href={catalogLink.href} className={footerLinkClass}>
                {catalogLink.label}
              </Link>
            </li>
          </ul>
          <ul>
            {profileLinks.map((link) => (
              <li key={link.label}>
                <ExternalLink href={link.href} className={footerLinkClass}>
                  {link.label}
                </ExternalLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      <div className="flex items-center justify-between gap-4 border-t border-divider py-4 text-label-md text-on-surface-muted">
        <p>© {year} Anas Zulkifli</p>
        {/* No element has id="top", so browsers scroll to the very top of the page. */}
        <a href="#top" className={footerLinkClass}>
          <span className="flex items-center gap-2">
            Back to top <ArrowUp aria-hidden="true" className="size-4" />
          </span>
        </a>
      </div>
    </footer>
  );
}
