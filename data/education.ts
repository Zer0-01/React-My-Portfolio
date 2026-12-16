export interface EducationEntry {
  institution: string;
  qualification: string;
  /** Years only; months are not shown for education. */
  startYear: number;
  endYear: number;
  /** Optional short facts, shown as written, e.g. "CGPA 3.92". */
  notes?: string[];
}

/** Most recent first. */
export const education: EducationEntry[] = [
  {
    institution: "Universiti Putra Malaysia (UPM)",
    qualification: "Bachelor of Computer Science (Multimedia) with Honours",
    startYear: 2020,
    endYear: 2024,
    notes: ["CGPA 3.92"],
  },
];

/** "2020 – 2024", or a single year when start and end match. */
export function formatYears({ startYear, endYear }: Pick<EducationEntry, "startYear" | "endYear">): string {
  return startYear === endYear ? String(endYear) : `${startYear} – ${endYear}`;
}
