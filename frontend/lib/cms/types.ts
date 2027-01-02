import type { Project, ProjectCategory } from '@/lib/data/projects';
import type { ServiceItem } from '@/lib/data/services';
import type { TimelineMilestone } from '@/lib/data/timeline';
import type { SkillCategoryGroup } from '@/lib/data/skills';
import type { ApproachStep } from '@/lib/data/approach';

export type { Project, ProjectCategory, ServiceItem };
export type { TimelineMilestone, SkillCategoryGroup, ApproachStep };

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
  /** Google Ads conversion ID, e.g. AW-1234567890. Enables ad conversion tracking. */
  googleAdsId: string;
  /** Conversion label paired with googleAdsId, fired when an inquiry is submitted. */
  googleAdsConversionLabel: string;
  /** Meta (Facebook/Instagram) Pixel ID for ads optimisation and retargeting. */
  metaPixelId: string;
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

/** The About page sections that aren't part of the profile: journey, skills and process. */
export interface CmsAbout {
  timeline: TimelineMilestone[];
  skillGroups: SkillCategoryGroup[];
  approachSteps: ApproachStep[];
}

/** Which engine answered (or would answer) an ADK NOVA chat turn. */
export type AiMode = 'openai' | 'gemini' | 'concierge';

/** Editable hero + closing copy for the Home page. */
export interface CmsHome {
  heroHeadline: string;
  heroHeadlineAccent: string;
  /** Supports {role}, {founderTitle}, {companyName} and {domain} tokens. */
  heroIntro: string;
  askPlaceholder: string;
  askButtonLabel: string;
  workEyebrow: string;
  workHeadline: string;
  workLinkLabel: string;
  ctaBadge: string;
  ctaHeadline: string;
  ctaHeadlineAccent: string;
  ctaText: string;
}

export interface CmsFaqItem {
  question: string;
  answer: string;
}

/** Editable copy for the Contact page. */
export interface CmsContact {
  faqs: CmsFaqItem[];
  budgetRanges: string[];
}

export interface CmsNovaTopic {
  label: string;
  prompt: string;
}

/** Editable copy and AI engine settings for the ADK NOVA page. */
export interface CmsNova {
  eyebrow: string;
  title: string;
  titleAccent: string;
  subtitle: string;
  inputPlaceholder: string;
  quickTopics: CmsNovaTopic[];
  welcomeMessage: string;
  welcomeFollowUps: string[];
  /** Preferred engine; ADK NOVA falls back to the other, then to the built-in knowledge engine. */
  provider: 'openai' | 'gemini';
  /** Model id sent to the selected provider. */
  model: string;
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

/** File-backed site traffic counter surfaced in the admin dashboard. */
export interface SiteAnalytics {
  /** Total tracked page views across the public site. */
  totalViews: number;
  /** Page views keyed by ISO date (YYYY-MM-DD). */
  dailyViews: Record<string, number>;
  /** ISO timestamp of the most recent tracked view. */
  lastViewedAt: string;
}

export type CmsCollection = 'projects' | 'services' | 'testimonials' | 'inquiries';
