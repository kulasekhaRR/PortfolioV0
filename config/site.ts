/* ============================================================================
 * SITE CONFIG — Edit everything about your company here, in one place.
 * Search for "TODO" to find the values you should replace with real details.
 * ==========================================================================*/

export const site = {
  // ── Brand ────────────────────────────────────────────────────────────────
  name: "Expresso Solutions", // TODO: your company name (placeholder — change later)
  shortName: "Expresso", // used in the logo mark (shows first 2 letters: "Ex")
  tagline: "We build websites & apps that grow your business",
  description:
    "Expresso Solutions is a digital studio building fast, modern websites and apps — from design and development to SEO, hosting and ongoing maintenance.",

  // ── Contact ──────────────────────────────────────────────────────────────
  email: "kulasekharyadav20@gmail.com",
  phone: "+91 8520077596", // TODO: your phone
  phoneHref: "tel:+918520077596", // digits only, no spaces
  location: "India (Remote-first)", // TODO: your city/region
  availability: "Mon – Sat, 10:00 – 19:00 IST",

  // ── Social links (use "#" to hide the icon) ────────────────────────────────
  social: {
    linkedin: "#", // TODO: https://linkedin.com/company/...
    github: "https://github.com/kulasekhaRR",
    twitter: "#", // TODO: https://x.com/...
    instagram: "#", // TODO
  },

  // ── Marketing numbers shown on the site (adjust as you grow) ───────────────
  stats: [
    { label: "Projects delivered", value: "20+" },
    { label: "Avg. Lighthouse score", value: "98/100" },
    { label: "Client satisfaction", value: "100%" },
    { label: "Avg. delivery time", value: "2–4 wks" },
  ],
};

// ── Services ─────────────────────────────────────────────────────────────────
export type Service = {
  slug: string;
  title: string;
  short: string;
  description: string;
  icon: string; // lucide-react icon name
  features: string[];
};

export const services: Service[] = [
  {
    slug: "web-development",
    title: "Web Development",
    short: "Fast, scalable websites & web apps built with modern frameworks.",
    description:
      "From marketing sites to complex dashboards, we build performant, accessible and SEO-ready web experiences using the latest stack.",
    icon: "Code2",
    features: [
      "Marketing & landing pages",
      "Web apps & dashboards",
      "E-commerce storefronts",
      "API & third-party integrations",
    ],
  },
  {
    slug: "web-design",
    title: "Web Design",
    short: "Clean, conversion-focused UI/UX that reflects your brand.",
    description:
      "We design interfaces that look great and convert — wireframes, design systems and pixel-perfect responsive layouts.",
    icon: "PenTool",
    features: [
      "UI/UX design",
      "Design systems",
      "Responsive layouts",
      "Prototyping in Figma",
    ],
  },
  {
    slug: "app-development",
    title: "App Development",
    short: "Cross-platform mobile apps for iOS and Android.",
    description:
      "We build reliable mobile apps with a single codebase so you ship to both stores faster and cheaper.",
    icon: "Smartphone",
    features: [
      "iOS & Android apps",
      "Cross-platform (React Native / Flutter)",
      "App store deployment",
      "Push notifications & auth",
    ],
  },
  {
    slug: "app-design",
    title: "App Design",
    short: "Intuitive mobile experiences designed to delight users.",
    description:
      "Mobile-first product design — user flows, interaction design and polished visuals crafted for small screens.",
    icon: "Layout",
    features: [
      "Mobile UI/UX",
      "User flows & journeys",
      "Interaction & motion",
      "Design handoff",
    ],
  },
  {
    slug: "seo-optimization",
    title: "SEO Optimization",
    short: "Rank higher and get found by the customers who matter.",
    description:
      "Technical SEO, on-page optimization and performance tuning so search engines — and people — love your site.",
    icon: "TrendingUp",
    features: [
      "Technical & on-page SEO",
      "Core Web Vitals tuning",
      "Keyword & content strategy",
      "Analytics & reporting",
    ],
  },
  {
    slug: "hosting",
    title: "Hosting & Deployment",
    short: "Reliable, secure hosting with global performance.",
    description:
      "We set up fast, secure hosting with CI/CD, SSL, backups and a global CDN so your site is always up and lightning quick.",
    icon: "Server",
    features: [
      "Cloud & edge hosting",
      "CI/CD pipelines",
      "SSL, domains & DNS",
      "CDN & backups",
    ],
  },
  {
    slug: "web-maintenance",
    title: "Web Maintenance",
    short: "Ongoing updates, monitoring and support that keep you running.",
    description:
      "Keep your site secure, updated and fast with proactive monitoring, content updates and priority support.",
    icon: "Wrench",
    features: [
      "Security & dependency updates",
      "Uptime monitoring",
      "Content & feature updates",
      "Priority bug fixes",
    ],
  },
];

