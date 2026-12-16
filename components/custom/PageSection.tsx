import { cn } from "@/lib/utils";

interface PageSectionProps {
  /** Anchor id; the heading gets `${id}-heading`. */
  id: string;
  title: string;
  children: React.ReactNode;
  className?: string;
}

/** A home page section: anchor offset below the floating nav, section gap and a large heading. */
export function PageSection({ id, title, children, className }: PageSectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} data-reveal className={cn("w-full scroll-mt-28 pt-section", className)}>
      <h2 id={headingId} className="text-headline-lg">
        {title}
      </h2>
      <div className="mt-8 lg:mt-12">{children}</div>
    </section>
  );
}
