import { PageSection } from "@/components/custom/PageSection";
import { education, formatYears } from "@/data/education";

/** DESIGN.md EducationList: institution, qualification and dates in a restrained list. */
export function Education() {
  return (
    <PageSection id="education" title="Education">
      <ol className="border-t border-divider">
        {education.map((entry) => (
          <li
            key={`${entry.institution}-${entry.qualification}`}
            className="grid gap-2 border-b border-divider py-10 md:grid-cols-12 md:gap-grid lg:py-12"
          >
            <span className="text-label-md text-on-surface-muted md:col-span-3 md:pt-1.5">{formatYears(entry)}</span>

            <div className="min-w-0 md:col-span-9">
              <h3 className="text-headline-sm">{entry.institution}</h3>
              <p className="mt-2 text-label-lg text-on-surface">{entry.qualification}</p>
              {entry.notes && entry.notes.length > 0 && (
                <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-1 text-body-md text-on-surface-muted">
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
