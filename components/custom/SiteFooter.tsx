import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { BrandIcon } from "@/components/custom/BrandIcon";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { navLinks } from "@/data/navigation";
import { email, githubHref, linkedinHref } from "@/data/profile";

const profileLinks = [
  { label: "LinkedIn", href: linkedinHref },
  { label: "GitHub", href: githubHref },
];

const footerLinkClass =
  "inline-flex min-h-control items-center rounded-xs text-body-sm text-muted-foreground underline-offset-4 transition-colors duration-hover ease-state hover:text-foreground hover:underline";

/** DESIGN.md footer: a calm closing area with brand, routes, profiles and email. */
export function SiteFooter() {
  // Set at build time; refreshed on every deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="page-container">
      <div className="flex flex-col gap-8 border-t py-12 md:flex-row md:items-start md:justify-between">
        <div className="flex items-center gap-4">
          <BrandIcon variant="tile" className="size-10" />
          <div className="font-mono text-mono">
            <p>Anas Zulkifli</p>
            <p className="text-muted-foreground">Software Engineer</p>
          </div>
        </div>

        <nav aria-label="Footer navigation" className="flex flex-wrap gap-x-16 gap-y-4">
          <ul>
            {navLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} className={footerLinkClass}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <ul>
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

      <div className="flex items-center justify-between gap-4 border-t py-4 text-body-sm text-muted-foreground">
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
