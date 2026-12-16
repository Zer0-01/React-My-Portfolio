"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { CursorMark } from "@/components/custom/CursorMark";
import { cn } from "@/lib/utils";

function getProjectSlug(pathname: string): string | null {
  const [, section, slug] = pathname.split("/");
  return section === "projects" && slug ? slug : null;
}

const linkClass =
  "flex min-h-control items-center rounded-sm underline-offset-4 hover:underline focus-visible:outline-inverse-on-surface";

/** Logo, name and project breadcrumb, on the inverse petrol navigation pill. */
export function BrandMark() {
  const projectSlug = getProjectSlug(usePathname());

  return (
    <div className="flex min-w-0 items-center gap-2 font-mono text-technical">
      <Link href="/" className={cn("group shrink-0 gap-2 text-inverse-on-surface", linkClass)}>
        <CursorMark />
        <span className={cn(projectSlug && "sr-only sm:not-sr-only")}>Anas Zulkifli</span>
      </Link>

      {projectSlug && (
        <nav aria-label="Breadcrumb" className="min-w-0">
          <ol className="flex min-w-0 items-center gap-2 text-inverse-muted">
            <li className="flex shrink-0 items-center gap-2">
              <span aria-hidden="true">/</span>
              <Link href="/#projects" className={cn("hover:text-inverse-on-surface", linkClass)}>
                work
              </Link>
            </li>
            <li className="flex min-w-0 items-center gap-2">
              <span aria-hidden="true">/</span>
              <span aria-current="page" className="truncate text-inverse-on-surface">
                {projectSlug}
              </span>
            </li>
          </ol>
        </nav>
      )}
    </div>
  );
}
