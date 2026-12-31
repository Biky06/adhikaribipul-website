import type { Metadata } from 'next';
import { getSettings } from '@/lib/cms/store';
import { getSiteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const canonical = `${url}/about`;
  const description = `About ${profile.name} — ${profile.role} and ${profile.founderTitle} of ${profile.companyName}. ${profile.supportingText}`;

  return {
    title: 'About',
    description,
    keywords: [profile.name, `${profile.name} about`, profile.role, profile.companyName, ...seo.keywords],
    alternates: { canonical },
    openGraph: {
      title: `About ${profile.name}`,
      description,
      url: canonical,
      type: 'profile',
      images: [{ url: seo.ogImage, alt: profile.name }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `About ${profile.name}`,
      description,
      creator: seo.twitterCreator,
      images: [seo.ogImage],
    },
  };
}

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
