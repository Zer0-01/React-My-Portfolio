interface PageIntroProps {
  title: string;
  lead: string;
  children?: React.ReactNode;
}

/** The opening of a dedicated route: h1, one-sentence lead and optional actions. */
export function PageIntro({ title, lead, children }: PageIntroProps) {
  return (
    <header className="stagger-rise max-w-4xl pt-12 lg:pt-20">
      <h1 className="text-display-lg">{title}</h1>
      <p className="mt-6 max-w-reading text-body-xl text-muted-foreground">{lead}</p>
      {children && <div className="mt-8 flex flex-wrap items-center gap-3">{children}</div>}
    </header>
  );
}
