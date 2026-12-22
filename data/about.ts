/** About, currently working on and engineering principles. Every fact here is from the owner's CV. */

export const aboutParagraphs: string[] = [
  "I'm a software engineer in Kuala Lumpur. I build mobile apps with Flutter, Kotlin and Swift, and full-stack web apps with Next.js, Nuxt and NestJS.",
  "At Aonic I built the Aonic Agriculture app and shipped it to Google Play and the App Store. I like owning the work around the code as well: store submissions, release pipelines, and the servers my own product runs on.",
  "Outside my day job I take on freelance work, like the booking system for LQ Studio, and build my own product, HSEntra.",
];

export interface CurrentWork {
  title: string;
  /** Short context, e.g. "Day job" or "Own product". */
  context: string;
  /** A month as "YYYY-MM". */
  since: string;
  description: string;
  link?: { href: string; label: string };
}

/** The first item is shown largest. */
export const currentWork: CurrentWork[] = [
  {
    title: "HSEntra",
    context: "Own product",
    since: "2026-10",
    description:
      "An HSE management web app for individual HSE users: incidents, findings, training, PPE, scheduled waste and expenses. Next.js and NestJS, running on a VPS with Docker.",
    link: { href: "https://app.hsentra.keyplee.com", label: "Visit HSEntra" },
  },
  {
    title: "Mobile Developer at Aonic",
    context: "Day job",
    since: "2026-01",
    description:
      "Shipping loan features on the Flutter app and the Nuxt web app, and building loyalty APIs with NestJS, Go and PostgreSQL.",
  },
  {
    title: "LQ Studio booking system",
    context: "Freelance",
    since: "2026-01",
    description:
      "The customer booking site and admin dashboard for a photography studio, with real-time slot availability and a Go backend.",
    link: { href: "/projects/lq-studio", label: "View project" },
  },
];

export interface EngineeringPrinciple {
  title: string;
  statement: string;
  /** A real example from the owner's work. */
  example: string;
}

export const principles: EngineeringPrinciple[] = [
  {
    title: "Ship it, then own it",
    statement: "I take features all the way to release and keep improving them after launch.",
    example:
      "I built Aonic Agriculture, handled its Google Play and App Store submissions, and kept extending it, most recently with loans.",
  },
  {
    title: "Automate the path to release",
    statement: "Builds, tests and deploys should run the same way every time.",
    example:
      "Fastlane and Firebase App Distribution for Aonic's development, staging and production builds. On HSEntra, every push runs lint and tests before Docker images deploy, with automatic rollback.",
  },
  {
    title: "Structure for change",
    statement: "I keep UI, logic and data apart so one feature can change without touching the rest.",
    example:
      "Clean Architecture and BLoC in Aonic Agriculture; MVVM with Hilt in the Kotlin app that sends missions to drones.",
  },
  {
    title: "Solve the real workflow",
    statement: "Software should replace a real chore, not add one.",
    example:
      "LQ Studio's customers used to book over WhatsApp. Now they pick an open slot online, and the owner manages bookings from a dashboard.",
  },
];
