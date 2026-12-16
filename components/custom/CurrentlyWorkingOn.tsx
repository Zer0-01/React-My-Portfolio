import Link from "next/link";
import { ArrowRight } from "lucide-react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { PageSection } from "@/components/custom/PageSection";
import { currentWork } from "@/data/about";
import { formatPeriod } from "@/data/experience";

const linkClass =
  "group mt-4 inline-flex min-h-control items-center gap-2 rounded-sm text-label-lg text-link underline-offset-4 hover:underline";

/** DESIGN.md currently working on: what, in which context and since when, in the Experience rhythm. */
export function CurrentlyWorkingOn() {
  return (
    <PageSection id="now" title="Currently working on">
      <ul className="border-t border-divider">
        {currentWork.map((item) => {
          const isExternal = item.link?.href.startsWith("http");
          return (
            <li key={item.title} className="grid gap-2 border-b border-divider py-8 md:grid-cols-12 md:gap-grid">
              <p className="text-label-md text-on-surface-muted md:col-span-3 md:pt-1">
                {item.context} · {formatPeriod({ start: item.since, end: null })}
              </p>
              <div className="min-w-0 md:col-span-9">
                <h3 className="text-title-lg">{item.title}</h3>
                <p className="mt-2 max-w-reading text-body-md">{item.description}</p>
                {item.link &&
                  (isExternal ? (
                    <ExternalLink href={item.link.href} className={linkClass}>
                      {item.link.label}
                      <ArrowRight aria-hidden="true" className="size-4" />
                    </ExternalLink>
                  ) : (
                    <Link href={item.link.href} className={linkClass}>
                      {item.link.label}
                      <span className="sr-only">: {item.title}</span>
                      <ArrowRight
                        aria-hidden="true"
                        className="size-4 transition-transform duration-fast ease-standard group-hover:translate-x-0.5"
                      />
                    </Link>
                  ))}
              </div>
            </li>
          );
        })}
      </ul>
    </PageSection>
  );
}
