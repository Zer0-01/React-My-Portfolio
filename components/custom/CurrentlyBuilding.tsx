import { ArrowLink } from "@/components/custom/ArrowLink";
import { PageSection } from "@/components/custom/PageSection";
import { currentWork } from "@/data/about";
import { formatPeriod } from "@/data/experience";

/** DESIGN.md currently building: what, in which context and since when. */
export function CurrentlyBuilding() {
  return (
    <PageSection id="now" title="Currently building">
      <ul data-reveal-stagger className="grid gap-x-grid gap-y-12 lg:grid-cols-3">
        {currentWork.map((item) => (
          <li key={item.title} className="flex flex-col items-start border-t pt-6">
            <p className="font-mono text-mono text-muted-foreground">
              {item.context} · {formatPeriod({ start: item.since, end: null })}
            </p>
            <h3 className="mt-4 text-headline-sm">{item.title}</h3>
            <p className="mt-2 max-w-reading text-body-md text-muted-foreground">{item.description}</p>
            {item.link && (
              <ArrowLink href={item.link.href} className="mt-4">
                {item.link.label}
                {item.link.href.startsWith("/") && <span className="sr-only">: {item.title}</span>}
              </ArrowLink>
            )}
          </li>
        ))}
      </ul>
    </PageSection>
  );
}
