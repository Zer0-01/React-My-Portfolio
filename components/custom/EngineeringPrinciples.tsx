import { BentoCard } from "@/components/custom/BentoCard";
import { PageSection } from "@/components/custom/PageSection";
import { principles } from "@/data/about";

/** DESIGN.md engineering principles: a concise grid of flat cards, each backed by a real example. */
export function EngineeringPrinciples() {
  return (
    <PageSection id="principles" title="Engineering principles">
      <ul data-reveal-stagger className="grid gap-grid md:grid-cols-2">
        {principles.map((principle) => (
          <BentoCard as="li" key={principle.title} className="flex flex-col">
            <h3 className="text-headline-sm">{principle.title}</h3>
            <p className="mt-2 mb-6 text-body-md">{principle.statement}</p>
            <p className="mt-auto border-t pt-4 text-body-sm text-muted-foreground">
              <span className="text-label-md text-card-foreground">In practice: </span>
              {principle.example}
            </p>
          </BentoCard>
        ))}
      </ul>
    </PageSection>
  );
}
