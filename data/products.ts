export interface Product {
  name: string;
  /** One line: what it is and who it is for. */
  summary: string;
  /** What the product covers today. */
  areas: string[];
  technologies: string[];
  /** Shown as written, e.g. "In active development". */
  status: string;
  /** A month as "YYYY-MM". */
  since: string;
  href: string;
}

/** The owner's own products. Client and employer work belongs in projects.ts. */
export const products: Product[] = [
  {
    name: "HSEntra",
    summary: "An HSE management web app for individual HSE users.",
    areas: ["Incidents", "Findings", "Training", "PPE", "Scheduled waste", "Expenses"],
    technologies: ["Next.js", "NestJS", "Docker"],
    status: "In active development",
    since: "2026-10",
    href: "https://app.hsentra.keyplee.com",
  },
];
