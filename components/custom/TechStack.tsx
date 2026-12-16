import { PageSection } from "@/components/custom/PageSection";
import { TechTagList } from "@/components/custom/TechTag";
import { techStack } from "@/data/tech-stack";

/** DESIGN.md technology stack: grouped by domain, technical tags with official logos. */
export function TechStack() {
  return (
    <PageSection id="skills" title="Technology stack">
      <ul className="border-t border-divider">
        {techStack.map((group) => (
          <li key={group.title} className="grid gap-4 border-b border-divider py-8 md:grid-cols-12 md:items-center md:gap-grid">
            <h3 className="text-title-lg md:col-span-3">{group.title}</h3>
            <TechTagList
              technologies={group.technologies}
              label={`${group.title} technologies`}
              withLogos
              className="md:col-span-9"
            />
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
