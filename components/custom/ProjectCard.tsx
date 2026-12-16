import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BentoCard } from "@/components/custom/BentoCard";
import { ScreenGallery } from "@/components/custom/ScreenGallery";
import { TechTagList } from "@/components/custom/TechTag";
import { formatCredit, formatProjectType, type Project } from "@/data/projects";

interface ProjectCardProps {
  project: Project;
}

/**
 * DESIGN.md ProjectCard: real screens, type and year, title, credit, summary, technologies and one
 * explicit project link. The card itself is not a link, so the gallery controls stay usable.
 */
export function ProjectCard({ project }: ProjectCardProps) {
  const titleId = `${project.slug}-title`;

  return (
    <BentoCard as="article" aria-labelledby={titleId}>
      <ScreenGallery title={project.title} format={project.format} screens={project.screens} />

      <p className="mt-6 text-label-sm text-on-surface-muted lg:mt-8">
        {formatProjectType(project)} · {project.year}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <h3 id={titleId} className="text-headline-md">
          {project.title}
        </h3>
        <p className="text-label-md text-on-surface-muted">{formatCredit(project)}</p>
      </div>
      <p className="mt-4 max-w-reading text-body-lg">{project.summary}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <TechTagList technologies={project.technologies} label={`${project.title} technologies`} />
        <Link
          href={`/projects/${project.slug}`}
          className="group inline-flex min-h-control items-center gap-2 rounded-sm text-label-lg text-link underline-offset-4 hover:underline"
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
