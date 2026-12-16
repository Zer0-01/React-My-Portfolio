import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";

import { JsonLd } from "@/components/custom/JsonLd";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ScreenGallery } from "@/components/custom/ScreenGallery";
import { TechTagList } from "@/components/custom/TechTag";
import { getNextProject, getProject, projects, type ProjectLinks } from "@/data/projects";
import { getProjectMetadata, getProjectStructuredData } from "@/lib/projectSeo";
import { cn } from "@/lib/utils";

interface Props {
  params: Promise<{ slug: string }>;
}

/** Every project page is built ahead of time; unknown slugs 404. */
export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = getProject((await params).slug);
  return project ? getProjectMetadata(project) : {};
}

const linkLabels: Record<keyof ProjectLinks, string> = {
  appStore: "App Store",
  googlePlay: "Google Play",
  live: "Live site",
  github: "GitHub",
};

/** 3-column label + 9-column content, the same rhythm as Experience and Tech stack. */
const rowClass = "grid gap-2 border-b border-divider md:grid-cols-12 md:gap-grid";
const labelClass = "md:col-span-3";
const contentClass = "min-w-0 md:col-span-9";

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className={cn(rowClass, "py-4 md:items-center")}>
      <dt className={cn(labelClass, "text-label-md text-on-surface-muted")}>{label}</dt>
      <dd className={cn(contentClass, "text-body-md text-on-surface")}>{children}</dd>
    </div>
  );
}

function ContentSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={cn(rowClass, "gap-4 py-10 lg:py-12")}>
      <h2 id={id} className={cn(labelClass, "text-headline-sm")}>{title}</h2>
      <div className={cn(contentClass, "max-w-reading text-body-md text-on-surface-muted")}>{children}</div>
    </section>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const nextProject = getNextProject(project.slug);
  const links = (Object.keys(linkLabels) as (keyof ProjectLinks)[])
    .filter((key) => project.links[key])
    .map((key) => ({ label: linkLabels[key], href: project.links[key] as string }));

  return (
    <main id="main-content" className="page-container pt-10 pb-section lg:pt-16">
      <JsonLd data={getProjectStructuredData(project)} />
      <header>
        <h1 className="text-headline-display">{project.title}</h1>
        <p className="mt-6 max-w-reading text-body-lg text-on-surface-muted">{project.summary}</p>
      </header>

      <dl className="mt-12 border-t border-divider">
        <Fact label="Role">{project.role}</Fact>
        <Fact label="For">{project.context}</Fact>
        <Fact label="Year">{project.year}</Fact>
        <Fact label="Platform">{project.platform}</Fact>
        <Fact label="Stack">
          <TechTagList technologies={project.technologies} label={`${project.title} technologies`} />
        </Fact>
        {links.length > 0 && (
          <Fact label="Links">
            <div className="flex flex-wrap gap-2">
              {links.map((link) => (
                <PortfolioButton key={link.label} asChild variant="outline">
                  <ExternalLink href={link.href}>{link.label}</ExternalLink>
                </PortfolioButton>
              ))}
            </div>
          </Fact>
        )}
      </dl>

      {(project.screens.length > 0 || project.video) && (
        <div className="flex flex-col gap-grid border-b border-divider py-10 lg:py-12">
          <ScreenGallery title={project.title} format={project.format} screens={project.screens} />
          {project.video && (
            <video
              src={project.video}
              controls
              preload="metadata"
              aria-label={`${project.title} demo video`}
              className="aspect-video w-full rounded-lg bg-surface-neutral-1"
            />
          )}
        </div>
      )}

      <ContentSection id="overview-heading" title="Overview">
        <p>{project.overview}</p>
      </ContentSection>

      <ContentSection id="built-heading" title="What I built">
        <ul className="list-disc space-y-2 pl-5 marker:text-outline">
          {project.built.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </ContentSection>

      {project.outcome && (
        <ContentSection id="outcome-heading" title="Outcome">
          <p>{project.outcome}</p>
        </ContentSection>
      )}

      <nav aria-label="Next project" className="border-b border-divider">
        <Link href={`/projects/${nextProject.slug}`} className="group flex min-h-16 items-center justify-between gap-4 rounded-sm py-8">
          <span className="text-label-md text-on-surface-muted">Next project</span>
          <span className="flex items-center gap-4 text-headline-sm text-on-surface underline-offset-4 group-hover:underline">
            {nextProject.title}
            <ArrowRight
              aria-hidden="true"
              className="size-5 transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
            />
          </span>
        </Link>
      </nav>
    </main>
  );
}
