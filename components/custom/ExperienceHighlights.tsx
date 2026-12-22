import { ArrowLink } from "@/components/custom/ArrowLink";
import { PageSection } from "@/components/custom/PageSection";
import { experience, formatPeriod } from "@/data/experience";

/** Home page summary: company, latest role and dates. The full timeline is on /experience. */
export function ExperienceHighlights() {
  return (
    <PageSection id="experience" title="Experience" action={<ArrowLink href="/experience">Full experience</ArrowLink>}>
      <ol data-reveal-stagger className="border-t">
        {experience.map((entry) => (
          <li key={entry.company} className="grid gap-1 border-b py-6 md:grid-cols-12 md:items-baseline md:gap-grid">
            <h3 className="text-headline-md md:col-span-4">{entry.company}</h3>
            <p className="text-body-lg md:col-span-5">{entry.roles[0].title}</p>
            <p className="font-mono text-mono text-muted-foreground md:col-span-3 md:text-right">{formatPeriod(entry.period)}</p>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
