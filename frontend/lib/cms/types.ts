import type { Project, ProjectCategory } from '@/lib/data/projects';
import type { ServiceItem } from '@/lib/data/services';

export type { Project, ProjectCategory, ServiceItem };

export type SocialIcon = 'github' | 'linkedin' | 'twitter' | 'instagram' | 'mail' | 'external';

export interface CmsSocialLink {
  name: string;
  url: string;
  handle: string;
  iconName: SocialIcon;
}

export interface CmsStat {
  value: string;
  label: string;
  helper: string;
}

export interface CmsSeo {
  siteName: string;
  title: string;
  description: string;
  keywords: string[];
  ogImage: string;
  twitterCreator: string;
  googleSiteVerification: string;
  gaMeasurementId: string;
}

export interface CmsProfile {
  name: string;
  /** About-section portrait. Local path (e.g. /uploads/bipul.jpg) or full URL. */
  photo: string;
  domain: string;
  eyebrow: string;
  tagline: string;
  supportingText: string;
  role: string;
  rolesList: string[];
  founderTitle: string;
  companyName: string;
  companyTagline: string;
  companyUrl: string;
  location: string;
  email: string;
  editorialQuote: string;
  editorialParagraphs: string[];
  socialLinks: CmsSocialLink[];
  stats: CmsStat[];
}

export interface CmsAvailability {
  available: boolean;
  label: string;
  note: string;
  responseTime: string;
}

export interface CmsSettings {
  seo: CmsSeo;
  profile: CmsProfile;
  availability: CmsAvailability;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
  featured: boolean;
}

/** Stored admin credential. Only the derived hash is persisted, never the password. */
export interface AdminCredential {
  passwordHash: string;
  salt: string;
  iterations: number;
  updatedAt: string;
}

export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject: string;
  projectType: string;
  budget: string;
  message: string;
  status: 'new' | 'read' | 'archived';
  createdAt: string;
  ipAddress?: string;
  userAgent?: string;
}

export type CmsCollection = 'projects' | 'services' | 'testimonials' | 'inquiries';
