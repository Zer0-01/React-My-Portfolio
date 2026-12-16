import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { PageSection } from "@/components/custom/PageSection";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ProjectCard } from "@/components/custom/ProjectCard";
import { catalogLink } from "@/data/navigation";
import { featuredSlugs, getProject, projects, type Project } from "@/data/projects";

const featuredProjects = featuredSlugs
  .map((slug) => getProject(slug))
  .filter((project): project is Project => project !== undefined);

/** DESIGN.md featured projects: a two-column card grid, one column on small screens. */
export function SelectedWork() {
  return (
    <PageSection id="projects" title="Selected work">
      <ul className="grid gap-grid md:grid-cols-2">
        {featuredProjects.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} />
          </li>
        ))}
      </ul>

      <PortfolioButton asChild variant="outline" className="mt-8 lg:mt-12">
        <Link href={catalogLink.href}>
          Explore projects
          <span className="sr-only">: all {projects.length}</span>
          <ArrowRight aria-hidden="true" />
        </Link>
      </PortfolioButton>
    </PageSection>
  );
}
