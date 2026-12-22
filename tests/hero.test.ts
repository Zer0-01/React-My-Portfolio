import assert from "node:assert/strict";
import { spawn, type ChildProcess } from "node:child_process";
import { after, before, test } from "node:test";

const port = 3107;
const baseUrl = `http://127.0.0.1:${port}`;
let devServer: ChildProcess;
let homePage = "";
let projectPage = "";
let robots = "";
let sitemap = "";
let aboutPage = "";
let experiencePage = "";
let productsPage = "";
let contactPage = "";

before(async () => {
  devServer = spawn(
    process.platform === "win32" ? "npm.cmd" : "npm",
    ["run", "dev", "--", "--hostname", "127.0.0.1", "--port", String(port)],
    { stdio: "ignore" },
  );

  for (let attempt = 0; attempt < 60; attempt += 1) {
    try {
      const response = await fetch(baseUrl);

      if (response.ok) {
        homePage = await response.text();
        const [projectResponse, robotsResponse, sitemapResponse] = await Promise.all([
          fetch(`${baseUrl}/projects/numeru`),
          fetch(`${baseUrl}/robots.txt`),
          fetch(`${baseUrl}/sitemap.xml`),
        ]);

        assert.equal(projectResponse.status, 200);
        assert.equal(robotsResponse.status, 200);
        assert.equal(sitemapResponse.status, 200);

        [projectPage, robots, sitemap] = await Promise.all([
          projectResponse.text(),
          robotsResponse.text(),
          sitemapResponse.text(),
        ]);
        [aboutPage, experiencePage, productsPage, contactPage] = await Promise.all(
          ["about", "experience", "products", "contact"].map(async (route) => {
            const routeResponse = await fetch(`${baseUrl}/${route}`);
            assert.equal(routeResponse.status, 200);
            return routeResponse.text();
          }),
        );
        return;
      }
    } catch {
      // The development server is still starting.
    }

    await new Promise((resolve) => setTimeout(resolve, 500));
  }

  throw new Error("Next.js development server did not become ready");
});

after(() => {
  devServer?.kill("SIGTERM");
});

test("introduces Anas as an end-to-end product builder", () => {
  assert.match(homePage, /<h1[^>]*>I build digital products from idea to launch<\/h1>/);
  assert.match(homePage, /I design, build and ship web and mobile apps\./);
});

test("leads with a project action and a résumé download", () => {
  assert.match(homePage, /href="\/projects"[^>]*>(?:<span[^>]*>)?Explore projects/);
  assert.match(homePage, /href="\/resume\.pdf" download="Anas-Zulkifli-Resume\.pdf"[^>]*>[\s\S]*?Download résumé/);
  assert.match(homePage, /\(PDF, 9 KB\)/);
  assert.doesNotMatch(homePage, /docs\.google\.com|View CV/);
  assert.match(homePage, /Software Engineer/);
});

test("links the AZ app icons and web manifest", async () => {
  assert.match(homePage, /<link rel="icon" href="\/icon\.svg[^"]*"[^>]*type="image\/svg\+xml"/);
  assert.match(homePage, /<link rel="apple-touch-icon" href="\/apple-icon\.png[^"]*"/);
  assert.match(homePage, /<link rel="manifest" href="\/manifest\.webmanifest"/);

  const manifest = await (await fetch(`${baseUrl}/manifest.webmanifest`)).json();
  assert.deepEqual(
    manifest.icons.map((icon: { src: string; purpose: string }) => `${icon.src} ${icon.purpose}`),
    ["/icons/icon-192.png any", "/icons/icon-512.png any", "/icons/icon-maskable-512.png maskable"],
  );
  for (const icon of manifest.icons) {
    assert.equal((await fetch(`${baseUrl}${icon.src}`)).status, 200);
  }
});

test("serves the résumé PDF", async () => {
  const response = await fetch(`${baseUrl}/resume.pdf`);
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /application\/pdf/);
});

test("ends the home page with a contact section", () => {
  const aboutIndex = homePage.indexOf('id="about"');
  const contactIndex = homePage.indexOf('id="contact"');
  assert.ok(contactIndex > aboutIndex, "expected contact after about");
  assert.match(homePage, /href="\/contact"/);
  assert.match(homePage, />Have a product in mind\?</);
  assert.match(homePage, /href="https:\/\/wa\.me\/601154066082"/);
  assert.match(homePage, />Message me on WhatsApp</);

  assert.doesNotMatch(projectPage, />Have a product in mind\?</);
});

