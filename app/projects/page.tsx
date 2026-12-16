import type { Metadata } from "next";

import { FilterChip } from "@/components/custom/FilterChip";
import { ProjectCard } from "@/components/custom/ProjectCard";
import { projects, type Project } from "@/data/projects";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "Every project by Anas Zulkifli: Flutter mobile apps and Next.js web apps, with real screens, roles and the technologies used.",
  alternates: { canonical: "/projects" },
};

type TypeFilter = Project["projectType"] | "all";

const filters: { value: TypeFilter; label: string }[] = [
  { value: "all", label: "All" },
  { value: "mobile", label: "Mobile" },
  { value: "web", label: "Web" },
];

/** Unknown or missing values show every project rather than an empty page. */
function parseTypeFilter(value: string | string[] | undefined): TypeFilter {
  return filters.some((filter) => filter.value === value) ? (value as TypeFilter) : "all";
}

interface Props {
  searchParams: Promise<{ type?: string | string[] }>;
}

/** DESIGN.md project catalogue: type filter kept in the URL, result count, grid of project cards. */
export default async function ProjectsPage({ searchParams }: Props) {
  const selected = parseTypeFilter((await searchParams).type);
  const shown = selected === "all" ? projects : projects.filter((project) => project.projectType === selected);

  return (
    <main className="page-container pt-10 pb-section lg:pt-16">
      <header className="max-w-reading">
        <h1 className="text-headline-display">Projects</h1>
        <p className="mt-6 text-body-lg text-on-surface-muted">
          All my mobile and web projects. Filter by type, or open one for the details.
        </p>
      </header>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 lg:mt-12">
        <nav aria-label="Filter projects by type">
          <ul className="flex flex-wrap gap-2">
            {filters.map((filter) => (
              <li key={filter.value}>
                <FilterChip
                  href={filter.value === "all" ? "/projects" : `/projects?type=${filter.value}`}
                  selected={filter.value === selected}
                >
                  {filter.label}
                </FilterChip>
              </li>
            ))}
          </ul>
        </nav>
        <p role="status" className="text-label-md text-on-surface-muted">
          Showing {shown.length} of {projects.length} projects
        </p>
      </div>

      <ul className="mt-8 grid gap-grid md:grid-cols-2">
        {shown.map((project) => (
          <li key={project.slug}>
            <ProjectCard project={project} variant="compact" headingAs="h2" />
          </li>
        ))}
      </ul>
    </main>
  );
}
