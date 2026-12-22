import type { Metadata } from "next";
import Image from "next/image";

import { ArrowLink } from "@/components/custom/ArrowLink";
import { EngineeringPrinciples } from "@/components/custom/EngineeringPrinciples";
import { PageIntro } from "@/components/custom/PageIntro";
import { PageTransition } from "@/components/custom/PageTransition";
import { aboutParagraphs } from "@/data/about";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "About",
  description: "About Anas Zulkifli, a software engineer in Kuala Lumpur, and the principles behind the work.",
  path: "/about",
});

const [introduction, ...story] = aboutParagraphs;

export default function AboutPage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-container pb-section">
        <PageIntro title="About" lead={introduction} />

        <div className="mt-12 grid items-start gap-8 md:grid-cols-12 md:gap-grid lg:mt-20">
          <div className="relative aspect-portrait max-w-sm animate-image-reveal overflow-hidden rounded-lg border bg-white md:col-span-5 lg:col-span-4">
            <Image
              src="/profile-picture.jpeg"
              alt="Portrait of Anas Zulkifli"
              fill
              priority
              sizes="(min-width: 768px) 384px, 100vw"
              className="object-cover"
            />
          </div>
          <div className="flex max-w-reading flex-col items-start gap-6 text-body-lg md:col-span-7 lg:col-start-6">
            {story.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <ArrowLink href="/experience">View my experience</ArrowLink>
          </div>
        </div>

        <EngineeringPrinciples />
      </main>
    </PageTransition>
  );
}
