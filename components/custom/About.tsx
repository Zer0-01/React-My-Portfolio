import { PageSection } from "@/components/custom/PageSection";
import { aboutParagraphs } from "@/data/about";

/** DESIGN.md about: an editorial, text-led column at reading width. No cards. */
export function About() {
  return (
    <PageSection id="about" title="About">
      <div className="flex max-w-reading flex-col gap-6 text-body-lg">
        {aboutParagraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
      </div>
    </PageSection>
  );
}
