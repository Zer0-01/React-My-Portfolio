import { BentoCard } from "@/components/custom/BentoCard";
import { PageSection } from "@/components/custom/PageSection";
import { education, formatYears } from "@/data/education";
import { cn } from "@/lib/utils";

/** DESIGN.md EducationList: one card per credential, the most recent one wider, with the grade set large. */
export function Education() {
  return (
    <PageSection id="education" title="Education">
      <ol data-reveal-stagger className="grid gap-grid lg:grid-cols-12">
        {education.map((entry, index) => (
          <BentoCard
            as="li"
            key={`${entry.institution}-${entry.qualification}`}
            className={cn("flex flex-col items-start md:p-10", index === 0 ? "lg:col-span-7" : "lg:col-span-5")}
          >
            <p className="font-mono text-mono text-muted-foreground">{formatYears(entry)}</p>
            <h3 className="mt-4 text-headline-sm">{entry.institution}</h3>
            <p className="mt-2 text-body-lg">{entry.qualification}</p>
            <div className="mt-auto pt-10">
              {entry.grade && <p className="font-heading text-headline-lg text-primary">{entry.grade}</p>}
              {entry.note && <p className="mt-3 max-w-md text-body-md text-muted-foreground">{entry.note}</p>}
            </div>
          </BentoCard>
        ))}
      </ol>
    </PageSection>
  );
}
