import { profileData } from '@/lib/data/profile';
import { projectsData } from '@/lib/data/projects';
import { servicesData } from '@/lib/data/services';
import { timelineData } from '@/lib/data/timeline';
import { skillCategoriesData } from '@/lib/data/skills';
import { approachStepsData } from '@/lib/data/approach';
import type {
  CmsAbout,
  CmsContact,
  CmsHome,
  CmsNova,
  CmsSettings,
  Testimonial,
  Inquiry,
  Project,
  ServiceItem,
  SiteAnalytics,
} from './types';

export const defaultSettings: CmsSettings = {
  seo: {
    siteName: 'Bipul Adhikari',
    title: 'Bipul Adhikari — Programmer, Designer & Entrepreneur',
    description:
      'Official portfolio and AI concierge of Bipul Adhikari (adhikaribipul.com.np), Founder & CEO of WebCraft Studios Pvt. Ltd. Programmer, graphic designer, and software developer building digital experiences where code meets creativity.',
    keywords: [
      'Bipul Adhikari',
      'adhikaribipul.com.np',
      'Bipul Adhikari programmer',
      'Bipul Adhikari developer',
      'Bipul Adhikari graphic designer',
      'software developer Nepal',
      'web developer Nepal',
      'UI UX designer Nepal',
      'WebCraft Studios',
      'WebCraft Studios Nepal',
      'AI web development Nepal',
      'Next.js developer',
      'brand identity designer',
    ],
    ogImage: '/logo.png',
    twitterCreator: '@bipuladhikari',
    googleSiteVerification: '',
    gaMeasurementId: '',
    googleAdsId: '',
    googleAdsConversionLabel: '',
    metaPixelId: '',
  },
  profile: {
    name: profileData.name,
    photo: '/bipul-adhikari.jpg',
    domain: profileData.domain,
    eyebrow: profileData.eyebrow,
    tagline: profileData.tagline,
    supportingText: profileData.supportingText,
    role: profileData.role,
    rolesList: profileData.rolesList,
    founderTitle: profileData.founderTitle,
    companyName: profileData.companyName,
    companyTagline: profileData.companyTagline,
    companyUrl: 'https://webcraftstudios.com',
    location: profileData.location,
    email: profileData.email,
    editorialQuote: profileData.editorialQuote,
    editorialParagraphs: profileData.editorialParagraphs,
    socialLinks: profileData.socialLinks,
    stats: profileData.stats,
  },
  availability: {
    available: true,
    label: 'Available for new projects',
    note: 'Currently accepting select client engagements and WebCraft Studios retainers.',
    responseTime: 'Replies within 24 hours',
  },
};

export const defaultProjects: Project[] = projectsData;
export const defaultServices: ServiceItem[] = servicesData;

// About page sections, seeded from the original hardcoded data.
export const defaultAbout: CmsAbout = {
  timeline: timelineData,
  skillGroups: skillCategoriesData,
  approachSteps: approachStepsData,
};

// Home page hero + closing copy.
export const defaultHome: CmsHome = {
  heroHeadline: 'Building Digital Experiences',
  heroHeadlineAccent: 'Where Code Meets Creativity.',
  heroIntro:
    '{role}. As the {founderTitle} of {companyName}, I engineer high-performance software systems, AI assistants, UI/UX architectures, and enduring brand identities.',
  askPlaceholder: 'Ask ADK NOVA about web dev, SaaS MVPs, UI/UX, or timelines...',
  askButtonLabel: 'Ask AI',
  workEyebrow: 'Selected Portfolio Work',
  workHeadline: 'Featured Engineering & Design.',
  workLinkLabel: 'Explore All Projects',
  ctaBadge: '{domain} — Start With AI Or Direct Inquiry',
  ctaHeadline: 'Have an ambitious idea?',
  ctaHeadlineAccent: "Let's build something exceptional.",
  ctaText:
    'Chat with ADK NOVA right now to explore services and scope your project, or send a direct inquiry to start collaborating.',
};

// Contact page FAQ + budget selector options.
export const defaultContact: CmsContact = {
  faqs: [
    {
      question: 'What is your typical project timeline?',
      answer:
        'Focused brand identity, UI/UX design, or AI workflow sprints take 1–3 weeks. Production Next.js websites take 2–5 weeks, and SaaS MVPs or custom enterprise software span 3–10 weeks.',
    },
    {
      question: 'How does engagement work with WebCraft Studios?',
      answer:
        'We offer both direct consulting partnerships with Bipul and full multidisciplinary squad delivery through WebCraft Studios Pvt. Ltd., complete with milestone tracking and weekly syncs.',
    },
    {
      question: 'Are you available for international projects?',
      answer:
        'Yes. While based in Nepal, we partner with clients globally across the US, Europe, Asia, and Australia.',
    },
    {
      question: 'What technologies do you specialize in?',
      answer:
        'Next.js, TypeScript, React 19, Node.js, Express, Go, PostgreSQL, Redis, Tailwind CSS, Docker, Figma design systems, and modern AI integrations.',
    },
  ],
  budgetRanges: [
    '$1,000 - $3,000',
    '$3,000 - $7,500',
    '$7,500 - $15,000',
    '$15,000+',
    'Flexible / Discussion',
  ],
};

// ADK NOVA page copy and AI engine settings.
export const defaultNova: CmsNova = {
  eyebrow: 'Personal Website AI',
  title: 'Talk With',
  titleAccent: 'ADK NOVA',
  subtitle:
    "Ask anything about Bipul Adhikari's services, WebCraft Studios Pvt. Ltd., deliverables, timelines, or describe your project idea to get an instant recommendation.",
  inputPlaceholder:
    'Ask ADK NOVA about web development, UI/UX, SaaS MVPs, AI automation, or your project...',
  quickTopics: [
    {
      label: 'All 8 Services Overview',
      prompt: 'What services do Bipul Adhikari and WebCraft Studios offer?',
    },
    {
      label: 'Build a Website / Next.js App',
      prompt:
        'Tell me about your Web Development service, deliverables, tech stack, and timeline.',
    },
    {
      label: 'SaaS Product & Startup MVP',
      prompt: 'How do you build SaaS Products & MVPs and how long does launch take?',
    },
    {
      label: 'UI/UX Design & Branding',
      prompt: 'What is included in your UI/UX Design and Branding & Graphic Design services?',
    },
    {
      label: 'AI & Workflow Automation',
      prompt: 'Can Bipul build a custom AI assistant or workflow automation for my business?',
    },
    {
      label: 'Pricing & Engagement Process',
      prompt: 'How does pricing work and what is your 7-step delivery process?',
    },
  ],
  welcomeMessage:
    "Hi! I'm **ADK NOVA**, the personal AI concierge for **Bipul Adhikari** (adhikaribipul.com.np) & **WebCraft Studios Pvt. Ltd.**\n\nAsk me about any of our 8 services—Web Development, Custom Software, UI/UX Design, Mobile Apps, Branding, SaaS MVPs, or AI Automation—and I'll share deliverables, tech stacks, and timelines.",
  welcomeFollowUps: [
    'What services do you offer?',
    'I need a website or SaaS MVP',
    'Tell me about UI/UX & Branding',
    'How does WebCraft Studios work?',
  ],
  provider: 'openai',
  model: 'gpt-4o-mini',
};

// Testimonials start empty so the owner can publish only genuine client endorsements.
export const defaultTestimonials: Testimonial[] = [];
export const defaultInquiries: Inquiry[] = [];
export const defaultAnalytics: SiteAnalytics = {
  totalViews: 0,
  dailyViews: {},
  lastViewedAt: '',
};
