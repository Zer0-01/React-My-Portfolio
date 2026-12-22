import { ArrowLink } from "@/components/custom/ArrowLink";
import { ContactButton } from "@/components/custom/ContactButton";
import { ResumeButton } from "@/components/custom/ResumeButton";
import { Surface } from "@/components/custom/Surface";

/** DESIGN.md contact call to action: a cinematic petrol panel with one amber action. */
export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-heading" data-reveal className="w-full pt-section">
      <Surface tone="cinematic" className="relative isolate overflow-hidden rounded-xl p-6 md:p-12 lg:p-20">
        <svg
          viewBox="0 0 400 400"
          aria-hidden="true"
          focusable="false"
          fill="none"
          className="absolute -right-24 -bottom-32 -z-10 hidden size-96 stroke-border md:block"
        >
          <circle cx="200" cy="200" r="199" />
          <circle cx="200" cy="200" r="140" />
          <circle cx="200" cy="200" r="80" />
          <path d="M1 200A199 199 0 0 1 200 1" className="stroke-accent" strokeWidth="2" />
        </svg>

        <h2 id="contact-heading" className="text-display-lg">
          Have a product in mind?
        </h2>
        <p className="mt-6 max-w-xl text-body-lg text-muted-foreground">
          Tell me what you&apos;re building. Message me on WhatsApp or send an email.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-3">
          <ContactButton variant="accent" size="lg" />
          <ResumeButton variant="secondary" size="lg" />
        </div>
        <ArrowLink href="/contact" className="mt-4">
          All contact options
        </ArrowLink>
      </Surface>
    </section>
  );
}
