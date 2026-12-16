import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageSection } from "@/components/custom/PageSection";
import { ProjectCard } from "@/components/custom/ProjectCard";
import { catalogLink } from "@/data/navigation";
import { featuredSlugs, formatProjectType, getProject, projects, type Project } from "@/data/projects";

const featuredProjects = featuredSlugs
  .map((slug) => getProject(slug))
  .filter((project): project is Project => project !== undefined);
const moreProjects = projects.filter(({ slug }) => !(featuredSlugs as readonly string[]).includes(slug));

export function SelectedWork() {
  return (
    <PageSection id="work" title="Selected work">
      {/* One card per row: the screen galleries need the full content width. */}
      <ul className="flex flex-col gap-grid">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      {moreProjects.length > 0 && (
        <div className="mt-16">
          <h3 className="text-headline-sm">More projects</h3>
          <ul className="mt-6 border-t border-divider">
            {moreProjects.map((project) => (
              <li key={project.slug} className="border-b border-divider">
                <Link
                  href={`/projects/${project.slug}`}
                  className="group flex min-h-16 items-center justify-between gap-4 rounded-sm py-4"
                >
                  <span className="text-label-lg text-on-surface underline-offset-4 group-hover:underline">
                    {project.title}
                  </span>
                  <span className="flex shrink-0 items-center gap-4 text-label-md text-on-surface-muted">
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
        </div>
      )}

      <Link
        href={catalogLink.href}
        className="group mt-8 inline-flex min-h-control items-center gap-2 rounded-sm text-label-lg text-link underline-offset-4 hover:underline"
      >
        Browse all projects
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
        />
      </Link>
    </PageSection>
  );
}
