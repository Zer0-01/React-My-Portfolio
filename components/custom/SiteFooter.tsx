import Link from "next/link";
import { ArrowUp } from "lucide-react";

import { BrandIcon } from "@/components/custom/BrandIcon";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { FooterArt } from "@/components/custom/FooterArt";
import { navLinks } from "@/data/navigation";
import { email, githubHref, linkedinHref, location, resume } from "@/data/profile";

const footerLinkClass =
  "inline-flex min-h-control items-center rounded-xs text-body-md text-muted-foreground underline-offset-4 transition-colors duration-hover ease-state hover:text-foreground hover:underline";

/** DESIGN.md footer: a calm closing area with brand, routes and contact links above the skyline. */
export function SiteFooter() {
  // Set at build time; refreshed on every deploy.
  const year = new Date().getFullYear();

  return (
    <footer className="overflow-clip">
      <div className="page-container pt-12 lg:pt-16">
        <div className="grid gap-x-grid gap-y-12 md:grid-cols-12">
          <div className="flex items-start gap-4 md:col-span-5 lg:col-span-6">
            <BrandIcon variant="tile" className="size-14" />
            <div>
              <p className="font-heading text-headline-sm">Anas Zulkifli</p>
              <p className="mt-1 text-body-md text-muted-foreground">Software Engineer</p>
              <p className="text-body-md text-muted-foreground">{location}</p>
            </div>
          </div>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap gap-x-12 gap-y-8 md:col-span-7 md:justify-between lg:col-span-5 lg:col-start-8"
          >
            <div>
              <p id="footer-explore" className="text-label-lg">
                Explore
              </p>
              <ul aria-labelledby="footer-explore" className="mt-2">
                {navLinks.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className={footerLinkClass}>
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <p id="footer-connect" className="text-label-lg">
                Connect
              </p>
              <ul aria-labelledby="footer-connect" className="mt-2">
                <li>
                  <ExternalLink href={linkedinHref} className={footerLinkClass}>
                    LinkedIn
                  </ExternalLink>
                </li>
                <li>
                  <ExternalLink href={githubHref} className={footerLinkClass}>
                    GitHub
                  </ExternalLink>
                </li>
                <li>
                  <a href={`mailto:${email}`} className={footerLinkClass}>
                    {email}
                  </a>
                </li>
                <li>
                  <a href={resume.href} download={resume.downloadName} className={footerLinkClass}>
                    {`Résumé (${resume.fileLabel})`}
                  </a>
                </li>
              </ul>
            </div>
          </nav>
        </div>

        <div className="mt-8 flex items-center justify-between gap-4 text-body-sm text-muted-foreground">
          <p>© {year} Anas Zulkifli</p>
          {/* No element has id="top", so browsers scroll to the very top of the page. */}
          <a href="#top" className={footerLinkClass}>
            <span className="flex items-center gap-2">
              Back to top <ArrowUp aria-hidden="true" className="size-4" />
            </span>
          </a>
        </div>
      </div>

      <FooterArt />
    </footer>
  );
}
