import { PageSection } from "@/components/custom/PageSection";
import { TechTagList } from "@/components/custom/TechTag";
import { techStack } from "@/data/tech-stack";

export function TechStack() {
  return (
    <PageSection id="tech-stack" title="Tech stack">
      <ul className="border-t border-divider">
        {techStack.map((group) => (
          <li key={group.title} className="grid gap-4 border-b border-divider py-8 md:grid-cols-12 md:items-center md:gap-grid">
            <h3 className="text-title-lg md:col-span-3">{group.title}</h3>
            <TechTagList technologies={group.technologies} label={`${group.title} technologies`} className="md:col-span-9" />
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
