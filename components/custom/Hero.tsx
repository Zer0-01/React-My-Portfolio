import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Github, Linkedin } from "lucide-react";

import { BentoCard } from "@/components/custom/BentoCard";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { LocalTime } from "@/components/custom/LocalTime";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { StatusBadge } from "@/components/custom/StatusBadge";
import { catalogLink } from "@/data/navigation";
import { contactHref, cvHref, githubHref, linkedinHref } from "@/data/profile";
import { featuredSlugs, formatProjectType, getProject, type Project } from "@/data/projects";
import { techStack } from "@/data/tech-stack";

const profileLinks = [
  { label: "LinkedIn", href: linkedinHref, Icon: Linkedin },
  { label: "GitHub", href: githubHref, Icon: Github },
];

/** Engineering domains only; AI tools and tooling are not areas of expertise. */
const expertise = techStack.filter((group) => ["Mobile", "Web", "Backend & data"].includes(group.title));

const featuredProjects = featuredSlugs
  .map((slug) => getProject(slug))
  .filter((project): project is Project => project !== undefined);

const cardLabelClass = "text-eyebrow uppercase";

/** DESIGN.md balanced Bento hero: introduction and portrait, then expertise, availability and work. */
export function Hero() {
  return (
    <section aria-labelledby="hero-heading" className="grid grid-cols-4 gap-grid pt-6 md:grid-cols-8 lg:grid-cols-12">
      <BentoCard family="primary" className="col-span-4 flex flex-col md:col-span-5 lg:col-span-8">
        <p className="font-mono text-technical">Anas Zulkifli · Software Engineer</p>

        <h1 id="hero-heading" className="mt-8 max-w-4xl text-headline-display lg:mt-12">
          {/* The amber cursor is a pseudo-element, so it stays on the last word's line and is never read out. */}
          I build digital products from idea to <span className="whitespace-nowrap after:ml-1 after:inline-block after:h-2 after:w-6 after:bg-action-accent after:content-['']">launch</span>
        </h1>

        <p className="mt-6 max-w-xl text-body-lg">I design, build and ship web and mobile apps.</p>

        <div className="mt-8 flex flex-wrap items-center gap-3 lg:mt-auto lg:pt-12">
          <PortfolioButton asChild variant="accent">
            <ExternalLink href={contactHref} newTabHint="opens WhatsApp in a new tab">
              Let&apos;s work together
            </ExternalLink>
          </PortfolioButton>
          <PortfolioButton asChild variant="outline">
            <ExternalLink href={cvHref}>View CV</ExternalLink>
          </PortfolioButton>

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
      </BentoCard>

      <BentoCard family="secondary" className="col-span-4 p-3 md:col-span-3 lg:col-span-4 lg:p-3">
        <div className="relative aspect-square h-full overflow-hidden rounded-md md:aspect-auto md:min-h-80">
          <Image
            src="/profile-picture.jpeg"
            alt="Portrait of Anas Zulkifli"
            fill
            priority
            sizes="(min-width: 1024px) 33vw, (min-width: 768px) 38vw, 100vw"
            className="object-cover"
          />
        </div>
      </BentoCard>

      <BentoCard className="col-span-4">
        <h2 className={cardLabelClass}>Expertise</h2>
        <dl className="mt-4 flex flex-col gap-4">
          {expertise.map((group) => (
            <div key={group.title}>
              <dt className="text-title-lg font-heading">{group.title}</dt>
              <dd className="mt-1 text-body-sm text-on-surface-muted">{group.technologies.join(", ")}</dd>
            </div>
          ))}
        </dl>
      </BentoCard>

      <BentoCard family="secondary" className="col-span-4">
        <h2 className={cardLabelClass}>Availability</h2>
        <StatusBadge status="success" className="mt-4">
          Open to opportunities
        </StatusBadge>
        <p className="mt-6 text-body-md">
          Based in Kuala Lumpur, Malaysia. Local time <LocalTime />.
        </p>
      </BentoCard>

      <BentoCard family="primary" className="col-span-4 md:col-span-8 lg:col-span-4">
        <h2 className={cardLabelClass}>Featured work</h2>
        <ul className="mt-4 flex flex-col">
          {featuredProjects.map((project) => (
            <li key={project.slug} className="border-b border-border-primary-1 last:border-b-0">
              <Link
                href={`/projects/${project.slug}`}
                className="group flex min-h-control items-center justify-between gap-4 rounded-xs py-2"
              >
                <span className="text-label-lg underline-offset-4 group-hover:underline">{project.title}</span>
                <span className="flex shrink-0 items-center gap-2 text-label-sm">
                  {formatProjectType(project)}
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href={catalogLink.href}
          className="mt-4 inline-flex min-h-control items-center gap-2 rounded-xs text-label-md underline underline-offset-4"
        >
          All projects
          <ArrowRight aria-hidden="true" className="size-4" />
        </Link>
      </BentoCard>
    </section>
  );
}
