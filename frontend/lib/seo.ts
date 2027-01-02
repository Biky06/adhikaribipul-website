import { getSettings, getServices } from './cms/store';
import type { Project } from './cms/types';

export function getSiteUrl(): string {
  const { profile } = getSettings();
  const raw = profile.domain?.trim() || 'adhikaribipul.com.np';
  return raw.startsWith('http') ? raw.replace(/\/$/, '') : `https://${raw.replace(/\/$/, '')}`;
}

/** Absolute URL for the OG/logo image, whether the CMS stores a path or a full URL. */
function getImageUrl(path: string): string {
  return path.startsWith('http') ? path : `${getSiteUrl()}${path.startsWith('/') ? '' : '/'}${path}`;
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
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: profile.companyName,
    alternateName: 'WebCraft Studios',
    url: profile.companyUrl,
    logo: { '@type': 'ImageObject', url: getImageUrl(seo.ogImage) },
    email: profile.email,
    slogan: profile.companyTagline,
    founder: {
      '@type': 'Person',
      name: profile.name,
    },
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location,
    },
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: profile.email,
      availableLanguage: ['English'],
    },
    sameAs: profile.socialLinks.map((s) => s.url),
    description:
      'Premier digital software development and creative design agency specializing in modern web systems, SaaS products, AI workflows, UI/UX architecture, and brand identities.',
    '@id': `${url}/#organization`,
  };
}

/**
 * Entity search engines and ad platforms use to understand the business and its
 * catalogue of services — a key signal for brand/lead-generation campaigns.
 */
export function getProfessionalServiceSchema() {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const services = getServices();
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: profile.companyName,
    alternateName: profile.name,
    url,
    image: getImageUrl(seo.ogImage),
    email: profile.email,
    address: {
      '@type': 'PostalAddress',
      addressLocality: profile.location,
    },
    areaServed: 'Worldwide',
    priceRange: '$$',
    currenciesAccepted: 'USD',
    knowsAbout: profile.rolesList,
    founder: { '@type': 'Person', name: profile.name, url },
    sameAs: profile.socialLinks.map((s) => s.url),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${profile.companyName} Services`,
      itemListElement: services.map((service) => ({
        '@type': 'Offer',
        itemOffered: {
          '@type': 'Service',
          name: service.title,
          description: service.shortDesc,
          url: `${url}/services#${service.id}`,
        },
      })),
    },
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
