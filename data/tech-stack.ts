export interface TechStackGroup {
  title: string;
  technologies: string[];
}

/** Grouped by domain, from work shown in the CV and projects. */
export const techStack: TechStackGroup[] = [
  { title: "Mobile", technologies: ["Flutter", "Dart", "Bloc", "Kotlin", "Jetpack Compose", "Swift"] },
  { title: "Web", technologies: ["TypeScript", "Next.js", "React", "Nuxt", "Vue", "Tailwind CSS", "shadcn/ui"] },
  { title: "Backend & data", technologies: ["NestJS", "Go", "Prisma", "PostgreSQL", "Firebase"] },
  { title: "DevOps & release", technologies: ["Docker", "GitHub Actions", "Fastlane", "Git", "GitHub", "Netlify"] },
  { title: "AI tools", technologies: ["Claude", "Codex"] },
];
