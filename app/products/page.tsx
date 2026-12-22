import type { Metadata } from "next";
import { ArrowUpRight } from "lucide-react";

import { ExternalLink } from "@/components/custom/ExternalLink";
import { PageIntro } from "@/components/custom/PageIntro";
import { PageTransition } from "@/components/custom/PageTransition";
import { PortfolioButton } from "@/components/custom/PortfolioButton";
import { StatusBadge } from "@/components/custom/StatusBadge";
import { Surface } from "@/components/custom/Surface";
import { TechTagList } from "@/components/custom/TechTag";
import { formatPeriod } from "@/data/experience";
import { products } from "@/data/products";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Products",
  description: "Products Anas Zulkifli builds and runs, with their current status and technologies.",
  path: "/products",
});

export default function ProductsPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-container pb-section">
        <PageIntro title="Products" lead="What I build and run myself, outside client and employer work." />

        <ul className="mt-12 flex flex-col gap-grid lg:mt-20">
          {products.map((product) => (
            <Surface as="li" key={product.name} tone="cinematic" className="rounded-xl p-6 md:p-12 lg:grid lg:grid-cols-12 lg:gap-grid">
              <div className="flex flex-col items-start lg:col-span-7">
                <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                  <StatusBadge status="info">{product.status}</StatusBadge>
                  <p className="font-mono text-mono text-muted-foreground">
                    {formatPeriod({ start: product.since, end: null })}
                  </p>
                </div>
                <h2 className="mt-6 text-display-lg">{product.name}</h2>
                <p className="mt-4 max-w-xl text-body-xl text-muted-foreground">{product.summary}</p>
                <PortfolioButton asChild variant="accent" size="lg" className="mt-8">
                  <ExternalLink href={product.href}>
                    Visit {product.name}
                    <ArrowUpRight aria-hidden="true" />
                  </ExternalLink>
                </PortfolioButton>
              </div>

              <div className="mt-10 lg:col-span-4 lg:col-start-9 lg:mt-0">
                <h3 className="text-headline-sm">What it covers</h3>
                <ul className="mt-4 border-t">
                  {product.areas.map((area) => (
                    <li key={area} className="border-b py-2 text-body-md">
                      {area}
                    </li>
                  ))}
                </ul>
                <TechTagList technologies={product.technologies} label={`${product.name} technologies`} className="mt-6" />
              </div>
            </Surface>
          ))}
        </ul>
      </main>
    </PageTransition>
  );
}