test("follows the DESIGN.md home page order", () => {
  const order = ["hero-heading", "projects", "skills", "experience", "now", "about", "contact"];
  const positions = order.map((id) => homePage.indexOf(`id="${id}"`));
  positions.forEach((position, index) => assert.ok(position >= 0, `expected #${order[index]}`));
  for (let index = 1; index < positions.length; index += 1) {
    assert.ok(positions[index] > positions[index - 1], `expected #${order[index]} after #${order[index - 1]}`);
  }
});

test("introduces about and current work on the home page, with the story and principles on /about", () => {
  assert.match(homePage, /<h2[^>]*>About<\/h2>/);
  assert.match(homePage, /<h2[^>]*>Currently building<\/h2>/);
  assert.match(homePage, />HSEntra</);
  assert.match(homePage, /href="https:\/\/app\.hsentra\.keyplee\.com"/);

  assert.match(aboutPage, /<h1[^>]*>About<\/h1>/);
  assert.match(aboutPage, /shipped it to Google Play and the App Store/);
  assert.match(aboutPage, /<h2[^>]*>Engineering principles<\/h2>/);
  for (const title of ["Ship it, then own it", "Automate the path to release", "Structure for change", "Solve the real workflow"]) {
    assert.match(aboutPage, new RegExp(`>${title}</h3>`));
  }
});

test("keeps professional profile links available without competing with the main actions", () => {
  assert.match(homePage, /href="https:\/\/www\.linkedin\.com\/in\/anas-zulkifli-mohd-jeffry"/);
  assert.match(homePage, /href="https:\/\/github\.com\/Zer0-01"/);
});

test("closes every page with a footer that has email and navigation", () => {
  for (const page of [homePage, projectPage]) {
    assert.match(page, /href="mailto:anas\.zulkifli2001@gmail\.com"/);
    assert.match(page, /aria-label="Footer navigation"/);
    assert.match(page, /href="#top"/);
    assert.doesNotMatch(page, /id="top"/, "an element with id=\"top\" would stop Back to top reaching the page top");
  }
});

test("ends the footer with a decorative skyline for each theme, after a résumé link", async () => {
  const footer = projectPage.match(/<footer[\s\S]*?<\/footer>/)?.[0] ?? "";
  assert.match(footer, /href="\/resume\.pdf" download="Anas-Zulkifli-Resume\.pdf"/);
  assert.match(footer, />Kuala Lumpur, Malaysia</);

  const images = footer.match(/<img[^>]*>/g) ?? [];
  assert.equal(images.length, 2);
  for (const image of images) assert.match(image, /alt=""/);
  for (const theme of ["light", "dark"]) {
    assert.match(footer, new RegExp(`skyline-${theme}\\.webp`));
    assert.equal((await fetch(`${baseUrl}/footer/skyline-${theme}.webp`)).status, 200);
  }
});

test("omits the standalone portfolio statistics section", () => {
  assert.doesNotMatch(homePage, /Years Experience/);
  assert.doesNotMatch(homePage, /Completed Projects/);
  assert.doesNotMatch(homePage, /Side Projects/);
});

test("places selected work directly after the hero, before experience", () => {
  const heroIndex = homePage.indexOf('id="hero-heading"');
  const workIndex = homePage.indexOf('id="projects"');
  const experienceIndex = homePage.indexOf('id="experience"');

  assert.ok(heroIndex >= 0, "expected the hero heading to be rendered");
  assert.ok(workIndex > heroIndex, "expected work after the hero");
  assert.ok(experienceIndex > workIndex, "expected experience after work");
});

test("summarises experience on the home page and shows full progression on /experience", () => {
  assert.match(homePage, />Mobile Developer</);
  assert.match(homePage, />Software Engineer Intern</);
  assert.match(homePage, />Sep 2024 – Present</);
  assert.match(homePage, /href="\/experience"/);

  assert.match(experiencePage, /<h1[^>]*>Experience<\/h1>/);
  assert.match(experiencePage, />Mobile Developer</);
  assert.match(experiencePage, />Junior Mobile Developer</);
  assert.match(experiencePage, />Software Engineer Intern</);
  assert.match(experiencePage, />Jan 2026 – Present</);
  assert.match(experiencePage, />Sep 2024 – Dec 2025</);
  assert.match(experiencePage, />Mar – Aug 2024</);
  assert.match(experiencePage, /commerce and field app for farmers/);
  assert.match(experiencePage, /preparing and running automated drone missions/);
  assert.match(experiencePage, /fuel-retail point-of-sale app/);
  assert.match(experiencePage, /legacy native stock-management app to Flutter/);
  assert.match(experiencePage, /href="\/resume\.pdf" download=/);
  for (const page of [homePage, experiencePage]) assert.doesNotMatch(page, /MIST FA|Ronpos/);
});

