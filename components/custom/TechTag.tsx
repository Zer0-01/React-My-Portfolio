import { TechLogo } from "@/components/custom/TechLogo";
import { cn } from "@/lib/utils";

interface TechTagProps {
  children: string;
  /** Show the technology's official logo before its name, when one exists. */
  withLogo?: boolean;
  /** `lg` is the technology stack chip: larger logo and label on the page background. */
  size?: "sm" | "lg";
  className?: string;
}

/** DESIGN.md technical tag: compact mono label on a muted fill, 4px corners, optional logo. Not interactive. */
export function TechTag({ children, withLogo = false, size = "sm", className }: TechTagProps) {
  return (
    <span
      className={cn(
        "inline-flex items-center text-foreground",
        size === "lg"
          ? "gap-2.5 rounded-md bg-background px-3 py-2.5 text-label-md"
          : "gap-1.5 rounded-xs bg-muted px-2 py-1 font-mono text-mono",
        className,
      )}
    >
      {withLogo && <TechLogo technology={children} className={size === "lg" ? "size-5 text-primary" : undefined} />}
      {children}
    </span>
  );
}

interface TechTagListProps {
  technologies: string[];
  /** Accessible name for the list, e.g. "LQ Studio technologies". */
  label: string;
  withLogos?: boolean;
  size?: TechTagProps["size"];
  className?: string;
}

/** A wrapping list of TechTags. */
export function TechTagList({ technologies, label, withLogos = false, size, className }: TechTagListProps) {
  return (
    <ul aria-label={label} className={cn("flex flex-wrap gap-2", className)}>
      {technologies.map((technology) => (
        <li key={technology}>
          <TechTag withLogo={withLogos} size={size}>{technology}</TechTag>
        </li>
      ))}
    </ul>
  );
}
