export interface EducationEntry {
  institution: string;
  qualification: string;
  /** Years only; months are not shown for education. */
  startYear: number;
  endYear: number;
  /** Shown as written, e.g. "CGPA 3.92/4.00". */
  grade?: string;
  /** One short fact, e.g. the final year project. */
  note?: string;
}

/** Most recent first. */
export const education: EducationEntry[] = [
  {
    institution: "Universiti Putra Malaysia (UPM)",
    qualification: "Bachelor of Computer Science (Multimedia) with Honours",
    startYear: 2020,
    endYear: 2024,
    grade: "CGPA 3.92/4.00",
    note: "Final year project: a parent-teacher communication app in Flutter and Firebase",
  },
  {
    institution: "Universiti Malaya (UM)",
    qualification: "Foundation in Physical Sciences",
    startYear: 2019,
    endYear: 2020,
    grade: "CGPA 3.72/4.00",
  },
];

/** "2020 – 2024", or a single year when start and end match. */
export function formatYears({ startYear, endYear }: Pick<EducationEntry, "startYear" | "endYear">): string {
  return startYear === endYear ? String(endYear) : `${startYear} – ${endYear}`;
}