test("groups the tech stack into short labelled rows without a skills tab", () => {
  assert.match(homePage, /<h2[^>]*>Technology stack<\/h2>/);
  for (const group of ["Mobile", "Web", "Backend &amp; data", "DevOps &amp; release", "AI tools"]) {
    assert.match(homePage, new RegExp(`>${group}</h3>`));
  }
  for (const technology of ["Flutter", "Bloc", "Swift", "Kotlin", "Next\\.js", "React", "Nuxt", "Vue", "Tailwind CSS", "NestJS", "Go", "PostgreSQL", "Firebase", "Docker", "GitHub Actions", "Claude", "Codex", "Git", "GitHub", "Fastlane", "Netlify"]) {
    assert.match(homePage, new RegExp(`<li><span[^>]*>(?:<svg[^>]*><path[^>]*></path></svg>)?${technology}</span></li>`));
  }

  // Official logos where Simple Icons has one; Bloc and Codex stay text-only.
  assert.match(homePage, /<svg[^>]*aria-hidden="true"[^>]*><path d="[^"]+"><\/path><\/svg>Flutter</);
  assert.match(homePage, /<span[^>]*>Bloc<\/span>/);

  assert.doesNotMatch(homePage, />Skills</);
});

test("features four projects and sends the rest to the catalogue", () => {
  for (const slug of ["aonic-agriculture", "lq-studio", "e-wedding", "numeru"]) {
    assert.match(homePage, new RegExp(`href="/projects/${slug}"`));
  }
  for (const slug of ["vortex-academia", "iseba", "muzika-kata"]) {
    assert.doesNotMatch(homePage, new RegExp(`href="/projects/${slug}"`));
  }

  assert.doesNotMatch(homePage, />More projects</);
  assert.match(homePage, /href="\/projects"[^>]*>(?:<span[^>]*>)?Explore projects/);
});

test("describes each featured project in one short line with its technologies", () => {
  assert.match(homePage, /Shopping, credit and offline field tools for farmers, in one app\./);
  assert.match(homePage, /Replaced WhatsApp back-and-forth with online session booking\./);
  assert.match(homePage, /My own wedding invitation: details, RSVPs and messages in one link\./);
  assert.match(homePage, />Mobile Developer · Aonic</);
  assert.match(homePage, />Co-founder &amp; Developer · LakarSoft</);
  assert.match(homePage, />Personal project</);

  assert.match(homePage, />Flutter</);
  assert.match(homePage, />Go</);
  assert.match(homePage, />PostgreSQL</);
  assert.match(homePage, />Firebase</);
});

test("uses real screens as decorative covers without an unfinished case-study action", () => {
  assert.match(homePage, /src="[^"]*aonic-agriculture[^"]*"/);
  assert.match(homePage, /src="[^"]*lqstudio[^"]*"/);
  assert.doesNotMatch(homePage, /View case study/i);
});

test("keeps the interactive screen gallery on project pages only", () => {
  assert.match(projectPage, /alt="Numeru screen 1 of \d+"/);
  assert.match(projectPage, /aria-label="View Numeru screen 1 of \d+ full size"/);
  assert.doesNotMatch(homePage, /full size"|aria-label="Show screen/);
});

test("offers a skip link to the main content", () => {
  for (const page of [homePage, projectPage]) {
    assert.match(page, /href="#main-content"[^>]*>Skip to content</);
    assert.match(page, /<main id="main-content"/);
  }
});

test("keeps the theme switcher accessible without rendering a tooltip", () => {
  assert.match(homePage, /aria-label="Choose color theme"/);
  assert.doesNotMatch(homePage, /role="tooltip"/);
  assert.doesNotMatch(homePage, /theme-toggle-tooltip/);
});

