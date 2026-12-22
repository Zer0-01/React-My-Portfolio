import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight } from "lucide-react";

import { JsonLd } from "@/components/custom/JsonLd";
import { ExternalLink } from "@/components/custom/ExternalLink";
import { PageTransition, SharedCover } from "@/components/custom/PageTransition";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ProjectCover } from "@/components/custom/ProjectCover";
import { ScreenGallery } from "@/components/custom/ScreenGallery";
import { TechTagList } from "@/components/custom/TechTag";
import { formatProjectType, getNextProject, getProject, projects, type ProjectLinks } from "@/data/projects";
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

function Fact({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-b py-4">
      <dt className="text-body-sm text-muted-foreground">{label}</dt>
      <dd className="mt-1 text-label-lg">{children}</dd>
    </div>
  );
}

function ContentSection({ id, title, children }: { id: string; title: string; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="text-headline-md">
        {title}
      </h2>
      <div className="mt-4 text-body-lg text-muted-foreground">{children}</div>
    </section>
  );
}

export default async function ProjectDetailPage({ params }: Props) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const hasCover = project.screens.length > 0;
  const nextProject = getNextProject(project.slug);
  const links = (Object.keys(linkLabels) as (keyof ProjectLinks)[])
    .filter((key) => project.links[key])
    .map((key) => ({ label: linkLabels[key], href: project.links[key] as string }));

  return (
    <PageTransition>
      <main id="main-content" className="pb-section">
        <JsonLd data={getProjectStructuredData(project)} />

        <header className="cinematic under-header">
          <div className="page-container grid items-center gap-10 py-12 md:py-16 lg:grid-cols-12 lg:gap-grid lg:py-20">
            <div className={cn("stagger-rise min-w-0", hasCover ? "lg:col-span-5" : "lg:col-span-9")}>
              <p className="font-mono text-mono text-muted-foreground">
                {formatProjectType(project)} · {project.year}
              </p>
              <h1 className="mt-4 text-display-lg">{project.title}</h1>
              <p className="mt-6 max-w-reading text-body-xl text-muted-foreground">{project.summary}</p>
              {links.length > 0 && (
                <div className="mt-8 flex flex-wrap gap-3">
                  {links.map((link, index) => (
                    <PortfolioButton key={link.label} asChild variant={index === 0 ? "accent" : "outline"}>
                      <ExternalLink href={link.href}>
                        {link.label}
                        <ArrowUpRight aria-hidden="true" />
                      </ExternalLink>
                    </PortfolioButton>
                  ))}
                </div>
              )}
            </div>
            {hasCover && (
              <div className="lg:col-span-7">
                <SharedCover slug={project.slug}>
                  <ProjectCover format={project.format} screens={project.screens} tone="cinematic" priority />
                </SharedCover>
              </div>
            )}
          </div>
        </header>

        <div className="page-container">
          <div className="mt-12 grid gap-12 lg:mt-20 lg:grid-cols-12 lg:gap-grid">
            <dl className="border-t lg:col-span-3">
              <Fact label="Role">{project.role}</Fact>
              <Fact label="For">{project.context}</Fact>
              <Fact label="Platform">{project.platform}</Fact>
              <Fact label="Stack">
                <TechTagList technologies={project.technologies} label={`${project.title} technologies`} className="mt-2" />
              </Fact>
            </dl>

            <div className="flex max-w-reading flex-col gap-12 lg:col-span-8 lg:col-start-5">
              <ContentSection id="overview-heading" title="Overview">
                <p>{project.overview}</p>
              </ContentSection>

              <ContentSection id="built-heading" title="What I built">
                <ul className="list-disc space-y-2 pl-5 marker:text-input">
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
            </div>
          </div>

          {(hasCover || project.video) && (
            <section aria-labelledby="screens-heading" data-reveal className="flex flex-col gap-grid pt-section">
              <h2 id="screens-heading" className="text-headline-lg">
                {hasCover ? "Screens" : "Demo video"}
              </h2>
              <ScreenGallery title={project.title} format={project.format} screens={project.screens} />
              {project.video && (
                <video
                  src={project.video}
                  controls
                  preload="metadata"
                  aria-label={`${project.title} demo video`}
                  className="aspect-video w-full rounded-lg bg-muted"
                />
              )}
            </section>
          )}

          <nav aria-label="Next project" className="mt-section border-y">
            <Link href={`/projects/${nextProject.slug}`} className="group flex items-center justify-between gap-4 rounded-sm py-8">
              <span className="text-body-md text-muted-foreground">Next project</span>
              <span className="flex items-center gap-4 font-heading text-headline-md underline-offset-4 group-hover:underline">
                {nextProject.title}
                <ArrowRight
                  aria-hidden="true"
                  className="size-6 shrink-0 transition-[translate] duration-hover ease-expressive motion-safe:group-hover:translate-x-1"
                />
              </span>
            </Link>
          </nav>
        </div>
      </main>
    </PageTransition>
  );
}
