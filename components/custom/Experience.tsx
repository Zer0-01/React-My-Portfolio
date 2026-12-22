import { PageSection } from "@/components/custom/PageSection";
import { StatusBadge } from "@/components/custom/StatusBadge";
import { Surface } from "@/components/custom/Surface";
import { experience, formatPeriod } from "@/data/experience";

/** DESIGN.md ExperienceTimeline: one panel per employer, newest first, with every role and its dates.
    The current employer takes the petrol tint. */
export function Experience() {
  return (
    <PageSection id="experience" title="Work history">
      <ol data-reveal-stagger className="grid gap-grid">
        {experience.map((entry) => {
          const isCurrent = entry.period.end === null;
          return (
            <Surface
              as="li"
              key={entry.company}
              tone={isCurrent ? "secondary" : "muted"}
              className="grid gap-x-grid gap-y-8 rounded-xl p-6 md:grid-cols-12 md:p-10 lg:p-12"
            >
              <div className="flex flex-col items-start md:col-span-4">
                <h3 className="text-headline-xl">{entry.company}</h3>
                <p className="mt-2 font-mono text-mono">{formatPeriod(entry.period)}</p>
                {isCurrent && (
                  <StatusBadge status="success" className="mt-4">
                    Current role
                  </StatusBadge>
                )}
              </div>

              <div className="min-w-0 md:col-span-8">
                <ol aria-label="Roles, most recent first" className="space-y-4">
                  {entry.roles.map((role, index) => (
                    <li key={role.title} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                      <span className={index === 0 ? "text-headline-sm" : "text-label-lg"}>{role.title}</span>
                      {entry.roles.length > 1 && <span className="font-mono text-mono">{formatPeriod(role.period)}</span>}
                    </li>
                  ))}
                </ol>
                <ul className="mt-8 max-w-reading list-disc space-y-3 pl-5 text-body-lg marker:text-primary">
                  {entry.contributions.map((contribution) => (
                    <li key={contribution}>{contribution}</li>
                  ))}
                </ul>
              </div>
            </Surface>
          );
        })}
      </ol>
    </PageSection>
  );
}
