import { profileData } from '@/lib/data/profile';
import { projectsData } from '@/lib/data/projects';
import { servicesData } from '@/lib/data/services';
import { timelineData } from '@/lib/data/timeline';
import { skillCategoriesData } from '@/lib/data/skills';
import { approachStepsData } from '@/lib/data/approach';
import type { CmsAbout, CmsSettings, Testimonial, Inquiry, Project, ServiceItem } from './types';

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

// Testimonials start empty so the owner can publish only genuine client endorsements.
export const defaultTestimonials: Testimonial[] = [];
export const defaultInquiries: Inquiry[] = [];