// ── Technologies we work with ─────────────────────────────────────────────────
export const techStack: { category: string; items: string[] }[] = [
  {
    category: "Frontend",
    items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vue", "HTML5 / CSS3"],
  },
  {
    category: "Backend",
    items: ["Node.js", "Express", "Python", "FastAPI", "REST", "GraphQL"],
  },
  {
    category: "Mobile",
    items: ["React Native", "Flutter", "Expo"],
  },
  {
    category: "Database",
    items: ["PostgreSQL", "MySQL", "MongoDB", "Firebase", "Supabase"],
  },
  {
    category: "Cloud & DevOps",
    items: ["Vercel", "AWS", "Docker", "GitHub Actions", "Cloudflare"],
  },
  {
    category: "Design & CMS",
    items: ["Figma", "WordPress", "Sanity", "Contentful", "Shopify"],
  },
];

// ── Types of websites we build (shows range/versatility) ──────────────────────
export const websiteTypes: string[] = [
  "Business & corporate websites",
  "Landing & marketing pages",
  "E-commerce stores",
  "SaaS platforms & dashboards",
  "Portfolios & personal brands",
  "Blogs & content sites",
  "Booking & appointment systems",
  "Web applications",
  "Progressive Web Apps (PWA)",
  "Mobile apps (iOS & Android)",
];

// ── Why choose us ─────────────────────────────────────────────────────────────
export const whyChooseUs: { title: string; description: string; icon: string }[] = [
  {
    title: "Blazing-fast performance",
    description:
      "Every site is optimized for speed and Core Web Vitals, so it loads instantly and ranks well.",
    icon: "Zap",
  },
  {
    title: "Pixel-perfect & responsive",
    description:
      "Looks and works flawlessly on mobile, tablet and desktop — no exceptions.",
    icon: "Smartphone",
  },
  {
    title: "Transparent pricing",
    description:
      "Clear scopes and honest quotes with no hidden fees. You always know what you're paying for.",
    icon: "BadgeCheck",
  },
  {
    title: "On-time delivery",
    description:
      "We commit to realistic timelines and hit them, with regular updates along the way.",
    icon: "Clock",
  },
  {
    title: "SEO & analytics built-in",
    description:
      "We bake in search-engine best practices and analytics from day one, not as an afterthought.",
    icon: "TrendingUp",
  },
  {
    title: "Ongoing support",
    description:
      "We don't disappear after launch — we're here for updates, fixes and growth.",
    icon: "HeartHandshake",
  },
];

// ── Our process ───────────────────────────────────────────────────────────────
export const process: { step: string; title: string; description: string }[] = [
  {
    step: "01",
    title: "Discover",
    description:
      "We learn about your business, goals and audience to define a clear scope.",
  },
  {
    step: "02",
    title: "Design",
    description:
      "We craft wireframes and visual designs, iterating with you until it's right.",
  },
  {
    step: "03",
    title: "Develop",
    description:
      "We build with clean, modern code — you get regular previews as it comes together.",
  },
  {
    step: "04",
    title: "Deliver & support",
    description:
      "We launch, monitor and support your product so it keeps performing.",
  },
];

// ── Testimonials (leave empty for now; add objects when you have them) ─────────
export type Testimonial = {
  quote: string;
  name: string;
  role: string;
  company: string;
};
export const testimonials: Testimonial[] = [
  // {
  //   quote: "They delivered a stunning site ahead of schedule.",
  //   name: "Jane Doe",
  //   role: "Founder",
  //   company: "Acme Inc.",
  // },
];

// ── Previous customers / logos (leave empty for now) ──────────────────────────
export const clients: { name: string; logo?: string }[] = [
  // { name: "Acme Inc." },
];

