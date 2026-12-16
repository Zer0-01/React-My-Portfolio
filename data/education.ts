export interface EducationEntry {
  institution: string;
  qualification: string;
  /** Years only; months are not shown for education. */
  startYear: number;
  endYear: number;
  /** Optional short facts, shown as written, e.g. "CGPA 3.92/4.00". */
  notes?: string[];
}

/** Most recent first. */
export const education: EducationEntry[] = [
  {
    institution: "Universiti Putra Malaysia (UPM)",
    qualification: "Bachelor of Computer Science (Multimedia) with Honours",
    startYear: 2020,
    endYear: 2024,
    notes: [
      "CGPA 3.92/4.00",
      "Final year project: a parent-teacher communication app in Flutter and Firebase",
    ],
  },
  {
    institution: "Universiti Malaya (UM)",
    qualification: "Foundation in Physical Sciences",
    startYear: 2019,
    endYear: 2020,
    notes: ["CGPA 3.72/4.00"],
  },
];

/** "2020 – 2024", or a single year when start and end match. */
export function formatYears({ startYear, endYear }: Pick<EducationEntry, "startYear" | "endYear">): string {
  return startYear === endYear ? String(endYear) : `${startYear} – ${endYear}`;
}
