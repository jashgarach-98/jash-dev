/**
 * Single source of truth for everything the site says about Jash.
 * Edit copy here; components only handle layout.
 */

export const basePath =
  process.env.NEXT_PUBLIC_BASE_PATH ??
  (process.env.GITHUB_ACTIONS === "true" ? "/jash-dev" : "");

/** Public origin of the deployed site, without the base path. */
export const siteOrigin =
  process.env.NEXT_PUBLIC_SITE_ORIGIN ?? "https://jashgarach-98.github.io";

export const siteUrl = `${siteOrigin}${basePath}`;

/** Prefix a path in /public with the deployment base path. */
export function asset(path: string): string {
  return `${basePath}${path.startsWith("/") ? path : `/${path}`}`;
}

/** Social sharing image. Root-relative: Next resolves it against metadataBase. */
export const ogImage = { url: "/assets/og.jpg", width: 1200, height: 630 } as const;

export const profile = {
  name: "Jash Garach",
  role: "Product Manager & Software Engineer",
  focus: "Android & Flutter",
  location: "Hyderabad, India",
  employer: "Fin Infocom × Grafterr",
  since: 2021,
  email: "garach.jash1@gmail.com",
  headline: "I take mobile products from first idea to live release.",
  intro:
    "I'm Jash, a product manager who also writes the code. I look after the point-of-sale, kiosk and kitchen apps that restaurants run their day on, end to end, with 5+ years of Android and Flutter engineering behind every decision. On the side I design, build and publish my own apps.",
  description:
    "Jash Garach is a product manager and software engineer with 5+ years in mobile, managing restaurant point-of-sale, kiosk and kitchen products end to end and publishing independent Android and Flutter apps.",
  resume: "/assets/Jash-Garach-Resume.pdf",
} as const;

export const socials = [
  { label: "GitHub", handle: "garachjash98", href: "https://github.com/garachjash98" },
  {
    label: "LinkedIn",
    handle: "jash-garach",
    href: "https://www.linkedin.com/in/jash-garach-086759131",
  },
  { label: "YouTube", handle: "@JASHGARACH", href: "https://www.youtube.com/@JASHGARACH" },
  {
    label: "Instagram",
    handle: "@jashgarach.drives",
    href: "https://www.instagram.com/jashgarach.drives/",
  },
] as const;

export const nav = [
  { id: "work", label: "Work" },
  { id: "product", label: "Product" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "practice", label: "AI practice" },
  { id: "contact", label: "Contact" },
] as const;

export const facts = [
  { label: "Experience", value: "5+ years", note: "in mobile, since 2021" },
  { label: "Platforms", value: "Android · Flutter", note: "Kotlin, Java, Dart" },
  { label: "Currently", value: "Fin Infocom × Grafterr", note: "Product Manager & Developer" },
  { label: "Based in", value: "Hyderabad", note: "India" },
] as const;

export const about = {
  title: "I enjoy turning complexity into clarity.",
  paragraphs: [
    "I started as an Android developer in Surat in 2021, writing Kotlin and Java for consumer apps — messaging and custom keyboard products among them. Two years in I was leading the Android team: planning features, reviewing code and mentoring junior developers while still shipping my own share of the work.",
    "In 2024 I moved to Hyderabad to join Fin Infocom × Grafterr, where the apps run restaurants. Point-of-sale, self-checkout kiosks, kitchen displays and delivery tools get used under pressure, on shared hardware, with printers and payment terminals attached. That work pulled me into Flutter alongside native Android.",
    "Today I am also the product manager for that suite, responsible for each app from the first conversation about a problem through to release and what we learn afterwards. Having built these apps myself, I know what a request really costs, and I can talk it through with a restaurant team and an engineering team in the same afternoon.",
    "Outside of work I build my own apps and publish them on Google Play: a photo gallery with an encrypted vault, a notes app, a budget and EMI tracker, a billing and stock tool for small shops. They are where I try architecture ideas end to end, and they keep me honest about what it takes to maintain something after launch.",
  ],
  principles: [
    {
      title: "Structure first",
      body: "MVVM and Clean Architecture are not ceremony. Clear boundaries between data, logic and UI are what make an app cheap to change a year later.",
    },
    {
      title: "Edge cases are the product",
      body: "Offline states, flaky printers, half-finished payments. I spend time where apps actually break, because that is what users remember.",
    },
    {
      title: "Calm delivery",
      body: "Small, reviewable changes, honest estimates and debugging before guessing. Teams ship with more confidence when the process is quiet.",
    },
  ],
  traits: ["Punctual", "Accountable", "Honest", "Collaborative"],
  education: "B.Tech (CE)",
} as const;

/** End-to-end product ownership, in the order the work actually happens. */
export const product = {
  title: "One owner, from the first question to the live release.",
  lead: "As Product Manager at Fin Infocom × Grafterr I handle the hospitality suite end to end. I come to it from engineering, so scope, trade-offs and timelines are grounded in how the apps are really built.",
  stages: [
    {
      title: "Discover",
      body: "Start with the problem: how a counter, a kitchen or a driver works today, and where the current flow slows them down.",
    },
    {
      title: "Define",
      body: "Turn that into a clear scope, with user stories, acceptance criteria and the edge cases written down before anyone opens an editor.",
    },
    {
      title: "Prioritize",
      body: "Keep one roadmap and one backlog across the apps, weighing user value against effort, and say plainly what is not being done yet.",
    },
    {
      title: "Build",
      body: "Stay close to design, engineering and QA through delivery. I can read the code, so questions get answered quickly and trade-offs are honest.",
    },
    {
      title: "Launch",
      body: "Check the release against its acceptance criteria on real devices, then see it through the stores with notes people can understand.",
    },
    {
      title: "Learn",
      body: "Listen to feedback, crashes and support questions after launch, and feed what they show back into the next round of priorities.",
    },
  ],
} as const;

