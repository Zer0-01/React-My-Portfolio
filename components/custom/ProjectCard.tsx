import { ArrowLink } from "@/components/custom/ArrowLink";
import { BentoCard } from "@/components/custom/BentoCard";
import { SharedCover } from "@/components/custom/PageTransition";
import { ProjectCover } from "@/components/custom/ProjectCover";
import { TechTagList } from "@/components/custom/TechTag";
import { Tilt } from "@/components/custom/Tilt";
import { formatCredit, formatProjectType, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

interface ProjectCardProps {
  project: Project;
  /** Match the page outline: h3 under a section heading, h2 directly under a page h1. */
  headingAs?: "h2" | "h3";
  /**
   * "card": cover above text, for grids. "showcase": a full-width panel with a petrol cover beside
   * the text, for the strongest work.
   */
  layout?: "card" | "showcase";
  /** Showcase only: put the cover on the right on large screens. */
  reversed?: boolean;
}

/**
 * DESIGN.md project card. One link covers the whole card, which has no other controls; on hover the
 * card lifts and its cover tilts slightly.
 */
export function ProjectCard({ project, headingAs: Heading = "h3", layout = "card", reversed = false }: ProjectCardProps) {
  const titleId = `${project.slug}-title`;
  const isShowcase = layout === "showcase";

  return (
    <BentoCard
      as="article"
      aria-labelledby={titleId}
      className={cn(
        "relative flex h-full flex-col gap-6 transition-[box-shadow,translate] duration-hover ease-expressive has-[a:hover]:shadow-lift motion-safe:has-[a:hover]:-translate-y-0.5",
        isShowcase && "rounded-xl lg:grid lg:grid-cols-12 lg:items-center lg:gap-grid",
      )}
    >
      {project.screens.length > 0 && (
        <Tilt className={cn(isShowcase && "lg:col-span-7", isShowcase && reversed && "lg:order-last")}>
          <div data-reveal-image>
            <SharedCover slug={project.slug}>
              <ProjectCover format={project.format} screens={project.screens} tone={isShowcase ? "cinematic" : "muted"} />
            </SharedCover>
          </div>
        </Tilt>
      )}

      <div className={cn("flex flex-1 flex-col items-start", isShowcase && "lg:col-span-5")}>
        <p className="font-mono text-mono text-muted-foreground">
          {formatProjectType(project)} · {project.year}
        </p>
        <Heading id={titleId} className={cn("mt-2", isShowcase ? "text-headline-lg" : "text-headline-sm")}>
          {project.title}
        </Heading>
        <p className="mt-1 text-label-md text-muted-foreground">{formatCredit(project)}</p>
        <p className={cn("mt-4 mb-6 max-w-reading", isShowcase ? "text-body-lg" : "text-body-md")}>{project.summary}</p>

        <TechTagList technologies={project.technologies} label={`${project.title} technologies`} className="mt-auto" />
        <ArrowLink
          href={`/projects/${project.slug}`}
          className={cn("mt-4 after:absolute after:inset-0", isShowcase ? "after:rounded-xl" : "after:rounded-lg")}
        >
          View project
          <span className="sr-only">: {project.title}</span>
        </ArrowLink>
      </div>
    </BentoCard>
  );
}
