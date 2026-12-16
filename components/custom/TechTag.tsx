import { TechLogo } from "@/components/custom/TechLogo";
import { cn } from "@/lib/utils";

interface TechTagProps {
  children: string;
  /** Show the technology's official logo before its name, when one exists. */
  withLogo?: boolean;
  className?: string;
}

/** DESIGN.md technical tag: compact mono label on neutral L2, 4px corners, optional logo. Not interactive. */
export function TechTag({ children, withLogo = false, className }: TechTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-xs bg-surface-neutral-2 px-2 py-1 font-mono text-technical text-on-surface",
        className,
      )}
    >
      {withLogo && <TechLogo technology={children} />}
      {children}
    </span>
  );
}

interface TechTagListProps {
  technologies: string[];
  /** Accessible name for the list, e.g. "LQ Studio technologies". */
  label: string;
  withLogos?: boolean;
  className?: string;
}

/** A wrapping list of TechTags. */
export function TechTagList({ technologies, label, withLogos = false, className }: TechTagListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((technology) => (
        <li key={technology}>
          <TechTag withLogo={withLogos}>{technology}</TechTag>
        </li>
      ))}
    </ul>
  );
}
