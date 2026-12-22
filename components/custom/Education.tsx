import { PageSection } from "@/components/custom/PageSection";
import { education, formatYears } from "@/data/education";

/** DESIGN.md EducationList: institution, qualification and dates in a restrained list. */
export function Education() {
  return (
    <PageSection id="education" title="Education">
      <ol className="border-t">
        {education.map((entry) => (
          <li
            key={`${entry.institution}-${entry.qualification}`}
            className="grid gap-2 border-b py-10 md:grid-cols-12 md:gap-grid lg:py-12"
          >
            <span className="font-mono text-mono text-muted-foreground md:col-span-3 md:pt-1.5">{formatYears(entry)}</span>

            <div className="min-w-0 md:col-span-9">
              <h3 className="text-headline-sm">{entry.institution}</h3>
              <p className="mt-2 text-label-lg">{entry.qualification}</p>
              {entry.notes && entry.notes.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-body-md text-muted-foreground">
                  {entry.notes.map((note) => (
                    <li key={note}>{note}</li>
                  ))}
                </ul>
              )}
            </div>
          </li>
        ))}
      </ol>
    </PageSection>
  );
}
