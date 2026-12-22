import type { Metadata } from "next";

import { About } from "@/components/custom/About";
import { ContactSection } from "@/components/custom/ContactSection";
import { CurrentlyBuilding } from "@/components/custom/CurrentlyBuilding";
import { ExperienceHighlights } from "@/components/custom/ExperienceHighlights";
import { Hero } from "@/components/custom/Hero";
import { PageTransition } from "@/components/custom/PageTransition";
import { SelectedWork } from "@/components/custom/SelectedWork";
import { TechStack } from "@/components/custom/TechStack";

/** Set here, not in the layout, so other routes do not inherit the home canonical. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** DESIGN.md home composition: summaries that lead to the dedicated routes. */
export default function Home() {
  return (
    <PageTransition>
      <main id="main-content">
        <Hero />
        <div className="page-container pb-section">
          <SelectedWork />
          <TechStack />
          <ExperienceHighlights />
          <CurrentlyBuilding />
          <About />
          <ContactSection />
        </div>
      </main>
    </PageTransition>
  );
}