test("publishes descriptive canonical and social metadata for the portfolio", () => {
  assert.match(
    homePage,
    /<title>Anas Zulkifli \| Software Engineer in Malaysia · Flutter<\/title>/,
  );
  assert.match(
    homePage,
    /<meta name="description" content="Software engineer in Kuala Lumpur, Malaysia, building Flutter mobile apps and Next\.js web apps from idea to launch\. Open to full-time roles and freelance projects\."/,
  );
  assert.match(homePage, /<link rel="canonical" href="https:\/\/anaszulkifli\.dev"/);
  assert.match(homePage, /<meta property="og:type" content="website"/);
  assert.match(homePage, /<meta property="og:url" content="https:\/\/anaszulkifli\.dev"/);
  assert.match(homePage, /<meta name="twitter:card" content="summary_large_image"/);
  assert.match(homePage, /<meta property="og:image" content="[^"]*\/opengraph-image\?/);
  assert.match(homePage, /<meta property="og:image:width" content="1200"/);
});

test("describes the portfolio owner with crawlable structured data", () => {
  assert.match(homePage, /<script type="application\/ld\+json">/);
  assert.match(homePage, /"@type":"Person"/);
  assert.match(homePage, /"name":"Anas Zulkifli"/);
  assert.match(homePage, /"url":"https:\/\/anaszulkifli\.dev"/);
  assert.match(homePage, /"jobTitle":"Software Engineer"/);
});

test("publishes project-specific metadata instead of inheriting the homepage title", () => {
  assert.match(projectPage, /<title>Numeru: Flutter mobile app \| Anas Zulkifli<\/title>/);
  assert.match(
    projectPage,
    /<meta name="description" content="A calculator app for everyday maths and splitting bills\. Built by Anas Zulkifli with Flutter, Bloc\."/,
  );
  assert.match(
    projectPage,
    /<link rel="canonical" href="https:\/\/anaszulkifli\.dev\/projects\/numeru"/,
  );
  assert.match(
    projectPage,
    /<meta property="og:url" content="https:\/\/anaszulkifli\.dev\/projects\/numeru"/,
  );
  assert.match(
    projectPage,
    /<meta property="og:image" content="[^"]*\/projects\/numeru\/opengraph-image\?/,
  );
  assert.match(projectPage, /"@type":"CreativeWork"/);
  assert.match(projectPage, /"@type":"BreadcrumbList"/);
});

test("presents project facts, short sections and a next-project link", () => {
  assert.match(projectPage, /<h1[^>]*>Numeru<\/h1>/);
  assert.match(projectPage, /<dt[^>]*>Role<\/dt><dd[^>]*>Mobile Developer<\/dd>/);
  assert.match(projectPage, /<dt[^>]*>For<\/dt><dd[^>]*>LakarSoft<\/dd>/);
  assert.match(projectPage, />What I built</);
  assert.match(projectPage, />Bill splitting</);
  assert.doesNotMatch(projectPage, /Coming soon/);
  assert.match(projectPage, /aria-label="Next project"/);
  assert.match(projectPage, /href="\/projects\/vortex-academia"/);
});

