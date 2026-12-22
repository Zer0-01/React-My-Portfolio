import { ArrowLink } from "@/components/custom/ArrowLink";
import { PageSection } from "@/components/custom/PageSection";
import { ProjectCard } from "@/components/custom/ProjectCard";
import { catalogLink } from "@/data/navigation";
import { featuredSlugs, getProject, projects, type Project } from "@/data/projects";
import { cn } from "@/lib/utils";

const featuredProjects = featuredSlugs
  .map((slug) => getProject(slug))
  .filter((project): project is Project => project !== undefined);

/** The first and last featured projects span the grid; the ones between sit side by side. */
export function SelectedWork() {
  const last = featuredProjects.length - 1;

  return (
    <PageSection
      id="projects"
      title="Selected work"
      action={<ArrowLink href={catalogLink.href}>All {projects.length} projects</ArrowLink>}
    >
      <ul data-reveal-stagger className="grid gap-grid md:grid-cols-2">
        {featuredProjects.map((project, index) => {
          const isShowcase = index === 0 || index === last;
          return (
            <li key={project.slug} className={cn("min-w-0", isShowcase && "md:col-span-2")}>
              <ProjectCard project={project} layout={isShowcase ? "showcase" : "card"} reversed={index === last} />
            </li>
          );
        })}
      </ul>
    </PageSection>
  );
}
