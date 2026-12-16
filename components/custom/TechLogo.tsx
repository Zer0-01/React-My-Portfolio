import {
  siClaude,
  siDart,
  siDocker,
  siFastlane,
  siFirebase,
  siFlutter,
  siGit,
  siGithub,
  siGithubactions,
  siGo,
  siJetpackcompose,
  siKotlin,
  siNestjs,
  siNetlify,
  siNextdotjs,
  siNuxt,
  siPostgresql,
  siPrisma,
  siReact,
  siShadcnui,
  siSwift,
  siTailwindcss,
  siTypescript,
  siVuedotjs,
  type SimpleIcon,
} from "simple-icons";

import { cn } from "@/lib/utils";

/**
 * Official marks from Simple Icons, keyed by the names in data/tech-stack.ts. Technologies without
 * an official mark there (Bloc, Codex) have no entry and render as text only.
 */
const logos: Record<string, SimpleIcon> = {
  Claude: siClaude,
  Dart: siDart,
  Docker: siDocker,
  Fastlane: siFastlane,
  Firebase: siFirebase,
  Flutter: siFlutter,
  Git: siGit,
  GitHub: siGithub,
  "GitHub Actions": siGithubactions,
  Go: siGo,
  "Jetpack Compose": siJetpackcompose,
  Kotlin: siKotlin,
  NestJS: siNestjs,
  Netlify: siNetlify,
  "Next.js": siNextdotjs,
  Nuxt: siNuxt,
  PostgreSQL: siPostgresql,
  Prisma: siPrisma,
  React: siReact,
  "shadcn/ui": siShadcnui,
  Swift: siSwift,
  "Tailwind CSS": siTailwindcss,
  TypeScript: siTypescript,
  Vue: siVuedotjs,
};

/**
 * A decorative single-colour logo in the current text colour, so it keeps contrast in both themes.
 * The tag's text names the technology.
 */
export function TechLogo({ technology, className }: { technology: string; className?: string }) {
  const icon = logos[technology];
  if (!icon) return null;

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false" className={cn("size-3.5 shrink-0 fill-current", className)}>
      <path d={icon.path} />
    </svg>
  );
}