test("allows search engines to crawl pages and rendering assets", () => {
  assert.match(robots, /User-Agent: \*/i);
  assert.match(robots, /Allow: \//i);
  assert.doesNotMatch(robots, /Disallow:/i);
  assert.match(robots, /Sitemap: https:\/\/anaszulkifli\.dev\/sitemap\.xml/i);
});

test("lists the canonical homepage and every published project in the sitemap", () => {
  const expectedUrls = [
    "https://anaszulkifli.dev",
    "https://anaszulkifli.dev/projects/aonic-agriculture",
    "https://anaszulkifli.dev/projects/numeru",
    "https://anaszulkifli.dev/projects/e-wedding",
    "https://anaszulkifli.dev/projects/vortex-academia",
    "https://anaszulkifli.dev/projects/iseba",
    "https://anaszulkifli.dev/projects/muzika-kata",
  ];

  for (const url of expectedUrls) {
    assert.match(sitemap, new RegExp(`<loc>${url}</loc>`));
  }
});

test("offers every route in the main navigation and marks the current one", () => {
  const mainNavigation = (page: string) => page.match(/aria-label="Main navigation"[\s\S]*?<\/nav>/)?.[0] ?? "";
  const routes = ["/projects", "/products", "/about", "/experience", "/contact"];

  const hrefs = [...mainNavigation(homePage).matchAll(/href="([^"]+)"/g)].map((match) => match[1]);
  assert.deepEqual(hrefs, routes);

  assert.doesNotMatch(mainNavigation(homePage), /aria-current/);
  const currentLink = (page: string) => mainNavigation(page).match(/<a [^>]*aria-current="[^"]+"[^>]*>/g)?.join() ?? "";
  assert.match(currentLink(aboutPage), /^(?=.*aria-current="page")(?=.*href="\/about")/);
  assert.match(currentLink(projectPage), /^(?=.*aria-current="true")(?=.*href="\/projects")/);
  assert.match(homePage, /aria-label="Open menu"/);
});

test("shows a breadcrumb back to the catalogue on project pages", () => {
  assert.match(projectPage, /aria-label="Breadcrumb"[\s\S]*?href="\/projects"/);
  assert.match(projectPage, /aria-current="page"[^>]*>numeru</);
  assert.doesNotMatch(homePage, /aria-label="Breadcrumb"/);
});

test("lists every project in the catalogue and filters by type through the URL", async () => {
  const allPage = await (await fetch(`${baseUrl}/projects`)).text();
  assert.match(allPage, /<h1[^>]*>Projects<\/h1>/);
  assert.match(allPage, /Showing <!-- -->7<!-- --> of <!-- -->7<!-- --> projects/);
  assert.match(allPage, /aria-current="true"[^>]*>(?:<svg[\s\S]*?<\/svg>)?All</);

  const mobilePage = await (await fetch(`${baseUrl}/projects?type=mobile`)).text();
  assert.match(mobilePage, />Aonic Agriculture</);
  assert.doesNotMatch(mobilePage, />LQ Studio</);
  assert.match(mobilePage, />Clear filters</);
  assert.doesNotMatch(allPage, />Clear filters</);
  assert.match(mobilePage, /aria-current="true"[^>]*>(?:<svg[\s\S]*?<\/svg>)?Mobile</);

  const unknownFilter = await (await fetch(`${baseUrl}/projects?type=desktop`)).text();
  assert.match(unknownFilter, /Showing <!-- -->7<!-- --> of/);
});

test("lists every top-level route in the sitemap", () => {
  for (const route of ["projects", "products", "about", "experience", "contact"]) {
    assert.match(sitemap, new RegExp(`<loc>https://anaszulkifli.dev/${route}</loc>`));
  }
});

test("answers unknown pages with a 404 that offers a way back", async () => {
  const response = await fetch(`${baseUrl}/no-such-page`);
  assert.equal(response.status, 404);
  const page = await response.text();
  assert.match(page, /<h1[^>]*>Page not found<\/h1>/);
  assert.match(page, />Back to home</);
  assert.match(page, />Browse projects</);
});

test("shows own products with their status and a link", () => {
  assert.match(productsPage, /<h1[^>]*>Products<\/h1>/);
  assert.match(productsPage, /<h2[^>]*>HSEntra<\/h2>/);
  assert.match(productsPage, />In active development</);
  assert.match(productsPage, /href="https:\/\/app\.hsentra\.keyplee\.com"/);
});

test("offers direct contact channels without a form that cannot send", () => {
  assert.match(contactPage, /<h1[^>]*>Contact<\/h1>/);
  assert.match(contactPage, /href="https:\/\/wa\.me\/601154066082"/);
  assert.match(contactPage, /Copy email address<\/button>/);
  assert.doesNotMatch(contactPage, /<form/);
});

test("gives each top-level route its own canonical, link preview and single h1", () => {
  const pages = { about: aboutPage, experience: experiencePage, products: productsPage, contact: contactPage };
  for (const [route, page] of Object.entries(pages)) {
    assert.match(page, new RegExp(`<link rel="canonical" href="https://anaszulkifli.dev/${route}"`));
    assert.match(page, new RegExp(`<meta property="og:url" content="https://anaszulkifli.dev/${route}"`));
    assert.match(page, /<meta property="og:image" content="[^"]*\/opengraph-image"/);
    assert.equal(page.match(/<h1/g)?.length, 1, `expected one h1 on /${route}`);
  }
});

test("lets visitors pause the hero animation", () => {
  assert.match(homePage, /aria-label="Pause background animation"/);
});

test("shows education on /experience and names the universities in structured data", () => {
  assert.match(experiencePage, />Universiti Putra Malaysia \(UPM\)</);
  assert.match(experiencePage, />Bachelor of Computer Science \(Multimedia\) with Honours</);
  assert.match(experiencePage, />2020 – 2024</);
  assert.match(experiencePage, />CGPA 3\.92\/4\.00</);
  assert.match(experiencePage, />Foundation in Physical Sciences</);
  assert.match(experiencePage, />Universiti Malaya \(UM\)</);
  assert.match(homePage, /"alumniOf":\[\{"@type":"CollegeOrUniversity","name":"Universiti Putra Malaysia \(UPM\)"\},\{"@type":"CollegeOrUniversity","name":"Universiti Malaya \(UM\)"\}\]/);
});

