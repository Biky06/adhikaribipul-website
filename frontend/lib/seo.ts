import { getSettings } from './cms/store';
import type { Project } from './cms/types';

export function getSiteUrl(): string {
  const { profile } = getSettings();
  const raw = profile.domain?.trim() || 'adhikaribipul.com.np';
  return raw.startsWith('http') ? raw.replace(/\/$/, '') : `https://${raw.replace(/\/$/, '')}`;
}

export function getPersonSchema() {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.role,
    worksFor: {
      '@type': 'Organization',
      name: profile.companyName,
      url: profile.companyUrl,
    },
    url,
    email: profile.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location,
    },
    image: `${url}/bipul-adhikari.jpg`,
    sameAs: profile.socialLinks.map((s) => s.url),
    knowsAbout: profile.rolesList,
    description: profile.supportingText || seo.description,
  };
}

export function getOrganizationSchema() {
  const { profile } = getSettings();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: profile.companyName,
    alternateName: 'WebCraft Studios',
    url: profile.companyUrl,
    founder: {
      '@type': 'Person',
      name: profile.name,
    },
    slogan: profile.companyTagline,
    description:
      'Premier digital software development and creative design agency specializing in modern web systems, SaaS products, AI workflows, UI/UX architecture, and brand identities.',
  };
}

export function getWebSiteSchema() {
  const { seo, profile } = getSettings();
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: seo.siteName,
    alternateName: profile.domain,
    url,
    description: seo.description,
    inLanguage: 'en',
    author: {
      '@type': 'Person',
      name: profile.name,
    },
  };
}

export function getProfilePageSchema() {
  const { profile } = getSettings();
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url,
    name: `${profile.name} — Portfolio`,
    about: {
      '@type': 'Person',
      name: profile.name,
      jobTitle: profile.role,
      description: profile.supportingText,
      email: profile.email,
      url,
    },
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${url}${item.path}`,
    })),
  };
}

export function getProjectSchema(project: Project) {
  const url = getSiteUrl();
  const { profile } = getSettings();
  return {
    '@context': 'https://schema.org',
    '@type': 'CreativeWork',
    name: project.title,
    description: project.shortDescription,
    creator: { '@type': 'Person', name: profile.name, url },
    dateCreated: project.year,
    keywords: project.technologies.join(', '),
    url: `${url}/projects/${project.slug}`,
  };
}
