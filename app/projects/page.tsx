import type { Metadata } from "next";
import Link from "next/link";

import { FilterChip } from "@/components/custom/FilterChip";
import { PageIntro } from "@/components/custom/PageIntro";
import { PageTransition } from "@/components/custom/PageTransition";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { ProjectCard } from "@/components/custom/ProjectCard";
import { projects, type Project } from "@/data/projects";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Projects",
  description:
    "Every project by Anas Zulkifli: Flutter mobile apps and Next.js web apps, with real screens, roles and the technologies used.",
  path: "/projects",
});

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
    <PageTransition>
      <main id="main-content" className="page-container pb-section">
        <PageIntro title="Projects" lead="All my mobile and web projects. Filter by type, or open one for the details." />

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
          <div className="flex flex-wrap items-center gap-2">
            <p role="status" className="text-body-sm text-muted-foreground">
              Showing {shown.length} of {projects.length} projects
            </p>
            {selected !== "all" && (
              <PortfolioButton asChild variant="ghost">
                <Link href="/projects" scroll={false}>
                  Clear filters
                </Link>
              </PortfolioButton>
            )}
          </div>
        </div>

        {shown.length === 0 && <p className="mt-8 text-body-lg">No projects match these filters.</p>}

        <ul className="mt-8 grid gap-grid md:grid-cols-2 xl:grid-cols-3">
          {shown.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} headingAs="h2" />
            </li>
          ))}
        </ul>
      </main>
    </PageTransition>
  );
}