// ── FAQs ──────────────────────────────────────────────────────────────────────
export const faqs: { question: string; answer: string }[] = [
  {
    question: "How much does a website cost?",
    answer:
      "It depends on scope — a simple landing page is very different from a full web app. Share your requirements via the contact form and we'll send a clear, itemized quote with no hidden fees.",
  },
  {
    question: "How long does a project take?",
    answer:
      "Most marketing sites take 2–4 weeks; larger apps take longer. We agree on a timeline up front and give you regular progress updates.",
  },
  {
    question: "Do you work with clients remotely?",
    answer:
      "Yes. We're remote-first and work with clients anywhere. Everything is handled over calls, email and shared previews.",
  },
  {
    question: "Will my website work on mobile?",
    answer:
      "Absolutely. Every site we build is fully responsive and tested across mobile, tablet and desktop.",
  },
  {
    question: "Do you provide ongoing maintenance?",
    answer:
      "Yes — we offer maintenance plans covering updates, security, monitoring and content changes so your site stays fast and secure.",
  },
  {
    question: "Can you improve my existing website?",
    answer:
      "Definitely. We can redesign, optimize or add features to an existing site, or improve its speed and SEO.",
  },
];

// ── Blog posts (simple, file-based; add entries here) ─────────────────────────
export type BlogPost = {
  slug: string;
  title: string;
  excerpt: string;
  date: string; // ISO date
  readingTime: string;
  category: string;
  content: string[]; // paragraphs
};

export const blogPosts: BlogPost[] = [
  {
    slug: "how-we-work",
    title: "How We Work: From First Call to Launch",
    excerpt:
      "A behind-the-scenes look at our four-step process and how we keep projects on time and on budget.",
    date: "2026-06-15",
    readingTime: "4 min read",
    category: "Process",
    content: [
      "Great software isn't an accident — it's the result of a clear, repeatable process. At Expresso Solutions, every project moves through four phases: Discover, Design, Develop, and Deliver.",
      "In Discover, we sit down with you to understand your business, your audience and what success looks like. This is where we define scope, so there are no surprises later.",
      "In Design, we translate that understanding into wireframes and visual designs. You review and iterate with us until the direction feels right.",
      "In Develop, we bring the designs to life with clean, modern, well-tested code. You get regular previews so you're never in the dark.",
      "Finally, in Deliver, we launch, set up monitoring, and support you as you grow. Our relationship doesn't end at launch — it's just getting started.",
    ],
  },
  {
    slug: "why-website-speed-matters",
    title: "Why Website Speed Matters More Than You Think",
    excerpt:
      "Speed affects rankings, conversions and revenue. Here's why we obsess over performance.",
    date: "2026-06-22",
    readingTime: "5 min read",
    category: "Performance",
    content: [
      "A one-second delay in page load can reduce conversions by up to 7%. In a world of shrinking attention spans, speed isn't a nice-to-have — it's a business requirement.",
      "Search engines like Google use page speed and Core Web Vitals as ranking signals. A faster site literally ranks higher, bringing you more organic traffic for free.",
      "Speed also shapes perception. A fast, snappy site feels professional and trustworthy; a slow one feels broken, no matter how good it looks.",
      "That's why we build with modern frameworks, optimize images, use a global CDN, and measure everything. Our goal is a near-perfect Lighthouse score on every project.",
    ],
  },
  {
    slug: "industries-we-serve",
    title: "Industries We Serve — and How We Tailor to Each",
    excerpt:
      "From startups to local businesses, here's how we adapt our approach to different industries.",
    date: "2026-06-29",
    readingTime: "3 min read",
    category: "Industries",
    content: [
      "No two industries are the same, and neither are their websites. A restaurant needs menus and bookings; a SaaS startup needs a slick product page and dashboard; a local service business needs to be found on Google.",
      "For startups, we focus on speed-to-market and a strong first impression for investors and early users.",
      "For local businesses, we prioritize local SEO, fast mobile performance and easy ways for customers to get in touch or book.",
      "For e-commerce, we build fast, secure storefronts optimized for conversions and easy to manage.",
      "Whatever your industry, we start by understanding your customers — then build something that works for them.",
    ],
  },
];

/* ============================================================================
 * PAGE / SECTION COPY — all the headings & marketing text on the site.
 * Edit any wording here; components read from this object.
 * ==========================================================================*/
