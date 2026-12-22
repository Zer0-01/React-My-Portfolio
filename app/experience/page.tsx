import type { Metadata } from "next";

import { Education } from "@/components/custom/Education";
import { Experience } from "@/components/custom/Experience";
import { PageIntro } from "@/components/custom/PageIntro";
import { PageTransition } from "@/components/custom/PageTransition";
import { ResumeButton } from "@/components/custom/ResumeButton";
import { getPageMetadata } from "@/lib/seo";

export const metadata: Metadata = getPageMetadata({
  title: "Experience",
  description: "Work history and education of Anas Zulkifli, software engineer, with a résumé to download.",
  path: "/experience",
});

export default function ExperiencePage() {
  return (
    <PageTransition>
      <main id="main-content" className="page-container pb-section">
        <PageIntro title="Experience" lead="Where I've worked, what I did there, and where I studied.">
          <ResumeButton variant="primary" />
        </PageIntro>
        <Experience />
        <Education />
      </main>
    </PageTransition>
  );
}
