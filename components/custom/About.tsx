import { ArrowLink } from "@/components/custom/ArrowLink";
import { PageSection } from "@/components/custom/PageSection";
import { aboutParagraphs } from "@/data/about";

/** Home page introduction: the first paragraph of the story on /about. */
export function About() {
  return (
    <PageSection id="about" title="About">
      <p className="max-w-4xl text-body-xl">{aboutParagraphs[0]}</p>
      <ArrowLink href="/about" className="mt-6">
        More about me
      </ArrowLink>
    </PageSection>
  );
}