export const content = {
  // ── Home: hero ─────────────────────────────────────────────────────────────
  hero: {
    badge: "Digital studio for modern brands",
    // Headline is split so one part can be highlighted in the accent color:
    titleBefore: "We build ",
    titleHighlight: "websites & apps",
    titleAfter: " that grow your business",
    subtitle:
      "designs and develops fast, beautiful, responsive digital products — from landing pages to full web apps — with SEO, hosting and ongoing support baked in.",
    primaryCta: "Start your project",
    secondaryCta: "Explore services",
    typesLabel: "We build every kind of website & app",
  },

  // ── Home: section headers ────────────────────────────────────────────────
  services: {
    eyebrow: "What we do",
    title: "Services that cover the full journey",
    subtitle:
      "From the first sketch to launch and beyond — everything you need to build and grow online, under one roof.",
    viewAll: "View all services",
  },
  whyChooseUs: {
    eyebrow: "Why choose us",
    title: "Built to make you look good",
    subtitle:
      "We treat your project like our own — obsessing over speed, detail and results.",
  },
  techStack: {
    eyebrow: "Our toolbox",
    title: "Technologies we work with",
    subtitle:
      "We pick the right tool for the job from a battle-tested, modern stack — so your product is fast, secure and easy to grow.",
  },
  process: {
    eyebrow: "How we work",
    title: "A simple, transparent process",
    subtitle:
      "Four clear steps that keep your project on time, on budget and stress-free.",
  },
  testimonials: {
    eyebrow: "Testimonials",
    // Shown while there are no testimonials/clients yet:
    emptyTitle: "Trusted by great teams",
    emptySubtitle:
      "We're just getting started — your success story could be the first one featured here. Let's build something worth talking about.",
    // Shown once you add testimonials:
    filledTitle: "What our clients say",
    clientsLabel: "Companies we've worked with",
  },
  faq: {
    eyebrow: "FAQs",
    title: "Questions? We've got answers",
    subtitle:
      "Can't find what you're looking for? Reach out and we'll happily help.",
  },
  cta: {
    title: "Ready to build something great?",
    subtitle:
      "Tell us about your project and we'll get back to you within one business day with ideas and a clear quote.",
    primary: "Get a free quote",
    secondary: "Email us directly",
  },

  // ── About page ─────────────────────────────────────────────────────────────
  about: {
    eyebrow: "About us",
    // {name} is replaced with site.name automatically.
    title: "We're {name} — your digital partner",
    subtitle:
      "A remote-first studio of designers and developers helping businesses build a fast, modern online presence.",
    whoTitle: "Who we are",
    whoParagraphs: [
      "{name} is a digital studio that designs, builds and maintains websites and apps for businesses of every size. We combine clean design with modern engineering to ship products that are fast, reliable and easy to grow.",
      "Whether you need a simple landing page, an e-commerce store, a SaaS dashboard or a mobile app, we bring the same obsession with quality, performance and detail to every project.",
      "We work remotely with clients everywhere, communicate clearly, and treat your goals as our own. No jargon, no surprises — just great work delivered on time.",
    ],
    workWithUsCta: "Work with us",
    values: [
      {
        icon: "Target",
        title: "Our mission",
        text: "To make high-quality digital products accessible to every business, big or small, through honest work and modern technology.",
      },
      {
        icon: "Eye",
        title: "Our vision",
        text: "To be the go-to partner for businesses that want a fast, beautiful online presence that actually drives results.",
      },
      {
        icon: "Heart",
        title: "Our values",
        text: "Craftsmanship, transparency, and genuine care for our clients' success in everything we ship.",
      },
    ],
    differentTitle: "What makes us different",
  },

  // ── Services page ────────────────────────────────────────────────────────
  servicesPage: {
    eyebrow: "Our services",
    title: "Everything you need to build & grow online",
    subtitle:
      "One team for design, development, SEO, hosting and maintenance — so you never have to juggle multiple vendors.",
    versatilityEyebrow: "Versatility",
    versatilityTitle: "Any kind of website or app",
    versatilitySubtitle:
      "Whatever you have in mind, we can build it. Here are just some of the products we deliver.",
  },

  // ── Blog page ──────────────────────────────────────────────────────────────
  blogPage: {
    eyebrow: "Blog",
    title: "Ideas, guides & how we work",
    subtitle:
      "Practical thoughts on building fast websites, growing online, and the way we approach every project.",
    empty: "Posts are coming soon — check back shortly.",
  },

  // ── Contact page ─────────────────────────────────────────────────────────
  contactPage: {
    eyebrow: "Contact",
    title: "Let's build something together",
    subtitle:
      "Tell us about your project and we'll reply within one business day with ideas and a clear quote — no obligation.",
    getInTouchTitle: "Get in touch",
    getInTouchText:
      "Prefer to reach out directly? Use any of the channels below — we're happy to hear from you.",
    privacyNote:
      "We respect your privacy. Your details are only used to respond to your enquiry.",
    // Budget options shown in the form's dropdown:
    budgets: [
      "Not sure yet",
      "< ₹25,000",
      "₹25,000 – ₹75,000",
      "₹75,000 – ₹2,00,000",
      "₹2,00,000+",
    ],
  },
};
