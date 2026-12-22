import { BentoCard } from "@/components/custom/BentoCard";
import { PageSection } from "@/components/custom/PageSection";
import type { SurfaceTone } from "@/components/custom/Surface";
import { TechTagList } from "@/components/custom/TechTag";
import { techStack } from "@/data/tech-stack";
import { cn } from "@/lib/utils";

/** Tile size and fill by position. The first group is the widest because it is the main discipline. */
const tiles: { span: string; tone: SurfaceTone }[] = [
  { span: "md:col-span-2 lg:col-span-7", tone: "secondary" },
  { span: "lg:col-span-5", tone: "card" },
  { span: "lg:col-span-4", tone: "card" },
  { span: "lg:col-span-5", tone: "muted" },
  { span: "lg:col-span-3", tone: "card" },
];

/** DESIGN.md technology stack: a bento of domains, each with labelled official logos. */
export function TechStack() {
  return (
    <PageSection id="skills" title="Technology stack">
      <ul data-reveal-stagger className="grid gap-grid md:grid-cols-2 lg:grid-cols-12">
        {techStack.map((group, index) => {
          const { span, tone } = tiles[index % tiles.length];
          return (
            <BentoCard as="li" key={group.title} tone={tone} className={cn("flex flex-col gap-8 lg:gap-12", span)}>
              <h3 className={index === 0 ? "text-headline-lg" : "text-headline-sm"}>{group.title}</h3>
              <TechTagList
                technologies={group.technologies}
                label={`${group.title} technologies`}
                size="lg"
                withLogos
                className="mt-auto"
              />
            </BentoCard>
          );
        })}
      </ul>
    </PageSection>
  );
}
