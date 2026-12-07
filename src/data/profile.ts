import { projectImage } from './project-images';

/* ------------------------------------------------------------------ */
/*  Identity                                                           */
/* ------------------------------------------------------------------ */

export const profile = {
  name: 'Lois Okereke',
  role: 'Frontend Engineer',
  discipline: 'Web & Mobile',
  location: 'Lagos, Nigeria',
  timezone: 'WAT (UTC+1)',
  currentCompany: 'Lagetronix',
  yearsExperience: '4+',
  email: 'okerekelois2@gmail.com',
  phone: '+234 912 083 8407',
  phoneHref: 'tel:+2349120838407',
  resume: '/loiscv.pdf',
  /** Filename the browser saves the CV as. */
  resumeFileName: 'loiscv.pdf',
  available: true,
  headline: 'I build fast, accessible interfaces for the web and mobile.',
  summary:
    'Frontend engineer with 4+ years shipping production web and mobile products for SaaS, fintech and B2B teams. I work across React, Next.js, TypeScript and React Native, with a focus on component architecture, data-heavy UIs and measurable performance, and I use AI tooling deliberately to ship faster without lowering the bar.',
};

export const socials = [
  { label: 'GitHub', handle: 'Lois39', href: 'https://github.com/Lois39' },
  { label: 'LinkedIn', handle: 'loisokereke', href: 'https://www.linkedin.com/in/loisokereke' },
  { label: 'Email', handle: profile.email, href: `mailto:${profile.email}` },
];

/* ------------------------------------------------------------------ */
/*  Engineering                                                        */
/* ------------------------------------------------------------------ */

export const impact = [
  { value: '35%', label: 'faster load time', context: 'React 16 → Next.js App Router migration' },
  { value: '40%', label: 'faster feature delivery', context: 'Shared component library in Storybook' },
  { value: '60%', label: 'faster list rendering', context: 'Virtualised data tables' },
  { value: '74 → 95', label: 'Lighthouse score', context: 'Performance & accessibility pass' },
];

export const principles = [
  {
    title: 'Components are contracts',
    body: 'Typed props, predictable state and clear boundaries. A good component library makes the next ten features cheaper.',
  },
  {
    title: 'Performance is a feature',
    body: 'I measure before I optimise: bundle size, render cost and network waterfalls. Then I fix the parts users actually feel.',
  },
  {
    title: 'Accessible by default',
    body: 'Semantic markup, keyboard support and sensible contrast from the first commit, not bolted on before launch.',
  },
  {
    title: 'AI speeds me up, it doesn’t decide for me',
    body: 'I use AI agents to scaffold, refactor and test faster. Architecture, review and the final call stay with me, and every generated line is read before it ships.',
  },
  {
    title: 'One codebase, many screens',
    body: 'Shared logic and design tokens across web and React Native, so product behaves the same in the browser and in your pocket.',
  },
];

export const stack = [
  { area: 'Languages', items: ['TypeScript', 'JavaScript', 'HTML', 'CSS'] },
  { area: 'Web', items: ['React', 'Next.js', 'Astro', 'Tailwind CSS', 'SCSS', 'MUI', 'Headless UI'] },
  { area: 'Mobile', items: ['React Native', 'Expo', 'PWA'] },
  { area: 'State', items: ['Zustand', 'Jotai', 'Effector'] },
  { area: 'Data', items: ['TanStack Query', 'Apollo Client', 'REST', 'GraphQL', 'WebSockets'] },
  { area: 'Visualisation', items: ['Recharts', 'ECharts'] },
  { area: 'Performance', items: ['SSR / SSG', 'Code splitting', 'Caching', 'Virtualisation', 'a11y'] },
  { area: 'Backend', items: ['Node.js', 'NestJS', 'Express', 'Prisma', 'Supabase', 'PostgreSQL'] },
  { area: 'AI tooling', items: ['Claude Code', 'Cline', 'v0', 'Prompt-driven testing', 'LLM APIs'] },
  { area: 'Tooling', items: ['Storybook', 'Git', 'GitHub', 'Vercel', 'CI/CD', 'Jira'] },
];

