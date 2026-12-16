import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BentoCard } from "@/components/custom/BentoCard";
import { ProjectCover } from "@/components/custom/ProjectCover";
import { TechTagList } from "@/components/custom/TechTag";
import { formatCredit, formatProjectType, type Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
  /** Match the page outline: h3 under a home section heading, h2 directly under a page h1. */
  headingAs?: "h2" | "h3";
}

/**
 * DESIGN.md ProjectCard: a 16:9 cover from real screens, type and year, title, credit, summary,
 * technologies and one project link. The link covers the whole card, which has no other controls;
 * hovering it steps the card one tonal level (neutral L1 → L2) and lifts it 2px. No shadow.
 */
export function ProjectCard({ project, headingAs: Heading = "h3" }: ProjectCardProps) {
  const titleId = `${project.slug}-title`;

  return (
    <BentoCard
      as="article"
      aria-labelledby={titleId}
      className="group/card relative flex h-full flex-col transition-[background-color,translate] duration-normal ease-standard has-[a:hover]:bg-surface-neutral-2 motion-safe:has-[a:hover]:-translate-y-0.5"
    >
      <ProjectCover
        format={project.format}
        screens={project.screens}
        className="transition-colors duration-normal ease-standard group-has-[a:hover]/card:bg-surface-neutral-3"
      />

      <p className="mt-6 text-label-sm text-on-surface-muted">
        {formatProjectType(project)} · {project.year}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <Heading id={titleId} className="text-headline-sm">
          {project.title}
        </Heading>
        <p className="text-label-md text-on-surface-muted">{formatCredit(project)}</p>
      </div>
      <p className="mt-4 max-w-reading text-body-md">{project.summary}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 lg:mt-auto lg:pt-6">
        <TechTagList technologies={project.technologies} label={`${project.title} technologies`} />
        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex min-h-control items-center gap-2 rounded-sm text-label-lg text-link underline-offset-4 after:absolute after:inset-0 after:rounded-lg hover:underline"
        >
          View project
          <span className="sr-only">: {project.title}</span>
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </BentoCard>
  );
}
