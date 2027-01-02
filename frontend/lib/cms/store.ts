import fs from 'fs';
import path from 'path';
import type {
  AdminCredential,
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
import {
  defaultAbout,
  defaultContact,
  defaultHome,
  defaultNova,
  defaultSettings,
  defaultProjects,
  defaultServices,
  defaultTestimonials,
  defaultInquiries,
  defaultAnalytics,
} from './defaults';

const CONTENT_DIR = path.join(process.cwd(), 'content');

function ensureDir(): void {
  if (!fs.existsSync(CONTENT_DIR)) {
    fs.mkdirSync(CONTENT_DIR, { recursive: true });
  }
}

function fileFor(name: string): string {
  return path.join(CONTENT_DIR, `${name}.json`);
}

function readJson<T>(name: string, fallback: T): T {
  try {
    ensureDir();
    const file = fileFor(name);
    if (!fs.existsSync(file)) {
      fs.writeFileSync(file, JSON.stringify(fallback, null, 2), 'utf-8');
      return fallback;
    }
    const raw = fs.readFileSync(file, 'utf-8');
    return raw.trim().length > 0 ? (JSON.parse(raw) as T) : fallback;
  } catch (err) {
    console.error(`[CMS] Failed to read ${name}.json, using defaults:`, err);
    return fallback;
  }
}

function writeJson<T>(name: string, data: T): T {
  try {
    ensureDir();
    fs.writeFileSync(fileFor(name), JSON.stringify(data, null, 2), 'utf-8');
  } catch (err) {
    console.error(`[CMS] Failed to write ${name}.json:`, err);
    throw new Error(`Unable to persist ${name} content`);
  }
  return data;
}

/* ---------------------------------- Settings --------------------------------- */

export function getSettings(): CmsSettings {
  const stored = readJson<Partial<CmsSettings>>('settings', defaultSettings);
  return {
    seo: { ...defaultSettings.seo, ...(stored.seo || {}) },
    profile: { ...defaultSettings.profile, ...(stored.profile || {}) },
    availability: { ...defaultSettings.availability, ...(stored.availability || {}) },
  };
}

export function saveSettings(settings: CmsSettings): CmsSettings {
  return writeJson('settings', settings);
}

/* ----------------------------------- About ----------------------------------- */

export function getAboutContent(): CmsAbout {
  const stored = readJson<Partial<CmsAbout>>('about', defaultAbout);
  return {
    timeline: Array.isArray(stored.timeline) ? stored.timeline : defaultAbout.timeline,
    skillGroups: Array.isArray(stored.skillGroups) ? stored.skillGroups : defaultAbout.skillGroups,
    approachSteps: Array.isArray(stored.approachSteps) ? stored.approachSteps : defaultAbout.approachSteps,
  };
}

export function saveAboutContent(content: CmsAbout): CmsAbout {
  return writeJson('about', content);
}

/* ------------------------------- Page copy ---------------------------------- */

export function getHomeContent(): CmsHome {
  const stored = readJson<Partial<CmsHome>>('home', defaultHome);
  return { ...defaultHome, ...stored };
}

export function saveHomeContent(content: CmsHome): CmsHome {
  return writeJson('home', content);
}

export function getContactContent(): CmsContact {
  const stored = readJson<Partial<CmsContact>>('contact', defaultContact);
  return {
    faqs: Array.isArray(stored.faqs) ? stored.faqs : defaultContact.faqs,
    budgetRanges: Array.isArray(stored.budgetRanges) ? stored.budgetRanges : defaultContact.budgetRanges,
  };
}

export function saveContactContent(content: CmsContact): CmsContact {
  return writeJson('contact', content);
}

export function getNovaContent(): CmsNova {
  const stored = readJson<Partial<CmsNova>>('nova', defaultNova);
  return {
    ...defaultNova,
    ...stored,
    quickTopics: Array.isArray(stored.quickTopics) ? stored.quickTopics : defaultNova.quickTopics,
    welcomeFollowUps: Array.isArray(stored.welcomeFollowUps)
      ? stored.welcomeFollowUps
      : defaultNova.welcomeFollowUps,
  };
}

export function saveNovaContent(content: CmsNova): CmsNova {
  return writeJson('nova', content);
}

/* -------------------------------- Collections -------------------------------- */

export function getProjects(): Project[] {
  return readJson<Project[]>('projects', defaultProjects);
}

export function saveProjects(items: Project[]): Project[] {
  return writeJson('projects', items);
}

export function getServices(): ServiceItem[] {
  return readJson<ServiceItem[]>('services', defaultServices);
}

export function saveServices(items: ServiceItem[]): ServiceItem[] {
  return writeJson('services', items);
}

export function getTestimonials(): Testimonial[] {
  return readJson<Testimonial[]>('testimonials', defaultTestimonials);
}

export function saveTestimonials(items: Testimonial[]): Testimonial[] {
  return writeJson('testimonials', items);
}

export function getInquiries(): Inquiry[] {
  return readJson<Inquiry[]>('inquiries', defaultInquiries);
}

export function saveInquiries(items: Inquiry[]): Inquiry[] {
  return writeJson('inquiries', items);
}

/* --------------------------------- Analytics --------------------------------- */

function todayKey(): string {
  return new Date().toISOString().slice(0, 10);
}

export function getAnalytics(): SiteAnalytics {
  const stored = readJson<Partial<SiteAnalytics>>('analytics', defaultAnalytics);
  return {
    totalViews: typeof stored.totalViews === 'number' ? stored.totalViews : 0,
    dailyViews:
      stored.dailyViews && typeof stored.dailyViews === 'object' ? stored.dailyViews : {},
    lastViewedAt: typeof stored.lastViewedAt === 'string' ? stored.lastViewedAt : '',
  };
}

/** Increments the total and daily page-view counters by one. */
export function recordPageView(): SiteAnalytics {
  const current = getAnalytics();
  const day = todayKey();
  return writeJson('analytics', {
    totalViews: current.totalViews + 1,
    dailyViews: { ...current.dailyViews, [day]: (current.dailyViews[day] || 0) + 1 },
    lastViewedAt: new Date().toISOString(),
  });
}

/* ------------------------------ Admin credential ----------------------------- */

/**
 * Returns the stored admin credential, or null when no password has been set yet
 * (in which case the ADMIN_PASSWORD env value / built-in default still applies).
 */
export function getAdminCredential(): AdminCredential | null {
  try {
    const file = fileFor('admin');
    if (!fs.existsSync(file)) return null;
    const raw = fs.readFileSync(file, 'utf-8');
    if (!raw.trim()) return null;
    const parsed = JSON.parse(raw) as Partial<AdminCredential>;
    if (!parsed.passwordHash || !parsed.salt) return null;
    return {
      passwordHash: parsed.passwordHash,
      salt: parsed.salt,
      iterations: parsed.iterations ?? 120000,
      updatedAt: parsed.updatedAt ?? '',
    };
  } catch (err) {
    console.error('[CMS] Failed to read admin.json credential:', err);
    return null;
  }
}

export function saveAdminCredential(credential: AdminCredential): AdminCredential {
  return writeJson('admin', credential);
}

/* ---------------------------------- Helpers ---------------------------------- */

export interface SiteContent {
  settings: CmsSettings;
  about: CmsAbout;
  home: CmsHome;
  contact: CmsContact;
  nova: CmsNova;
  projects: Project[];
  services: ServiceItem[];
  testimonials: Testimonial[];
}

export function getSiteContent(): SiteContent {
  return {
    settings: getSettings(),
    about: getAboutContent(),
    home: getHomeContent(),
    contact: getContactContent(),
    nova: getNovaContent(),
    projects: getProjects(),
    services: getServices(),
    testimonials: getTestimonials().filter((t) => t.featured),
  };
}

export function getProjectBySlug(slug: string): Project | undefined {
  return getProjects().find((p) => p.slug === slug);
}

export function generateId(prefix: string): string {
  return `${prefix}_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 7)}`;
}

export function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-');
}
