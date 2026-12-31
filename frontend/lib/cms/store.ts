import fs from 'fs';
import path from 'path';
import type { CmsSettings, Testimonial, Inquiry, Project, ServiceItem } from './types';
import {
  defaultSettings,
  defaultProjects,
  defaultServices,
  defaultTestimonials,
  defaultInquiries,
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

/* ---------------------------------- Helpers ---------------------------------- */

export interface SiteContent {
  settings: CmsSettings;
  projects: Project[];
  services: ServiceItem[];
  testimonials: Testimonial[];
}

export function getSiteContent(): SiteContent {
  return {
    settings: getSettings(),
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
