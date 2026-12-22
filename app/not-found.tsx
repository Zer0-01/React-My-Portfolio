import type { Metadata } from "next";
import Link from "next/link";

import { PageTransition } from "@/components/custom/PageTransition";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { catalogLink } from "@/data/navigation";

export const metadata: Metadata = {
  title: "Page not found",
};

/** DESIGN.md custom 404: clear heading, short explanation, and ways back. */
export default function NotFound() {
  return (
    <PageTransition>
      <main id="main-content" className="page-container pt-section pb-section">
        <div className="max-w-reading">
          <p className="font-mono text-mono text-muted-foreground">404</p>
          <h1 className="mt-4 text-display-lg">Page not found</h1>
          <p className="mt-6 text-body-lg text-muted-foreground">
            This page doesn&apos;t exist or has moved. Head back to the home page, or browse all projects.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <PortfolioButton asChild variant="primary">
              <Link href="/">Back to home</Link>
            </PortfolioButton>
            <PortfolioButton asChild variant="outline">
              <Link href={catalogLink.href}>Browse projects</Link>
            </PortfolioButton>
          </div>
        </div>
      </main>
    </PageTransition>
  );
}
