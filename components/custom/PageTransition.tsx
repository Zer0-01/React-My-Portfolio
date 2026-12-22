/// <reference types="react/experimental" />
import { unstable_ViewTransition as ViewTransition, type ReactNode } from "react";

/** Fades a route out and the next one in (DESIGN.md page-exit and page-enter). */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition default="none" enter="page-enter" exit="page-exit">
      {children}
    </ViewTransition>
  );
}

/** Carries a project's cover from its card to the project page. Names must be unique per page. */
export function SharedCover({ slug, children }: { slug: string; children: ReactNode }) {
  return (
    <ViewTransition name={`cover-${slug}`} default="none" share="shared-cover">
      {children}
    </ViewTransition>
  );
}
