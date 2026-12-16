import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { BrandIcon } from "@/components/custom/BrandIcon";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { catalogLink, navSections } from "@/data/navigation";
import { email, githubHref, linkedinHref } from "@/data/profile";

const profileLinks = [
  { label: "LinkedIn", href: linkedinHref },
  { label: "GitHub", href: githubHref },
];

const footerLinkClass =
  "inline-flex min-h-control items-center rounded-sm text-label-md text-on-surface-muted underline-offset-4 transition-colors duration-fast ease-standard hover:text-on-surface hover:underline";

/** DESIGN.md footer: flat neutral brand, navigation, social links, contact information and copyright. */
export function SiteFooter() {
  // Set at build time; refreshed on every deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="page-container">
      <div className="flex flex-col gap-8 border-t border-divider py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <BrandIcon variant="tile" />
          <div className="font-mono text-technical">
            <p className="text-on-surface">Anas Zulkifli</p>
            <p className="text-on-surface-muted">Software Engineer</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-12 gap-y-4">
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
            <li>
              <Link href="/#contact" className={footerLinkClass}>
                Contact
              </Link>
            </li>
            {profileLinks.map((link) => (
              <li key={link.label}>
                <ExternalLink href={link.href} className={footerLinkClass}>
                  {link.label}
                </ExternalLink>
              </li>
            ))}
            <li>
              <a href={`mailto:${email}`} className={footerLinkClass}>
                {email}
              </a>
            </li>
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
