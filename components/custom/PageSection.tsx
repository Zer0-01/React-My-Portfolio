import { cn } from "@/lib/utils";

interface PageSectionProps {
  /** Anchor id; the heading gets `${id}-heading`. */
  id: string;
  title: string;
  /** Optional link or control beside the heading. */
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}

/** A page section: section interval, headline and content, revealed once on scroll. */
export function PageSection({ id, title, action, children, className }: PageSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} data-reveal className={cn("w-full pt-section", className)}>
      <div className="flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <h2 id={headingId} className="text-headline-xl">
          {title}
        </h2>
        {action}
      </div>
      <div className="mt-8 lg:mt-12">{children}</div>
    </section>
  );
}
