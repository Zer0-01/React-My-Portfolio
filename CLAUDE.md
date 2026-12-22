# CLAUDE.md

Personal portfolio for Anas Zulkifli (https://anaszulkifli.dev). Next.js 15 App Router, React 19, TypeScript (strict), Tailwind CSS v4, shadcn/ui (new-york, Radix), Motion (`framer-motion`), `next-themes`, `lucide-react`.

## Commands

| Command | Purpose |
| --- | --- |
| `npm install` | Install dependencies from `package-lock.json` (CI uses `npm ci`) |
| `npm run dev` | Dev server with Turbopack at http://localhost:3000 |
| `npm run build` | Production build (Turbopack, `output: "standalone"`) |
| `npm start` | Serve the production build |
| `npm run fonts` | Download Clash Display and General Sans into `assets/fonts/`. Runs automatically before dev, test and build |
| `npm test` | Node's built-in test runner over `tests/*.test.ts`. It starts its own dev server on port 3107 and checks rendered HTML, so nothing else may be using that port |
| `npx tsc --noEmit` | Strict type check |

There is no linter. Do not claim a lint pass. (`AGENTS.md` says there is no test script; that is out of date, `npm test` exists and runs in CI.)

Before finishing a change, run `npm test`, `npx tsc --noEmit` and `npm run build`, the same checks CI runs (`.github/workflows/ci-cd.yml`). A push to `main` builds a Docker image and deploys it to production (`deploy/README.md`), so `main` must always build.

## Structure

```text
DESIGN.md              # Design source of truth (see below)
app/                   # Routes: page.tsx (home), projects/ (catalogue), projects/[slug]/, products/, about/, experience/, contact/,
                       # not-found.tsx, layout.tsx, providers.tsx,
                       # globals.css (design tokens), robots.ts, sitemap.ts, opengraph-image.tsx
components/ui/         # Base shadcn/ui primitives. Vendor code, do not edit
components/custom/     # Wrappers, sections and layout (Hero, SiteHeader, PrimaryLinkButton, ...)
data/                  # All content: profile, about, projects, products, experience, education, tech-stack, navigation
lib/                   # utils.ts (cn), seo.ts, projectSeo.ts, ogImage.tsx, hooks (usePointerEffects)
public/projects/<slug>/  # Project screenshots and media
tests/                 # *.test.ts against the running dev server
scripts/               # fetch-fonts.mjs
assets/fonts/          # Git-ignored licensed fonts (see "Current state")
deploy/, Dockerfile    # Production container and deploy scripts
docs/superpowers/      # Earlier design specs and plans (historical, for the burgundy design)
```

DESIGN.md suggests `components/brand/`, `portfolio/` and `motion/`. This repo uses `components/custom/` for all of these. Do not move files to match DESIGN.md's example tree unless asked.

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

- Read the relevant sections of `DESIGN.md` before you create, change or review any UI. Exact values are in the YAML front matter. Semantic rules are in the prose: the theme and cinematic palettes, typography roles, the responsive grid, shapes, elevation, motion, component specs and accessibility criteria.
- Do not introduce patterns that contradict it.
- If a requirement is missing or ambiguous, ask the user. Do not invent a design decision.
- Do not edit `DESIGN.md` or change an established design decision without explicit approval. When an approved rule changes, update `DESIGN.md` and `globals.css` together.

### 2. `app/globals.css` holds the tokens

- Translate DESIGN.md into semantic CSS custom properties: one color per DESIGN.md role, typography roles, radii, spacing, shadows, motion and z-index.
- Light values go on `:root`, dark values on `.dark` (the class that `next-themes` sets, `attribute="class"`). `.cinematic` rescopes the same variables for a petrol section in either theme, so descendants need no special variants. Expose them to Tailwind through `@theme inline` so they are usable as utilities (`bg-…`, `text-…`, `rounded-…`).
- shadcn variables take the same-named DESIGN.md role: `--accent` is **amber** and `--secondary` is tonal petrol. Base primitives use `accent` for hover and focus, so wrappers must override that (see `ThemeSwitcher`).
- Duration utilities (`duration-hover`) read `--transition-duration-*`, not `--duration-*`.
- Reuse an existing semantic token before adding one. Do not create component-specific tokens or duplicates.

### 3. shadcn/ui is the base library

- Use an existing shadcn/ui primitive before you build from scratch. Add new ones with `npx shadcn@latest add <name>` (config in `components.json`), and only when a task needs one.
- The shadcn registry now generates files that import `cn` from the `cn` npm package and Radix from the umbrella `radix-ui` package. After adding a primitive, change only those two imports to `@/lib/utils` and the matching `@radix-ui/react-*` package, install that package, and do not keep `cn` or `radix-ui` as dependencies. This is the one allowed edit to `components/ui/`.
- `@/lib/utils` teaches tailwind-merge the custom type and shadow tokens. When `globals.css` adds a `text-*`, `shadow-*` or named `--spacing-*` token, add it there too, or `cn()` will drop it.
- Never edit files in `components/ui/` for styling, variants or behavior. Keep their accessibility, keyboard and focus behavior intact.

### 4. Customize with wrapper components

- When a primitive needs customization, write a reusable wrapper in `components/custom/` that composes it (for example `PortfolioButton` wraps `Button`, and `ThemeSwitcher` composes `DropdownMenu`). Apply tokens through `className`, `cn()` and supported props. Do not copy the primitive's source.
- Search `components/custom/` first, and extend an existing wrapper rather than adding a near-duplicate.
- Wrappers must be type-safe, accessible, composable, responsive, and correct in both themes. Existing ones include `PortfolioButton`, `Surface`, `BentoCard`, `ProjectCard`, `ArrowLink`, `TechTag`, `StatusBadge`, `FilterChip`, `PageIntro`, `PageSection`, `FloatingNav` and `ThemeSwitcher`.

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
- Flat by default. Shadows are for floating UI and card hover, and glass is for the navigation only, per DESIGN.md "Elevation & Depth". No cards-for-everything.
- Avoid speculative abstractions. Build only what the current task needs.

## Current state

The site follows the **Premium Expressive Portfolio** DESIGN.md (petrol `#134E5E`, amber `#F5A623`).

- **Fonts:** the ITF Free Font License allows self-hosting Clash Display and General Sans but forbids sharing them through a repository. Never commit `assets/fonts/`. `scripts/fetch-fonts.mjs` downloads them with pinned checksums, so a clean build needs access to fontshare.com. The Docker image contains the fonts, so keep its registry package (`portfolio-production`) private; GitHub cannot make a public package private again. Geist Mono comes from `next/font/google`.
- **Home** is a set of summaries: cinematic `Hero`, `SelectedWork`, `TechStack`, `ExperienceHighlights`, `CurrentlyBuilding`, `About`, `ContactSection`. Full content lives on `/about` (story, principles), `/experience` (timeline, education, résumé), `/products` and `/contact`. `navLinks` in `data/navigation.ts` drives the nav, mobile menu, footer and sitemap.
- **Full-bleed openings** (home hero, project pages) use `cinematic under-header` to run behind the sticky nav. Everything else uses `page-container`.
- **Footer:** `SiteFooter` ends with `FooterArt`, a Kuala Lumpur skyline (day in light, night in dark) from `public/footer/skyline-{light,dark}.webp`. Both were generated with the Codex CLI, share one composition, and have a sky matched to `--background`; update them as a pair. The footer stays mounted across routes, which `SectionReveal` accounts for.
- **Metadata:** top-level routes use `getPageMetadata` from `lib/seo.ts`.
- **Content rules:** copy in `data/about.ts` and `data/products.ts` must stay factual; the owner's CV is the source. `/products` lists only the owner's own products. The résumé is `public/resume.pdf`; update `fileLabel` in `data/profile.ts` when you replace it.
- **Motion:**
  - Entrances are CSS: `stagger-rise`, `animate-unmask`, `animate-image-reveal`.
  - `SectionReveal` (in the layout) handles `data-reveal`, `data-reveal-stagger` and `data-reveal-image`, below the fold only.
  - `Tilt`, `Magnetic` and the hero parallax use Framer Motion, gated by `usePointerEffects` (fine pointer, motion allowed).
  - `HeroArt` loops pause from a button, offscreen and in hidden tabs.
  - Route changes use React's `<ViewTransition>` through `PageTransition` and `SharedCover`, enabled by `experimental.viewTransition` in `next.config.ts`. That flag makes Next.js use its bundled experimental React; recheck it when upgrading. Wrap every page's `<main>` in `PageTransition`.
  - Reduced motion disables all of it.
- **Modals and sticky positioning:** keep `<html>` free of `overflow` rules. Radix modals lock scrolling with `overflow: hidden` on `<body>`; this only works with the sticky `FloatingNav` while `<body>`'s overflow propagates to the viewport.
- **Lightbox and mobile menu use Radix Dialog directly:** shadcn's `DialogContent` always renders a fixed black overlay, which can't use the `overlay` token without editing the vendor file.
- **Brand icon (AZ monogram):** the paths live in `components/custom/BrandIcon.tsx` and `brand/make-icons.cjs`; keep them in sync. `node brand/make-icons.cjs "$PWD"` regenerates `app/icon.svg`, `app/favicon.ico`, `app/apple-icon.png`, `public/icons/*.png` and the `brand/` exports. `lib/ogImage.tsx` and `app/manifest.ts` mirror hex values because they can't read CSS variables.
- **Not done:**
  - Contact form: no delivery service yet (Resend was declined for now).
  - Insights: no articles yet.
  - Deeper case studies, and HSEntra screenshots.
