import type { Metadata } from "next";

import { About } from "@/components/custom/About";
import { ContactSection } from "@/components/custom/ContactSection";
import { CurrentlyWorkingOn } from "@/components/custom/CurrentlyWorkingOn";
import { Education } from "@/components/custom/Education";
import { EngineeringPrinciples } from "@/components/custom/EngineeringPrinciples";
import { Experience } from "@/components/custom/Experience";
import { Hero } from "@/components/custom/Hero";
import { SectionReveal } from "@/components/custom/SectionReveal";
import { SelectedWork } from "@/components/custom/SelectedWork";
import { TechStack } from "@/components/custom/TechStack";

/** Set here, not in the layout, so other routes do not inherit the home canonical. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

/** DESIGN.md homepage sequence. */
export default function Home() {
  return (
    <main id="main-content" className="page-container pb-section">
      <Hero />
      <About />
      <CurrentlyWorkingOn />
      <SelectedWork />
      <Experience />
      <TechStack />
      <EngineeringPrinciples />
      <Education />
      <ContactSection />
      <SectionReveal />
    </main>
  );
}
