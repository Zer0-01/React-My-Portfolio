import type { ComponentProps, ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { cn } from "@/lib/utils";

interface ArrowLinkProps extends Omit<ComponentProps<typeof Link>, "href"> {
  href: string;
  children: ReactNode;
}

/** A standalone text link with an arrow. Links to other sites open in a new tab and say so. */
export function ArrowLink({ href, children, className, ...props }: ArrowLinkProps) {
  const linkClass = cn(
    "group/arrow inline-flex min-h-control items-center gap-2 rounded-xs text-label-lg text-link underline decoration-1 underline-offset-4 hover:decoration-2",
    className,
  );
  const content = (
    <>
      {children}
      <ArrowRight
        aria-hidden="true"
        className="size-4 shrink-0 transition-[translate] duration-hover ease-expressive motion-safe:group-hover/arrow:translate-x-1"
      />
    </>
  );

  return href.startsWith("http") ? (
    <ExternalLink href={href} className={linkClass}>
      {content}
    </ExternalLink>
  ) : (
    <Link href={href} className={linkClass} {...props}>
      {content}
    </Link>
  );
}
