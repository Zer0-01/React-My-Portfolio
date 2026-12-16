import { PageSection } from "@/components/custom/PageSection";
import { experience, formatPeriod, type ExperienceRole } from "@/data/experience";
import { cn } from "@/lib/utils";

function PeriodText({ period, className }: { period: ExperienceRole["period"]; className?: string }) {
  return <span className={cn("text-label-md text-on-surface-muted", className)}>{formatPeriod(period)}</span>;
}

/** Roles at one company joined by a decorative connector; the current role has a filled marker. */
function RoleProgression({ roles }: { roles: ExperienceRole[] }) {
  return (
    <ol aria-label="Roles, most recent first" className="mt-4">
      {roles.map((role, index) => {
        const isCurrent = index === 0;
        const isLast = index === roles.length - 1;
        return (
          <li key={role.title} className="flex gap-4">
            <span aria-hidden="true" className="flex flex-col items-center pt-1.5">
              <span
                className={cn(
                  "size-3 shrink-0 rounded-full border-2",
                  isCurrent ? "border-primary bg-primary" : "border-outline bg-background",
                )}
              />
              {!isLast && <span className="mt-1 w-px flex-1 bg-divider" />}
            </span>
            <div className={cn("flex min-w-0 flex-1 flex-wrap items-baseline justify-between gap-x-6 gap-y-1", !isLast && "pb-6")}>
              <span className="text-label-lg text-on-surface">{role.title}</span>
              <PeriodText period={role.period} />
            </div>
          </li>
        );
      })}
    </ol>
  );
}

/** DESIGN.md ExperienceTimeline: reverse-chronological, dates visible, no nested cards. */
export function Experience() {
  return (
    <PageSection id="experience" title="Experience">
      <ol className="border-t border-divider">
        {experience.map((entry) => (
          <li key={entry.company} className="grid gap-2 border-b border-divider py-10 md:grid-cols-12 md:gap-grid lg:py-12">
            <PeriodText period={entry.period} className="md:col-span-3 md:pt-1.5" />

            <div className="min-w-0 md:col-span-9">
              <h3 className="text-headline-sm">{entry.company}</h3>
              {entry.roles.length > 1 ? (
                <RoleProgression roles={entry.roles} />
              ) : (
                <p className="mt-2 text-label-lg text-on-surface">{entry.roles[0].title}</p>
              )}

              <ul className="mt-6 max-w-reading list-disc space-y-2 pl-5 text-body-md text-on-surface-muted marker:text-outline">
                {entry.contributions.map((contribution) => (
                  <li key={contribution}>{contribution}</li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
