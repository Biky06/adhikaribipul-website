import { Router, Request, Response } from 'express';
import { ServiceData } from '../types';

const router = Router();

export const servicesDataset: ServiceData[] = [
  {
    number: '01',
    title: 'Web Development',
    category: 'Engineering',
    shortDesc: 'High-performance web applications built with modern frameworks, instant loading, and spotless architectures.',
    fullDesc: 'End-to-end full-stack web engineering leveraging Next.js, React, Node.js, and clean API design. From bespoke corporate platforms to complex web applications with stateful real-time interactions.',
    deliverables: ['Custom Next.js & React Apps', 'Headless CMS Integration', 'Performance Optimization (95+ Lighthouse)', 'API & Database Integration'],
    techStack: ['Next.js', 'React', 'TypeScript', 'Node.js', 'Tailwind CSS', 'PostgreSQL'],
  },
  {
    number: '02',
    title: 'Software Development',
    category: 'Engineering',
    shortDesc: 'Robust backend systems, microservices, desktop utilities, and custom workflow software.',
    fullDesc: 'Architecting scalable software solutions tailored for high reliability, clean data contracts, automated workflows, and seamless integrations with third-party ecosystems.',
    deliverables: ['Custom Business Software', 'RESTful & GraphQL APIs', 'System Architecture & Data Modeling', 'DevOps & Containerization'],
    techStack: ['Node.js', 'Go', 'Express', 'Docker', 'Redis', 'PostgreSQL'],
  },
  {
    number: '03',
    title: 'UI/UX Design',
    category: 'Design',
    shortDesc: 'Intuitive, aesthetically elevated digital interfaces rooted in user psychology and design systems.',
    fullDesc: 'Translating intricate user journeys into effortless interfaces. From low-fidelity structural wireframes to production-ready design tokens and interactive Figma prototypes.',
    deliverables: ['Design Systems & Component Libraries', 'Interactive Prototypes', 'User Research & Wireframing', 'WCAG AAA Accessibility Audits'],
    techStack: ['Figma', 'Framer', 'Design Tokens', 'Spatial Grid Standards'],
  },
  {
    number: '04',
    title: 'Mobile Applications',
    category: 'Engineering',
    shortDesc: 'Fluid cross-platform mobile experiences that feel genuinely native and responsive.',
    fullDesc: 'Developing high-grade mobile applications with smooth gestures, offline caching capabilities, and tight hardware integration for iOS and Android.',
    deliverables: ['Cross-platform Apps', 'App Store & Play Store Deployment', 'Push Notifications & Deep Linking', 'Offline Sync & SQLite/Room'],
    techStack: ['React Native', 'Flutter', 'TypeScript', 'Firebase'],
  },
  {
    number: '05',
    title: 'Branding & Graphic Design',
    category: 'Creative',
    shortDesc: 'Distinctive visual identities, bespoke logotypes, typography systems, and marketing collateral.',
    fullDesc: 'Giving technology products a bold, unmistakable visual identity. Crafting visual languages that balance modern tech minimalism with human warmth and market memorability.',
    deliverables: ['Brand Guidelines & Identity Manuals', 'Logo Systems & Vector Marks', 'Marketing & Social Media Assets', 'Custom Vector Graphics & Icons'],
    techStack: ['Adobe Illustrator', 'Photoshop', 'Typography Systems', 'Figma'],
  },
  {
    number: '06',
    title: 'Automation & Workflows',
    category: 'Efficiency',
    shortDesc: 'Eliminating repetitive operations with intelligent scripts, webhook bridges, and custom pipelines.',
    fullDesc: 'Connecting disparate SaaS tools, CRM pipelines, and backend events with custom event-driven automation to maximize team productivity and minimize manual friction.',
    deliverables: ['Custom Webhook & API Pipelines', 'CRM & Payment Automations', 'Scheduled Data Sync Jobs', 'CI/CD Workflow Scripts'],
    techStack: ['Node.js', 'Python', 'Zapier/Make APIs', 'GitHub Actions'],
  },
  {
    number: '07',
    title: 'SaaS Products & MVPs',
    category: 'Entrepreneurship',
    shortDesc: 'Rapid concept-to-launch execution for digital founders seeking production-grade MVPs.',
    fullDesc: 'Helping startup founders and visionary businesses turn rough concepts into functional, revenue-ready software products in weeks instead of months.',
    deliverables: ['Rapid MVP Scaffolding', 'Subscription & Stripe Billing Integration', 'Multi-tenant Auth & RBAC', 'Launch Analytics & Onboarding'],
    techStack: ['Next.js', 'Supabase', 'Stripe', 'Tailwind', 'Vercel'],
  },
  {
    number: '08',
    title: 'Digital Solutions & Consulting',
    category: 'Strategy',
    shortDesc: 'Comprehensive technical strategy, code audits, SEO architecture, and WebCraft Studios backing.',
    fullDesc: 'Advising businesses on digital transformation, technology stack selection, security best practices, and enterprise web strategy with the full backing of WebCraft Studios Pvt. Ltd.',
    deliverables: ['Architecture Audits & Technical Roadmaps', 'SEO & Core Web Vitals Optimization', 'Security Reviews', 'WebCraft Studios Enterprise Deployment'],
    techStack: ['Technical Auditing', 'SEO Architecture', 'Enterprise Advisory'],
  },
];

router.get('/', (_req: Request, res: Response) => {
  res.json({
    total: servicesDataset.length,
    services: servicesDataset,
  });
});

export default router;
