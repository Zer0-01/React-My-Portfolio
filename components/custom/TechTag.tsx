import { cn } from "@/lib/utils";

interface TechTagProps {
  children: React.ReactNode;
  className?: string;
}

/** DESIGN.md technical tag: compact mono label on neutral L2, 4px corners. Not interactive. */
export function TechTag({ children, className }: TechTagProps) {
  return (
    <span className={cn("inline-flex rounded-xs bg-surface-neutral-2 px-2 py-1 font-mono text-technical text-on-surface", className)}>
      {children}
    </span>
  );
}

interface TechTagListProps {
  technologies: string[];
  /** Accessible name for the list, e.g. "LQ Studio technologies". */
  label: string;
  className?: string;
}

/** A wrapping list of TechTags. */
export function TechTagList({ technologies, label, className }: TechTagListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((technology) => (
        <li key={technology}>
          <TechTag>{technology}</TechTag>
        </li>
      ))}
    </ul>
  );
}
