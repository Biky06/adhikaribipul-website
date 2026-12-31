export interface ServiceItem {
  id: string;
  number: string;
  title: string;
  category: 'Engineering' | 'Design' | 'Creative' | 'Efficiency' | 'Entrepreneurship' | 'Strategy';
  shortDesc: string;
  fullDesc: string;
  idealFor: string;
  timeline: string;
  engagementModel: string;
  deliverables: string[];
  techStack: string[];
  accentColor: string;
}

export const servicesData: ServiceItem[] = [
  {
    id: 'web-dev',
    number: '01',
    title: 'Web Development',
    category: 'Engineering',
    shortDesc: 'Bespoke web applications built with Next.js, sub-second latency, and uncompromising code standards.',
    fullDesc:
      'Architecting modern, accessible, and ultra-fast web platforms using Next.js App Router, TypeScript, and Tailwind CSS. Every web application is engineered for search engine visibility, fluid transitions, and seamless responsiveness across every device.',
    idealFor: 'Startups, growing companies, and personal brands needing high-converting websites or full-stack web apps.',
    timeline: '2–5 weeks depending on scope',
    engagementModel: 'Fixed-scope sprint or WebCraft Studios full build',
    deliverables: [
      'Production Next.js & React Applications',
      'Headless CMS Integrations (Sanity, Strapi, Contentful)',
      'Sub-second Core Web Vitals & SEO Optimization',
      'Secure REST & GraphQL Data Pipelines',
    ],
    techStack: ['Next.js', 'TypeScript', 'Tailwind CSS', 'React', 'Node.js', 'PostgreSQL'],
    accentColor: '#3B82F6',
  },
  {
    id: 'software-dev',
    number: '02',
    title: 'Software Development',
    category: 'Engineering',
    shortDesc: 'Robust backend systems, modular microservices, internal tools, and custom business engines.',
    fullDesc:
      'Translating complex operational requirements into dependable software architectures. Creating scalable API backends, distributed workers, secure authentication mechanisms, and resilient data processing pipelines.',
    idealFor: 'Businesses automating core operations, building internal ERPs, or scaling high-traffic APIs.',
    timeline: '4–10 weeks',
    engagementModel: 'Milestone-based architecture & engineering',
    deliverables: [
      'Custom Internal Business Systems & Dashboards',
      'High-throughput RESTful & Webhook APIs',
      'Database Schema Architecture & Indexing',
      'Containerized Deployments (Docker & Cloud)',
    ],
    techStack: ['Node.js', 'Express', 'Go', 'Docker', 'Redis', 'PostgreSQL'],
    accentColor: '#60A5FA',
  },
  {
    id: 'ui-ux',
    number: '03',
    title: 'UI/UX Design',
    category: 'Design',
    shortDesc: 'Intuitive, aesthetically elevated digital interfaces rooted in cognitive psychology and design systems.',
    fullDesc:
      'Designing digital interfaces that feel refined while remaining effortless to navigate. Developing systematic design tokens, high-fidelity interactive Figma prototypes, and component libraries mapped directly to production code.',
    idealFor: 'Product teams upgrading legacy UX or founders validating a new product visually before engineering.',
    timeline: '1–4 weeks',
    engagementModel: 'Design sprint or end-to-end product design',
    deliverables: [
      'Figma Design Systems & Variable Tokens',
      'Interactive Micro-Animation Prototypes',
      'User Journey Mapping & Information Architecture',
      'WCAG Accessibility Auditing & Polishing',
    ],
    techStack: ['Figma', 'Design Systems', 'Framer', 'Spatial Grids', 'Prototyping'],
    accentColor: '#38BDF8',
  },
  {
    id: 'mobile-apps',
    number: '04',
    title: 'Mobile Applications',
    category: 'Engineering',
    shortDesc: 'Fluid cross-platform mobile experiences that feel truly native, responsive, and tactile.',
    fullDesc:
      'Building performant iOS and Android applications with offline-first synchronization, natural motion feedback, push notifications, and tight device hardware integration.',
    idealFor: 'Consumer apps, field-operations tools, and startups launching simultaneously on iOS & Android.',
    timeline: '5–12 weeks',
    engagementModel: 'Cross-platform mobile squad delivery',
    deliverables: [
      'Cross-Platform iOS & Android Apps',
      'App Store & Play Store Release Management',
      'Push Notifications & Local Storage Sync',
      'Mobile-Optimized API & Auth Caching',
    ],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase', 'SQLite'],
    accentColor: '#818CF8',
  },
  {
    id: 'branding-graphic',
    number: '05',
    title: 'Branding & Graphic Design',
    category: 'Creative',
    shortDesc: 'Distinctive visual identities, bespoke logotypes, typography systems, and marketing collateral.',
    fullDesc:
      'Crafting memorable brand identities that differentiate technology products and founders. Designing custom vector logos, comprehensive brand manuals, pitch decks, and digital social toolkits.',
    idealFor: 'New ventures, rebrands, and founders wanting an unmistakable, cohesive market presence.',
    timeline: '1–3 weeks',
    engagementModel: 'Brand identity package',
    deliverables: [
      'Comprehensive Brand Guidelines (PDF & Digital)',
      'Vector Logotypes & Custom Monograms',
      'Product Presentation & Investor Pitch Decks',
      'Digital Stationery & Social Asset Toolkits',
    ],
    techStack: ['Adobe Illustrator', 'Photoshop', 'Typography Systems', 'Figma'],
    accentColor: '#EAB308',
  },
  {
    id: 'automation',
    number: '06',
    title: 'AI & Workflow Automation',
    category: 'Efficiency',
    shortDesc: 'Intelligent AI assistants, custom LLM workflows, webhook bridges, and automated business pipelines.',
    fullDesc:
      'Eliminating repetitive manual work by integrating Gemini AI assistants, automating CRM/invoicing triggers, synchronizing databases, and orchestrating reliable background workers.',
    idealFor: 'Teams spending hours on repetitive reporting, customer triage, or disconnected SaaS tools.',
    timeline: '1–4 weeks',
    engagementModel: 'Automation audit & custom build',
    deliverables: [
      'Custom AI Assistants & Client Concierges',
      'Webhook & Third-Party API Middleware',
      'Automated Invoicing & Notification Pipelines',
      'Scheduled Data Extraction & Sync Workers',
    ],
    techStack: ['Gemini AI', 'Node.js', 'Python', 'Webhooks', 'Cron'],
    accentColor: '#34D399',
  },
  {
    id: 'saas-products',
    number: '07',
    title: 'SaaS Products & MVPs',
    category: 'Entrepreneurship',
    shortDesc: 'Rapid concept-to-launch execution for digital founders seeking production-grade MVPs.',
    fullDesc:
      'Combining full-stack software engineering with entrepreneurial product thinking to guide founders from napkin sketch to launched, revenue-collecting SaaS products in rapid sprint cycles.',
    idealFor: 'Founders and startups launching a commercial SaaS product and needing speed without technical debt.',
    timeline: '3–6 weeks for MVP launch',
    engagementModel: 'Founder MVP Launch Sprint',
    deliverables: [
      'Turnkey SaaS Architecture & Authentication',
      'Stripe / Payment Gateway Integration',
      'Usage Quotas & Role-Based Access Control',
      'Self-Service Customer Dashboards',
    ],
    techStack: ['Next.js', 'Supabase', 'Stripe', 'Tailwind CSS', 'Vercel'],
    accentColor: '#F59E0B',
  },
  {
    id: 'digital-solutions',
    number: '08',
    title: 'Digital Solutions & Consulting',
    category: 'Strategy',
    shortDesc: 'Technical strategy, architecture audits, SEO systems, and dedicated WebCraft Studios squads.',
    fullDesc:
      'Providing direct strategic technical direction, performing architecture and security code audits, and deploying dedicated engineering & design squads through WebCraft Studios Pvt. Ltd.',
    idealFor: 'Enterprises or founders needing technical leadership, code rescue, or an ongoing agency retainer.',
    timeline: 'Flexible (weekly advisory or monthly retainer)',
    engagementModel: 'Direct Advisory or WebCraft Studios Retainer',
    deliverables: [
      'Full Architecture & Security Audits',
      'Technical Feasibility & Stack Roadmaps',
      'Core Web Vitals & SEO Remediation',
      'Dedicated WebCraft Studios Squad Retainers',
    ],
    techStack: ['Technical Strategy', 'Code Audits', 'SEO Architecture', 'Consulting'],
    accentColor: '#3B82F6',
  },
];

export const webCraftServices = [
  'Web Development',
  'Mobile App Development',
  'UI/UX Design',
  'Cloud Solutions',
  'Digital Marketing',
  'SEO & Performance',
  'Custom Software',
  'AI & Automation',
  'SaaS Platforms',
  'Brand Identity',
  'Cybersecurity',
];
