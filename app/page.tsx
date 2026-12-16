import type { Metadata } from "next";

import { Education } from "@/components/custom/Education";
import { Experience } from "@/components/custom/Experience";
import { Hero } from "@/components/custom/Hero";
import { SelectedWork } from "@/components/custom/SelectedWork";
import { TechStack } from "@/components/custom/TechStack";

/** Set here, not in the layout, so other routes do not inherit the home canonical. */
export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function Home() {
  return (
    <main className="page-container pb-section">
      <Hero />
      <SelectedWork />
      <Experience />
      <TechStack />
      <Education />
    </main>
  );
}
