import { ArrowLink } from "@/components/custom/ArrowLink";
import { BentoCard } from "@/components/custom/BentoCard";
import { OrbitArt } from "@/components/custom/OrbitArt";
import { PageSection } from "@/components/custom/PageSection";
import { currentWork } from "@/data/about";
import { formatPeriod } from "@/data/experience";
import { cn } from "@/lib/utils";

/** DESIGN.md currently building: the first item leads on a petrol panel, the others stack beside it. */
export function CurrentlyBuilding() {
  return (
    <PageSection id="now" title="Currently building">
      <ul data-reveal-stagger className="grid gap-grid lg:grid-cols-12">
        {currentWork.map((item, index) => {
          const isLead = index === 0;
          return (
            <BentoCard
              as="li"
              key={item.title}
              tone={isLead ? "cinematic" : "card"}
              className={cn(
                "flex flex-col items-start",
                isLead ? "relative isolate overflow-hidden rounded-xl md:p-10 lg:col-span-7 lg:row-span-2" : "lg:col-span-5",
              )}
            >
              {isLead && <OrbitArt className="-top-24 -right-24 hidden size-80 md:block" />}
              <p className="font-mono text-mono text-muted-foreground">
                {item.context} · {formatPeriod({ start: item.since, end: null })}
              </p>
              <h3 className={isLead ? "mt-12 text-display-lg lg:mt-auto" : "mt-4 text-headline-sm"}>{item.title}</h3>
              <p className={cn("max-w-xl text-muted-foreground", isLead ? "mt-4 text-body-lg" : "mt-2 text-body-md")}>
                {item.description}
              </p>
              {item.link && (
                <ArrowLink href={item.link.href} className="mt-4">
                  {item.link.label}
                  {item.link.href.startsWith("/") && <span className="sr-only">: {item.title}</span>}
                </ArrowLink>
              )}
            </BentoCard>
          );
        })}
      </ul>
    </PageSection>
  );
}
