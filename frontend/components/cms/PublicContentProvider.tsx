'use client';

import React, { createContext, useContext } from 'react';
import type {
  CmsAbout,
  CmsContact,
  CmsHome,
  CmsNova,
  CmsSettings,
  Project,
  ServiceItem,
  Testimonial,
} from '@/lib/cms/types';

export interface PublicContent {
  settings: CmsSettings;
  about: CmsAbout;
  home: CmsHome;
  contact: CmsContact;
  nova: CmsNova;
  projects: Project[];
  services: ServiceItem[];
  testimonials: Testimonial[];
}

const ContentContext = createContext<PublicContent | null>(null);

// CMS content passed down from the root layout.
export function PublicContentProvider({
  content,
  children,
}: {
  content: PublicContent;
  children: React.ReactNode;
}) {
  return <ContentContext.Provider value={content}>{children}</ContentContext.Provider>;
}

export function useSiteContent(): PublicContent {
  const ctx = useContext(ContentContext);
  if (!ctx) {
    throw new Error('useSiteContent must be used within a PublicContentProvider');
  }
  return ctx;
}

export function useProfile() {
  return useSiteContent().settings.profile;
}

export function useAbout() {
  return useSiteContent().about;
}

export function useAvailability() {
  return useSiteContent().settings.availability;
}

export function useHome() {
  return useSiteContent().home;
}

export function useContact() {
  return useSiteContent().contact;
}

export function useNova() {
  return useSiteContent().nova;
}