/* ------------------------------------------------------------------ */
/*  AI-assisted workflow                                               */
/* ------------------------------------------------------------------ */

/** Where AI fits in the delivery loop, and where it explicitly does not. */
export const aiWorkflow = [
  {
    stage: 'Plan',
    ai: 'Explore an unfamiliar codebase, map dependencies and draft an implementation plan.',
    me: 'Choose the approach, cut scope and agree trade-offs with the team.',
  },
  {
    stage: 'Build',
    ai: 'Scaffold components, types, API clients and repetitive boilerplate.',
    me: 'Own the architecture, state model and every interface boundary.',
  },
  {
    stage: 'Verify',
    ai: 'Generate test cases and edge cases, and run a first-pass review.',
    me: 'Read every diff, test on real devices and decide what ships.',
  },
  {
    stage: 'Document',
    ai: 'Draft READMEs, PR descriptions and migration notes from the code.',
    me: 'Edit for accuracy, so the docs say what the code actually does.',
  },
];

/* ------------------------------------------------------------------ */
/*  Experience                                                         */
/* ------------------------------------------------------------------ */

export const experience = [
  {
    title: 'Frontend Developer',
    company: 'Optisoft',
    type: 'Full-time',
    location: 'Lagos, NG',
    period: 'Feb 2026 — Aug 2026',
    summary:
      'Built scalable product features alongside UI/UX designers and senior engineers, with a focus on reusable UI and engineering best practices.',
    highlights: [
      'Collaborated with UI/UX designers to build scalable React and Next.js features',
      'Worked with senior developers on code reviews and frontend architecture decisions',
      'Built reusable UI components following engineering best practices from senior team members',
    ],
    stack: ['React', 'Next.js', 'TypeScript'],
  },
  {
    title: 'Frontend Engineer',
    company: 'Lagetronix',
    type: 'Contract',
    location: 'Lagos, NG',
    period: 'Apr 2025 — Dec 2026',
    summary:
      'Designed and delivered a data-heavy dashboard product, focusing on architecture, API integration and render performance.',
    highlights: [
      'Designed a modular dashboard architecture in React and TypeScript',
      'Integrated REST and GraphQL APIs with optimised caching and error handling',
      'Implemented data virtualisation with React Window, improving render speed by 60%',
    ],
    stack: ['React', 'TypeScript', 'GraphQL', 'React Window'],
  },
  {
    title: 'Frontend Developer',
    company: 'LexJon Technologies',
    type: 'Contract',
    location: 'Lagos, NG',
    period: 'Nov 2024 — Jan 2025',
    summary:
      'Led a major framework migration and built the shared component foundation behind the product’s real-time dashboards.',
    highlights: [
      'Led migration from React 16 to Next.js 13 App Router, improving load time by 35%',
      'Built a modular, reusable component library with Storybook, increasing dev speed by 40%',
      'Implemented real-time dashboards using WebSockets and React Query',
    ],
    stack: ['Next.js', 'Storybook', 'React Query', 'WebSockets'],
  },
  {
    title: 'Frontend Developer',
    company: 'Pro-Ice Ltd',
    type: 'Part-time',
    location: 'Lagos, NG',
    period: 'Apr 2024 — Present',
    summary:
      'Modernised a legacy codebase and raised the quality bar for performance and accessibility across the product.',
    highlights: [
      'Rewrote legacy class components as modern functional components with hooks',
      'Integrated GraphQL services using Apollo Client for faster, more stable data fetching',
      'Improved performance and accessibility, lifting the Lighthouse score from 74 to 95',
    ],
    stack: ['React', 'Apollo Client', 'GraphQL'],
  },
];

export const education = [
  {
    title: 'Frontend Engineering Course Certificate',
    school: 'Coursera',
    period: '2021 — 2024',
    summary:
      'Structured coursework in modern frontend engineering: HTML, CSS, JavaScript, React, TypeScript and production best practices.',
  },
];

/* ------------------------------------------------------------------ */
/*  Work                                                               */
/* ------------------------------------------------------------------ */

