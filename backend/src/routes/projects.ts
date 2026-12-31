import { Router, Request, Response } from 'express';
import { ProjectData } from '../types';

const router = Router();

export const projectsDataset: ProjectData[] = [
  {
    id: 'proj-1',
    title: 'WebCraft Studio Platform & Client Portal',
    slug: 'webcraft-studio-platform',
    category: 'Software Development',
    shortDescription: 'Enterprise digital agency portal & automated client delivery system built for WebCraft Studios Pvt. Ltd.',
    fullDescription: 'Architected and engineered a comprehensive multi-tenant client onboarding, project milestone tracking, and automated design handoff system for WebCraft Studios. Features real-time task sync, automated invoice generation, and high-security file delivery.',
    technologies: ['Next.js', 'TypeScript', 'Node.js', 'PostgreSQL', 'Tailwind CSS', 'Docker'],
    role: 'Founder, Lead Architect & Full-Stack Developer',
    year: '2024 - Present',
    featured: true,
    metrics: 'Reduced client onboarding cycle by 65%',
    github: 'https://github.com/bipuladhikari',
    link: 'https://webcraftstudios.com',
  },
  {
    id: 'proj-2',
    title: 'Aura UI: Precision Design System',
    slug: 'aura-design-system',
    category: 'UI/UX',
    shortDescription: 'Modern, high-contrast, accessible UI component kit engineered for sleek data-dense dashboards.',
    fullDescription: 'Created a component system based on strict 8px spatial grid, WCAG AAA color contrast ratios, micro-animations with Framer Motion, and comprehensive Figma variable tokens mapped directly to Tailwind utility classes.',
    technologies: ['React', 'Framer Motion', 'Figma Tokens', 'Storybook', 'Tailwind CSS'],
    role: 'Lead UI/UX Designer & Frontend Engineer',
    year: '2024',
    featured: true,
    metrics: 'Over 40+ production components with 99.8% test coverage',
    github: 'https://github.com/bipuladhikari',
    link: '#',
  },
  {
    id: 'proj-3',
    title: 'PulseEngine Analytics Core',
    slug: 'pulseengine-analytics',
    category: 'Digital Product',
    shortDescription: 'High-throughput real-time web telemetry and performance monitoring engine with privacy-first tracking.',
    fullDescription: 'Built a lightweight, edge-compatible event collection service capable of processing telemetry pings with sub-10ms response times, paired with an interactive Canvas-based data visualization suite.',
    technologies: ['Go', 'TypeScript', 'Redis', 'Next.js', 'Chart.js'],
    role: 'Systems Developer & Product Lead',
    year: '2023 - 2024',
    featured: true,
    metrics: 'Capable of handling 50k+ requests/minute on minimal server footprint',
    github: 'https://github.com/bipuladhikari',
    link: '#',
  },
  {
    id: 'proj-4',
    title: 'Lumina Brand & Identity Suite',
    slug: 'lumina-brand-suite',
    category: 'Brand Identity',
    shortDescription: 'Complete graphic design and visual identity system for next-gen fintech product venture.',
    fullDescription: 'Crafted the entire visual language, typography scales, 3D vector assets, digital stationery, and brand guidelines for Lumina. Combined editorial precision with futuristic tech aesthetics.',
    technologies: ['Adobe Illustrator', 'Figma', 'Photoshop', 'Typography Engineering'],
    role: 'Creative Director & Graphic Designer',
    year: '2023',
    featured: false,
    metrics: 'Comprehensive 68-page brand guideline manual delivered',
    link: '#',
  },
  {
    id: 'proj-5',
    title: 'Apex Commerce Cloud',
    slug: 'apex-commerce-cloud',
    category: 'Web Development',
    shortDescription: 'Ultra-fast headless commerce storefront with sub-second page transitions and localized currency checkout.',
    fullDescription: 'Engineered a headless storefront connecting to modern microservices, providing real-time stock sync, instantaneous search with algorithmic debounce, and seamless mobile-first checkout flows.',
    technologies: ['Next.js', 'Tailwind CSS', 'Stripe API', 'GraphQL', 'Vercel Edge'],
    role: 'Senior Frontend Developer',
    year: '2023',
    featured: true,
    metrics: 'Achieved 99 Lighthouse performance score and 0.4s LCP',
    github: 'https://github.com/bipuladhikari',
    link: '#',
  }
];

router.get('/', (_req: Request, res: Response) => {
  res.json({
    total: projectsDataset.length,
    projects: projectsDataset,
  });
});

router.get('/:slug', (req: Request, res: Response) => {
  const project = projectsDataset.find((p) => p.slug === req.params.slug);
  if (!project) {
    res.status(404).json({ error: 'Project not found' });
    return;
  }
  res.json(project);
});

export default router;
