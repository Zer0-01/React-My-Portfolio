import type { Metadata } from "next";
import Link from "next/link";

import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { catalogLink } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page not found",
};

/** DESIGN.md custom 404: clear heading, short explanation, and ways back. */
export default function NotFound() {
  return (
    <main id="main-content" className="page-container pt-section pb-section">
      <div className="max-w-reading">
        <p className="font-mono text-technical text-on-surface-muted">
          404
          <span aria-hidden="true" className="ml-1 inline-block h-1 w-3 bg-action-accent" />
        </p>
        <h1 className="mt-4 text-headline-display">Page not found</h1>
        <p className="mt-6 text-body-lg text-on-surface-muted">
          This page doesn&apos;t exist or has moved. Head back to the home page, or browse all projects.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <PortfolioButton asChild variant="primary">
            <Link href="/">Go to home page</Link>
          </PortfolioButton>
          <PortfolioButton asChild variant="outline">
            <Link href={catalogLink.href}>Browse projects</Link>
          </PortfolioButton>
        </div>
      </div>
    </main>
  );
}
