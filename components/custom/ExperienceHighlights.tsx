import { ArrowLink } from "@/components/custom/ArrowLink";
import { PageSection } from "@/components/custom/PageSection";
import { StatusBadge } from "@/components/custom/StatusBadge";
import { Surface } from "@/components/custom/Surface";
import { experience, formatPeriod } from "@/data/experience";
import { cn } from "@/lib/utils";

/** Home page summary on one panel: company, latest role, dates and main work. The full timeline is on /experience. */
export function ExperienceHighlights() {
  return (
    <PageSection id="experience" title="Experience" action={<ArrowLink href="/experience">Full experience</ArrowLink>}>
      <Surface tone="muted" className="rounded-xl p-6 md:p-10 lg:p-12">
        <ol data-reveal-stagger className="grid gap-x-grid gap-y-12 md:grid-cols-12">
          {experience.map((entry, index) => (
            <li
              key={entry.company}
              className={cn("flex flex-col items-start", index === 0 ? "md:col-span-7" : "md:col-span-5")}
            >
              <h3 className="text-headline-xl">{entry.company}</h3>
              <p className="mt-4 text-body-xl">{entry.roles[0].title}</p>
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <p className="font-mono text-mono text-muted-foreground">{formatPeriod(entry.period)}</p>
                {entry.period.end === null && <StatusBadge status="success">Current role</StatusBadge>}
              </div>
              <p className="mt-6 max-w-md text-body-md text-muted-foreground">{entry.contributions[0]}</p>
            </li>
          ))}
        </ol>
      </Surface>
    </PageSection>
  );
}