export type ProjectKind = 'product' | 'mobile' | 'client' | 'concept';

export interface Project {
  slug: string;
  kind: ProjectKind;
  title: string;
  /** One line, shown under the title. */
  tagline: string;
  year: string;
  summary: string;
  stack: string[];
  /** Concrete engineering details, shown on product and mobile case studies. */
  highlights?: string[];
  image?: string;
  url?: string;
  /** Direct download of an installable Android build (APK). */
  android?: string;
  /** Public source. Leave undefined until the repository is published. */
  repo?: string;
  /**
   * For work that isn't public yet. Shown as a badge, and replaces the links:
   * a project with a status never renders Live/Source links.
   */
  status?: { label: string; note: string };
  featured?: boolean;
}

/*
 * TODO(Lois): once each repository is public, set `repo` to its GitHub URL
 * (and `url` if it is deployed). Cards render the links automatically.
 */
export const projects: Project[] = [
  /* ---------------- Products I've built ---------------- */
  {
    slug: 'traview',
    kind: 'product',
    title: 'Traview',
    tagline: 'Operations platform for travel agencies',
    year: '2026',
    summary:
      'Multi-tenant SaaS that runs a travel agency’s customers, enquiries, quotations, flight, visa and tour bookings, finances and team in one system. A Control Centre turns every booking’s health into a prioritised worklist with owners, due dates and money at risk.',
    stack: ['React 19', 'TypeScript', 'NestJS', 'Prisma', 'PostgreSQL', 'TanStack Query'],
    highlights: [
      'Tenant context built from the membership record, never from client input, and every query scoped by agency',
      'Booking-health rules written as pure functions over a snapshot, unit tested without a database',
      'Decimal multi-currency money with an append-only double-entry journal enforced by Postgres triggers',
    ],
    image: projectImage('traview'),
    status: {
      label: 'Startup · MVP in progress',
      note: 'I’m building Traview as a product. The MVP is in active development, so there’s no public link yet. A walkthrough is available on request.',
    },
    featured: true,
  },
  {
    slug: 'postflow',
    kind: 'product',
    title: 'PostFlow',
    tagline: 'One idea, voice-matched posts for every platform',
    year: '2026',
    summary:
      'AI content tool for solo creators. It learns a creator’s voice from their own posts, drafts each idea for LinkedIn, X, Instagram and Facebook, then schedules, publishes and helps answer the comments.',
    stack: ['Next.js 16', 'TypeScript', 'Supabase', 'PostgreSQL', 'Zod', 'LLM APIs'],
    highlights: [
      'Publish queue claims jobs with FOR UPDATE SKIP LOCKED, so a post can never go out twice',
      'Row-Level Security on every user table, with platform tokens encrypted at rest (AES-256-GCM)',
      'Swappable AI providers behind one interface, every response validated with Zod, plus prompt-injection screening',
    ],
    image: projectImage('postflow'),
    url: 'https://postflow-teal.vercel.app/',
    featured: true,
  },
  {
    slug: 'lynn',
    kind: 'product',
    title: 'Lynn',
    tagline: 'AI opportunity agent for freelancers',
    year: '2026',
    summary:
      'Searches the open web for paid work that fits a freelancer’s or creator’s profile, publishes only leads it can verify against the source page, explains every match score and drafts the outreach.',
    stack: ['Next.js 16', 'TypeScript', 'Express 5', 'Prisma', 'LLM APIs', 'Tailwind CSS'],
    highlights: [
      'Citation gate: every AI-extracted lead must quote its source, verified against the fetched page',
      'Explainable scoring, with the “why you match” copy generated from the same numbers as the score',
      'Rotating refresh tokens with reuse detection, encrypted provider tokens and 295 backend tests',
    ],
    image: projectImage('lynn'),
  },
  {
    slug: 'tuelly',
    kind: 'product',
    title: 'Tuelly',
    tagline: 'Curated social commerce, built mobile-first',
    year: '2026',
    summary:
      'Installable shopping PWA where people shop by aesthetic: curated capsules priced below the sum of their parts, and lookbooks with products pinned onto the photo. Sellers get their own studio.',
    stack: ['Next.js 16', 'React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'Paystack'],
    highlights: [
      'Prices recomputed on the server at checkout and webhooks verified with HMAC, so the client is never trusted',
      'Server Actions authorised at three layers, down to ownership of each record',
      'Hand-written service worker that never caches API or RSC payloads',
    ],
    image: projectImage('tuelly'),
    url: 'https://tuelly.vercel.app/',
  },
  {
    slug: 'school-flow',
    kind: 'product',
    title: 'School Flow',
    tagline: 'School management dashboard',
    year: '2025',
    summary:
      'School management system with role-based dashboards for administrators and students, course tracking and administrative tooling.',
    stack: ['Next.js', 'Prisma', 'Tailwind CSS'],
    image: projectImage('school-flow'),
    url: 'https://school-flow-ochre.vercel.app/',
  },

  /* ---------------- Mobile ---------------- */
  {
    slug: 'mobilepoint',
    kind: 'mobile',
    title: 'MobilePoint',
    tagline: 'Goal-based savings for iOS and Android',
    year: '2026',
    summary:
      'Savings app where people set goals, add funds, withdraw and track progress, with optional auto-save and locks that block withdrawals until a goal’s deadline. Includes story-style onboarding, a four-step sign-up and PIN login.',
    stack: ['React Native', 'Expo', 'TypeScript', 'Expo Router', 'Reanimated'],
    highlights: [
      'Typed file-based routing, with auth replaced out of the history so the back gesture can never return to login',
      'Spring-animated progress and PIN-error feedback running on the UI thread with Reanimated',
      'Design tokens and typed mock data shared across every screen, ready to swap for a real API',
    ],
    image: projectImage('mobilepoint'),
    repo: 'https://github.com/Lois39/Mobilepoint',
    featured: true,
  },
  {
    slug: 'kora',
    kind: 'mobile',
    title: 'Kora',
    tagline: 'Futuristic fashion and beauty storefront',
    year: '2026',
    summary:
      'Shopping app for a futuristic fashion and beauty label: curated catalogue with filters and search, variant-aware product pages, a persistent bag, a three-step checkout with Pay in 4, and order tracking. Runs on iOS, Android and the web from one codebase.',
    stack: ['React Native', 'Expo', 'TypeScript', 'TanStack Query', 'Zustand', 'Reanimated'],
    highlights: [
      'Server data through TanStack Query over a typed mock API with simulated latency and failures; device data in versioned, persisted Zustand stores',
      'Money stored as integer cents, with cart, shipping and checkout rules written as pure functions',
      'Native slide transitions on phones and Reanimated page transitions on the web, sharing one timing curve',
      '70 unit and component tests, covering Luhn card checks, US phone and ZIP validation and cart edge cases',
    ],
    image: projectImage('kora'),
    url: 'https://kora-mobile.expo.app',
    // Always serves the APK attached to the newest release, so a new build needs no code change.
    android: 'https://github.com/Lois39/kora-mobile/releases/latest/download/kora.apk',
    repo: 'https://github.com/Lois39/kora-mobile',
  },

  /* ---------------- Client websites ---------------- */
  {
    slug: 'koinsave',
    kind: 'client',
    title: 'KoinSave',
    tagline: 'Fintech · Savings & investment',
    year: '2025',
    summary: 'Marketing site and product pages for a savings and investment platform.',
    image: projectImage('koinsave'),
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    url: 'https://koinsave.co/',
  },
  {
    slug: 'saltech',
    kind: 'client',
    title: 'Saltech AI Academy',
    tagline: 'EdTech · AI courses',
    year: '2025',
    summary: 'Learning platform for AI courses with CMS-driven content and student progress.',
    image: projectImage('saltech'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://www.saltechaiacademy.com/',
  },
  {
    slug: 'sand-express',
    kind: 'client',
    title: 'Sand Express',
    tagline: 'Logistics · Booking & tracking',
    year: '2025',
    summary: 'Logistics website with shipment tracking and a streamlined booking flow.',
    image: projectImage('sand-express'),
    stack: ['React', 'Vite', 'Tailwind CSS'],
    url: 'https://www.sandexpress.net/',
  },
  {
    slug: 'suitroh',
    kind: 'client',
    title: 'Suitroh',
    tagline: 'B2B · Corporate website',
    year: '2024',
    summary: 'Corporate website with considered motion and service showcases for business clients.',
    image: projectImage('suitroh'),
    stack: ['React', 'TypeScript', 'Tailwind CSS'],
    url: 'https://www.suitroh.com/',
  },
  {
    slug: 'luchis-kitchen',
    kind: 'client',
    title: "Luchi's Kitchen",
    tagline: 'Hospitality · Catering',
    year: '2025',
    summary: 'Catering business site with menu showcases and enquiry flows.',
    image: projectImage('luchis-kitchen'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://www.luchisonkitchen.com/',
  },
  {
    slug: 'build-ark',
    kind: 'client',
    title: 'Build Ark',
    tagline: 'Construction · Portfolio site',
    year: '2024',
    summary: 'Site for a construction and architecture firm with project portfolios and services.',
    image: projectImage('build-ark'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://build-ark.vercel.app/',
  },

  /* ---------------- Design concepts ---------------- */
  {
    slug: 'sinomart',
    kind: 'concept',
    title: 'SinoMart Redesign',
    tagline: 'Supermarket e-commerce redesign',
    year: '2026',
    summary:
      'A redesign of a Lagos supermarket’s online store: department navigation, a live flash sale countdown, click-and-collect pickup at Lekki and Ota, and an admin panel behind the storefront.',
    image: projectImage('sinomart'),
    stack: ['Next.js', 'TypeScript', 'Tailwind CSS'],
    url: 'https://sinomart-redesign.vercel.app/',
  },
  {
    slug: 'crowns-estate',
    kind: 'concept',
    title: 'Crowns Estate',
    tagline: 'Real estate listings',
    year: '2024',
    summary: 'Property discovery with listings and agent profiles.',
    image: projectImage('crowns-estate'),
    stack: ['React', 'Supabase'],
    url: 'https://crowns-estate.netlify.app/',
  },
  {
    slug: 'chic-collective',
    kind: 'concept',
    title: 'Chic Collective',
    tagline: 'Fashion e-commerce',
    year: '2024',
    summary: 'Storefront with faceted filtering and Stripe checkout.',
    image: projectImage('chic-collective'),
    stack: ['React', 'Stripe'],
    url: 'https://chic-collective-fashion-brand.netlify.app/',
  },
  {
    slug: 'planora',
    kind: 'concept',
    title: 'Planora',
    tagline: 'SaaS landing page',
    year: '2024',
    summary: 'Conversion-focused landing page for a planning product.',
    image: projectImage('planora'),
    stack: ['Next.js', 'Tailwind CSS'],
    url: 'https://planoraapp.netlify.app/',
  },
  {
    slug: 'lovie-five',
    kind: 'concept',
    title: 'Lovie Five',
    tagline: 'Product storefront',
    year: '2024',
    summary: 'Product-led storefront focused on presentation and checkout.',
    image: projectImage('lovie-five'),
    stack: ['React', 'Framer Motion'],
    url: 'https://lovie-five.vercel.app/',
  },
];

export const projectsByKind = (kind: ProjectKind) => projects.filter((p) => p.kind === kind);

/* ------------------------------------------------------------------ */
/*  Testimonials                                                       */
/* ------------------------------------------------------------------ */

export const testimonials = [
  {
    name: 'Adekunle Bamidele',
    role: 'CEO',
    company: 'Pro-Ice Limited',
    quote:
      'Lois delivered exceptional work on our e-commerce platform. Her attention to detail and technical expertise exceeded our expectations. The project was completed ahead of schedule with outstanding quality.',
  },
  {
    name: 'MD Ahmed Olusegun',
    role: 'Product Manager',
    company: 'Client',
    quote:
      'Working with Lois was a game-changer for our website project. Her React skills combined with solid development capabilities made our website both beautiful and functional.',
  },
];
