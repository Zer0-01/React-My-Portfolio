import { BentoCard } from "@/components/custom/BentoCard";
import { PageSection } from "@/components/custom/PageSection";
import { principles } from "@/data/about";

/** DESIGN.md engineering principles: a concise grid of flat cards, each backed by a real example. */
export function EngineeringPrinciples() {
  return (
    <PageSection id="principles" title="Engineering principles">
      <ol className="grid gap-grid md:grid-cols-2">
        {principles.map((principle, index) => (
          <BentoCard as="li" key={principle.title} className="flex flex-col">
            <p aria-hidden="true" className="font-mono text-technical text-on-surface-muted">
              {String(index + 1).padStart(2, "0")}
            </p>
            <h3 className="mt-4 text-headline-sm">{principle.title}</h3>
            <p className="mt-2 text-body-md">{principle.statement}</p>
            <p className="mt-6 border-t border-border-neutral-1 pt-4 text-body-sm text-on-surface-muted">
              <span className="text-label-md text-on-surface">In practice: </span>
              {principle.example}
            </p>
          </BentoCard>
        ))}
      </ol>
    </PageSection>
  );
}
