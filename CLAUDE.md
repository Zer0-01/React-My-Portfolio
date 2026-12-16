# CLAUDE.md

Personal portfolio for Anas Zulkifli (https://anaszulkifli.dev). Next.js 15 App Router, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui (new-york, Radix), Motion (`framer-motion`), `next-themes`, `lucide-react`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies from `package-lock.json` (CI uses `npm ci`) |
| `npm run dev` | Dev server with Turbopack at http://localhost:3000 |
| `npm run build` | Production build (Turbopack, `output: "standalone"`) |
| `npm start` | Serve the production build |
| `npm test` | Node's built-in test runner over `tests/*.test.ts`. It starts its own dev server on port 3107 and checks rendered HTML, so nothing else may be using that port |
| `npx tsc --noEmit` | Strict type check |

There is no linter. Do not claim a lint pass. (`AGENTS.md` says there is no test script; that is out of date, `npm test` exists and runs in CI.)

Before finishing a change, run `npm test`, `npx tsc --noEmit` and `npm run build`, the same checks CI runs (`.github/workflows/ci-cd.yml`). A push to `main` builds a Docker image and deploys it to production (`deploy/README.md`), so `main` must always build.

## Structure

```text
DESIGN.md              # Design source of truth (see below)
app/                   # Routes: page.tsx (home), projects/ (catalogue), projects/[slug]/, not-found.tsx, layout.tsx, providers.tsx,
                       # globals.css (design tokens), robots.ts, sitemap.ts, opengraph-image.tsx
components/ui/         # Base shadcn/ui primitives. Vendor code, do not edit
components/custom/     # Wrappers, sections and layout (Hero, SiteHeader, PrimaryLinkButton, ...)
data/                  # All content: profile, projects, experience, tech-stack, navigation
lib/                   # utils.ts (cn), seo.ts, projectSeo.ts, ogImage.tsx, hooks (useActiveSection)
public/projects/<slug>/  # Project screenshots and media
tests/                 # *.test.ts against the running dev server
deploy/, Dockerfile    # Production container and deploy scripts
docs/superpowers/      # Earlier design specs and plans (historical, for the burgundy design)
```

DESIGN.md suggests `components/shared/`, `layout/` and `sections/`. This repo uses `components/custom/` for all of these. Do not move files to match DESIGN.md's example tree unless asked.

## Code conventions

- Components: PascalCase files with named exports (`export function Hero`). Utilities and data exports: camelCase. Route files: lowercase Next.js conventions.
- Import through the `@/` alias. Compose classes with `cn()` from `@/lib/utils`.
- Server Components by default. Add `"use client"` only for browser APIs, state or Motion.
- Content belongs in `data/*.ts` with typed interfaces (see `Project` in `data/projects.ts`). Do not hardcode copy in components.
- SEO metadata, JSON-LD and OG images go through `lib/seo.ts`, `lib/projectSeo.ts` and `lib/ogImage.tsx`. Set canonicals per route, not in the layout.
- Motion: `Providers` wraps the app in `<MotionConfig reducedMotion="user">`. Prefer CSS transitions for simple state changes and use Motion only for coordinated entrances. Every animation must respect `prefers-reduced-motion`.
- Content must be real. No invented metrics, clients, availability, links or project details (DESIGN.md "Voice & Content Strategy").
- Commits use Conventional Commit subjects (`feat:`, `fix:`, `refactor:`, `style:`, `chore:`). Commit on a feature branch, never directly on `main`.

## Design system (mandatory for all UI work)

### Layers

`DESIGN.md` → `app/globals.css` → `components/ui/` (base shadcn) → `components/custom/` (wrappers) → `app/` pages and sections.

| Layer | Responsibility |
| --- | --- |
| `DESIGN.md` | Specification: tokens (YAML front matter) and usage rules (prose) |
| `app/globals.css` | The single runtime source of semantic CSS tokens, light and dark |
| `components/ui/` | Unmodified shadcn/ui primitives |
| `components/custom/` | Wrappers that apply tokens, variants and app-specific behavior |
| Pages and sections | Compose wrappers. No raw design values |

### 1. DESIGN.md is the source of truth

- Read the relevant sections of `DESIGN.md` before you create, change or review any UI. Exact values are in the YAML front matter. Semantic rules are in the prose: the four-level tonal surface algorithm, family-aware borders, typography roles, the responsive grid, shapes, elevation, motion, component specs and accessibility criteria.
- Do not introduce patterns that contradict it.
- If a requirement is missing or ambiguous, ask the user. Do not invent a design decision.
- Do not edit `DESIGN.md` or change an established design decision without explicit approval. When an approved rule changes, update `DESIGN.md` and `globals.css` together.

### 2. `app/globals.css` holds the tokens

- Translate DESIGN.md into semantic CSS custom properties: colors, surface levels 0–3 per family (neutral, primary, secondary), border strengths, control outlines, focus, typography roles, radii, spacing, shadows, motion and z-index.
- Light values go on `:root`, dark values on `.dark` (the class that `next-themes` sets, `attribute="class"`). Expose them to Tailwind through `@theme inline` so they are usable as utilities (`bg-…`, `text-…`, `rounded-…`).
- Map the shadcn variables (`--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--accent`, `--border`, `--input`, `--ring`, `--destructive`, `--card`, `--popover`, ...) to semantic roles. shadcn's `--secondary` is a supporting tonal role, so expose amber separately (for example `--brand-secondary` / `--action-accent`).
- Reuse an existing semantic token before adding one. Do not create component-specific tokens or duplicates.

### 3. shadcn/ui is the base library

- Use an existing shadcn/ui primitive before you build from scratch. Add new ones with `npx shadcn@latest add <name>` (config in `components.json`), and only when a task needs one.
- The shadcn registry now generates files that import `cn` from the `cn` npm package and Radix from the umbrella `radix-ui` package. After adding a primitive, change only those two imports to `@/lib/utils` and the matching `@radix-ui/react-*` package, install that package, and do not keep `cn` or `radix-ui` as dependencies. This is the one allowed edit to `components/ui/`.
- `@/lib/utils` teaches tailwind-merge the custom type and shadow tokens. When `globals.css` adds a `text-*` or `shadow-*` token, add it there too, or `cn()` will drop it.
- Never edit files in `components/ui/` for styling, variants or behavior. Keep their accessibility, keyboard and focus behavior intact.

### 4. Customize with wrapper components

- When a primitive needs customization, write a reusable wrapper in `components/custom/` that composes it (for example `PortfolioButton` wraps `Button`, and `ThemeSwitcher` composes `DropdownMenu`). Apply tokens through `className`, `cn()` and supported props. Do not copy the primitive's source.
- Search `components/custom/` first, and extend an existing wrapper rather than adding a near-duplicate.
- Wrappers must be type-safe, accessible, composable, responsive, and correct in both themes. DESIGN.md names the planned wrappers (`PortfolioButton`, `Surface`, `BentoCard`, `ProjectCard`, `TechTag`, `StatusBadge`, `FilterChip`, `FloatingNav`, `ThemeSwitcher`, ...). Use those names when you build them.

### 5. Workflow for any UI change

1. Read the relevant DESIGN.md guidance.
2. Find the existing tokens in `app/globals.css`.
3. Check `components/custom/` for a wrapper you can reuse.
4. Pick the base shadcn/ui primitive.
5. If customization is needed, write or extend a wrapper.
6. Compose it into the page or section.
7. Check the result: tokens only, light and dark themes, mobile (320px) to desktop, keyboard and focus, contrast, and reduced motion.

### 6. Guardrails

- No hardcoded hex or rgb colors and no arbitrary Tailwind values (`p-[13px]`, `bg-[#…]`, `rounded-[10px]`) in components or pages when a token applies.
- Do not modify `components/ui/`. Do not bypass an existing wrapper.
- Do not duplicate components or tokens.
- No decorative shadows, gradients, glows, glassmorphism or cards-for-everything. Shadows are for floating UI only, per DESIGN.md "Elevation & Depth".
- Avoid speculative abstractions. Build only what the current task needs.

## Current state: design migration in progress

`DESIGN.md` was rewritten for a new **Petrol Blue and Amber** system. Migration order: (1) tokens and theme, (2) base wrappers, (3) restyle existing sections, (4) new features.

- **Done (step 1):** `app/globals.css` implements the DESIGN.md tokens. The theme follows Light, Dark and System (`defaultTheme="system"`). Inter, Space Grotesk and JetBrains Mono are loaded in `app/layout.tsx`.
- **Done (step 2):** base wrappers in `components/custom/`:
  - `PortfolioButton`: primary, accent, tonal, outline and ghost variants, plus `ghost-inverse` and `outline-inverse` for petrol panels; `asChild` for links.
  - `ExternalLink`: a link that opens a new tab and tells screen readers.
  - `TechTag` and `TechTagList`.
  - `ThemeSwitcher`: a Light/Dark/System dropdown.
  - `Surface`: passes family and level to nested surfaces for tonal layering.

  Use these instead of styling a raw `Button` or `<a>` as a button.
- **Done (step 3):** every existing section uses the new design.
  - `FloatingNav`: the petrol pill, which replaces `SiteHeader`.
  - Bento `Hero`.
  - `ProjectCard` in `SelectedWork`.
  - `Experience` timeline and `TechStack`.
  - `SiteFooter` with the inverse contact panel.
  - The project page.

  Shared pieces: `BentoCard` (a `Surface` with card shape), `StatusBadge`, `PageSection` (anchor, section gap and heading), and the `page-container` utility in `globals.css`.

  The legacy token aliases are gone. The favicon (`app/icon.svg`) and the OG images (`lib/ogImage.tsx`, which mirrors the hex values because image rendering can't read CSS variables) use the petrol palette.
- **Done (step 4, group A):**
  - `/projects` catalogue (`app/projects/page.tsx`): a Mobile/Web `FilterChip` filter kept in `?type=`, a result count and compact `ProjectCard`s with a `ProjectCover`. It renders per request because it reads `searchParams`.
  - Custom 404 (`app/not-found.tsx`).
  - Floating `BackToTop`.
  - `ScreenLightbox`: full-size gallery screens with previous/next and arrow keys.
  - A petrol `app/favicon.ico`.

  `catalogLink` and `NavItem` live in `data/navigation.ts`.
- **Modals and sticky positioning:** keep `<html>` free of `overflow` rules. Radix modals lock scrolling with `overflow: hidden` on `<body>`; this only works with the sticky `FloatingNav` while `<body>`'s overflow propagates to the viewport.
- **Lightbox and mobile menu use Radix Dialog directly:** shadcn's `DialogContent` always renders a fixed black overlay, which can't use the `scrim` token without editing the vendor file.
- **Done (home page migration):**
  - The home page follows DESIGN.md's sequence: hero, About, Currently working on (`#now`), featured projects (`#projects`), Experience, Technology stack (`#skills`), Engineering principles, Education, Contact (`#contact`).
  - Copy for About, current work and principles lives in `data/about.ts`. It must stay factual; the owner's CV is the source.
  - Featured projects use a two-column grid of `ProjectCard`s. The whole card is the link. Screen galleries appear only on project pages.
  - `ContactSection` is the inverse petrol panel. The footer is flat and neutral.
  - `TechTagList withLogos` shows official Simple Icons marks through `TechLogo`, in the current text colour. Bloc and Codex have no mark.
  - The résumé is `public/resume.pdf`, configured by `resume` in `data/profile.ts`, and downloaded through `ResumeButton`. Update `fileLabel` when you replace the PDF.
  - Motion is CSS only:
    - the hero uses the `hero-enter` utility (500ms, 60ms stagger);
    - sections reveal once through `SectionReveal` and `data-reveal` on `PageSection`, and only below the fold;
    - reduced motion disables both.
  - A "Skip to content" link targets `#main-content` on every `<main>`.
  - The full nav pill shows from `lg`; below that the compact header and menu are used.
- **Brand icon (AZ monogram):**
  - One geometry, a fused A and Z, drives everything. Its paths live in `components/custom/BrandIcon.tsx` and `brand/make-icons.cjs`; keep them in sync.
  - `BrandIcon` has two variants: "monogram" in the nav, where the A takes the text colour, and "tile" in the footer.
  - `node brand/make-icons.cjs "$PWD"` regenerates:
    - `app/icon.svg`, `app/favicon.ico` and `app/apple-icon.png`;
    - `public/icons/*.png`, which `app/manifest.ts` uses;
    - the `brand/` exports: light, dark, single-colour and maskable variants as SVG plus 1024px PNG.
  - Colours are DESIGN.md's, not the reference sheet's.
- **Not done:**
  - Contact form: no delivery service yet (Resend was declined for now).
  - Deeper case studies.
  - HSEntra has no project page yet.

Follow DESIGN.md and the existing wrappers for new work.
