import { cn } from "@/lib/utils";

type Status = "success" | "warning" | "error" | "info";

const tones: Record<Status, { badge: string; dot: string }> = {
  success: { badge: "bg-success-container text-success", dot: "bg-success" },
  warning: { badge: "bg-warning-container text-warning", dot: "bg-warning" },
  error: { badge: "bg-error-container text-error", dot: "bg-error" },
  info: { badge: "bg-info-container text-info", dot: "bg-info" },
};

interface StatusBadgeProps {
  status: Status;
  /** Always visible: the dot is decorative and never the only cue. */
  children: React.ReactNode;
  className?: string;
}

/** DESIGN.md StatusBadge: short label with a decorative dot on a semantic feedback container. */
export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  return (
    <span
      className={cn("inline-flex items-center gap-2 rounded-full px-3 py-1 text-label-sm", tones[status].badge, className)}
    >
      <span aria-hidden="true" className={cn("size-2 shrink-0 rounded-full", tones[status].dot)} />
      {children}
    </span>
  );
}
