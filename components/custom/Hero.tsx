import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { HeroArt } from "@/components/custom/HeroArt";
import { LocalTime } from "@/components/custom/LocalTime";
import { Magnetic } from "@/components/custom/Magnetic";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ResumeButton } from "@/components/custom/ResumeButton";
import { StatusBadge } from "@/components/custom/StatusBadge";
import { catalogLink } from "@/data/navigation";
import { githubHref, linkedinHref } from "@/data/profile";

const profileLinks = [
  { label: "LinkedIn", href: linkedinHref, Icon: Linkedin },
  { label: "GitHub", href: githubHref, Icon: Github },
];

/** DESIGN.md hero: a full-bleed cinematic split of statement and portrait, behind the floating nav. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="cinematic under-header overflow-clip">
      <div className="page-container grid items-center gap-12 py-12 md:py-16 lg:grid-cols-12 lg:gap-grid lg:py-20">
        <div className="stagger-rise min-w-0 lg:col-span-7">
          <p className="font-mono text-mono text-muted-foreground">Anas Zulkifli · Software Engineer</p>

          <h1 id="hero-heading" className="mt-6 animate-unmask text-display-xl">
            I build digital products from idea to launch
          </h1>

          <p className="mt-6 max-w-xl text-body-xl text-muted-foreground">I design, build and ship web and mobile apps.</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <PortfolioButton asChild variant="accent" size="lg">
              <Link href={catalogLink.href}>
                <Magnetic>
                  Explore projects
                  <ArrowRight aria-hidden="true" />
                </Magnetic>
              </Link>
            </PortfolioButton>
            <ResumeButton size="lg" />

            <ul className="flex items-center gap-1">
              {profileLinks.map(({ label, href, Icon }) => (
                <li key={label}>
                  <PortfolioButton asChild variant="ghost" size="icon">
                    <ExternalLink href={href} aria-label={`${label} (opens in a new tab)`} newTabHint={null}>
                      <Icon aria-hidden="true" className="size-5" />
                    </ExternalLink>
                  </PortfolioButton>
                </li>
              ))}
            </ul>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-2 text-body-sm text-muted-foreground">
            <StatusBadge status="success">Open to opportunities</StatusBadge>
            <p>
              Kuala Lumpur, Malaysia · <LocalTime />
            </p>
          </div>
        </div>

        <div className="mx-auto w-full max-w-xs sm:max-w-sm lg:col-span-4 lg:col-start-9 lg:max-w-none">
          <HeroArt>
            <div className="relative aspect-portrait animate-image-reveal overflow-hidden rounded-2xl bg-white">
              <Image
                src="/profile-picture.jpeg"
                alt="Portrait of Anas Zulkifli"
                fill
                priority
                sizes="(min-width: 1024px) 33vw, (min-width: 640px) 384px, 320px"
                className="object-cover"
              />
            </div>
          </HeroArt>
        </div>
      </div>
    </section>
  );
}
