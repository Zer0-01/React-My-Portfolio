import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { BentoCard } from "@/components/custom/BentoCard";
import { ProjectCover } from "@/components/custom/ProjectCover";
import { ScreenGallery } from "@/components/custom/ScreenGallery";
import { TechTagList } from "@/components/custom/TechTag";
import { formatCredit, formatProjectType, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** "featured": full-width with the interactive screen gallery. "compact": catalogue grid cell. */
  variant?: "featured" | "compact";
  /** Match the page outline: h3 under a home section heading, h2 directly under a page h1. */
  headingAs?: "h2" | "h3";
}

/**
 * DESIGN.md ProjectCard: real screens, type and year, title, credit, summary, technologies and one
 * explicit project link. The card itself is not a link, so the gallery controls stay usable.
 */
export function ProjectCard({ project, variant = "featured", headingAs: Heading = "h3" }: ProjectCardProps) {
  const titleId = `${project.slug}-title`;
  const isFeatured = variant === "featured";

  return (
    <BentoCard as="article" aria-labelledby={titleId} className="flex h-full flex-col">
      {isFeatured ? (
        <ScreenGallery title={project.title} format={project.format} screens={project.screens} />
      ) : (
        <ProjectCover format={project.format} screens={project.screens} />
      )}

      <p className={cn("text-label-sm text-on-surface-muted", isFeatured ? "mt-6 lg:mt-8" : "mt-6")}>
        {formatProjectType(project)} · {project.year}
      </p>
      <div className="mt-2 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-1">
        <Heading id={titleId} className={isFeatured ? "text-headline-md" : "text-headline-sm"}>
          {project.title}
        </Heading>
        <p className="text-label-md text-on-surface-muted">{formatCredit(project)}</p>
      </div>
      <p className={cn("mt-4 max-w-reading", isFeatured ? "text-body-lg" : "text-body-md")}>{project.summary}</p>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 pt-0 lg:mt-auto lg:pt-6">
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
