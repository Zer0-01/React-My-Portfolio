import { cn } from "@/lib/utils";

/** Concentric line art from the hero's geometry, for cinematic panels. Decorative; the caller positions it. */
export function OrbitArt({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 400 400"
      aria-hidden="true"
      focusable="false"
      fill="none"
      className={cn("pointer-events-none absolute -z-10 stroke-border", className)}
    >
      <circle cx="200" cy="200" r="199" />
      <circle cx="200" cy="200" r="140" />
      <circle cx="200" cy="200" r="80" />
      <path d="M1 200A199 199 0 0 1 200 1" className="stroke-accent" strokeWidth="2" />
    </svg>
  );
}