export const skills = [
  {
    group: "Product management",
    note: "Taking a product from a problem worth solving to a release people rely on.",
    items: [
      "Product discovery",
      "Roadmapping",
      "Backlog prioritization",
      "User stories & acceptance criteria",
      "Release planning",
      "Stakeholder communication",
      "Acceptance testing",
    ],
  },
  {
    group: "Mobile development",
    note: "Native Android and cross-platform Flutter, for phones, tablets, foldables and kiosks.",
    items: ["Kotlin", "Java", "Flutter", "Dart", "Android SDK", "Jetpack Compose", "Material Design 3"],
  },
  {
    group: "Architecture",
    note: "Patterns that keep large apps testable and predictable.",
    items: [
      "MVVM",
      "MVI",
      "Clean Architecture",
      "SOLID",
      "Coroutines & Flow",
      "Hilt / Dagger 2",
      "Koin",
      "Bloc & Provider",
    ],
  },
  {
    group: "Backend & integration",
    note: "Data, networking and the hardware that point-of-sale apps depend on.",
    items: [
      "Firebase",
      "REST APIs",
      "Retrofit",
      "GraphQL",
      "Room",
      "Realm",
      "SQLite",
      "WorkManager",
      "Payment gateways",
      "Bluetooth & thermal printers",
    ],
  },
  {
    group: "AI & development tools",
    note: "Assistants and automation wired into everyday engineering.",
    items: [
      "Claude",
      "Figma MCP",
      "Firebase MCP",
      "AI-assisted development",
      "Git & GitHub",
      "CI/CD pipelines",
      "JUnit & Mockito",
    ],
  },
] as const;

export const experience = [
  {
    company: "Fin Infocom × Grafterr",
    location: "Hyderabad",
    period: "Sep 2024 — Present",
    summary:
      "Hospitality technology: point-of-sale, self-checkout, kitchen display, order-status and delivery apps used by restaurant teams.",
    stack: ["Flutter", "Dart", "Kotlin", "Android", "POS & kiosk hardware"],
    roles: [
      {
        title: "Product Manager",
        period: "Current",
        points: [
          "Manage the hospitality product suite end to end, from discovery and scope through delivery, release and follow-up.",
          "Own the roadmap and backlog, turning restaurant needs into clear requirements and priorities.",
          "Connect stakeholders, design, engineering and QA, using hands-on Android and Flutter experience to keep scope realistic.",
        ],
      },
      {
        title: "Android / Flutter Developer",
        period: "Jan 2026 — Present",
        points: [
          "Develop and maintain Android and Flutter applications with a focus on performance and quality.",
          "Work across teams to design, test, debug and deliver new mobile features.",
        ],
      },
      {
        title: "Android Developer",
        period: "Sep 2024 — Dec 2025",
        points: [
          "Built and maintained Android applications, following established practices for structure and reliability.",
          "Shipped features with cross-functional teams and strengthened existing functionality through debugging.",
        ],
      },
    ],
  },
  {
    company: "Grow Solutions",
    location: "Surat",
    period: "Jun 2021 — Jul 2024",
    summary: "Consumer Android products, growing from individual contributor to team lead.",
    stack: ["Android", "Kotlin", "Java"],
    roles: [
      {
        title: "Android Developer, Team Lead",
        period: "Jun 2023 — Jul 2024",
        points: [
          "Led Android delivery, mentoring junior developers and keeping work aligned with timelines.",
          "Supported problem solving, feature planning and day-to-day execution for mobile releases.",
        ],
      },
      {
        title: "Android Developer",
        period: "Jun 2021 — May 2023",
        points: [
          "Built Android applications with consistent coding standards, disciplined debugging and ongoing performance work.",
          "Collaborated with designers and developers on intuitive interfaces and the adoption of new technologies.",
        ],
      },
    ],
  },
] as const;

export const practice = {
  title: "AI is part of how I build, not a replacement for knowing how.",
  lead: "I use AI tools where they remove friction and keep the engineering judgment for myself. These are the workflows that have earned a permanent place.",
  items: [
    {
      title: "AI-assisted coding",
      body: "Claude is in my daily loop for scaffolding, refactors, test cases and second-opinion reviews. Its output is a draft: I read it, run it and own what gets committed.",
    },
    {
      title: "Figma to Flutter",
      body: "With the Figma MCP, design frames reach the editor as structured context — layout, spacing, tokens — so screens are translated into widgets rather than re-measured by hand.",
    },
    {
      title: "MCP integrations",
      body: "Figma MCP and Firebase MCP connect the assistant to the real project: design files, backend configuration and data. It works from facts instead of guesses.",
    },
    {
      title: "Development automation",
      body: "Builds, checks, release chores and publishing go into scripts and CI pipelines, so repetitive work happens the same way every time.",
    },
  ],
  watching: ["On-device models for Android", "Agentic developer tooling", "The MCP ecosystem"],
} as const;

export const creator = {
  line: "Products by day. On the road by weekend.",
  body: "Away from the editor I make videos about drives, travel and road trips across India, for YouTube and Instagram.",
  channels: [
    {
      label: "Instagram",
      handle: "@jashgarach.drives",
      about: "Drives, travel and road trip reels",
      href: "https://www.instagram.com/jashgarach.drives/",
    },
    {
      label: "YouTube",
      handle: "@JASHGARACH",
      about: "Drives, road trips and travel shorts",
      href: "https://www.youtube.com/@JASHGARACH",
    },
  ],
} as const;
