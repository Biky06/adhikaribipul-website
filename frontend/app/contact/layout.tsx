import type { Metadata } from 'next';
import { getSettings } from '@/lib/cms/store';
import { getSiteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const canonical = `${url}/contact`;
  const description = `Start a project with ${profile.name} (${profile.founderTitle} of ${profile.companyName}). Share your brief and get a tailored response — typically within 24 hours.`;

  return {
    title: 'Contact',
    description,
    keywords: [...seo.keywords, `hire ${profile.name}`, 'contact software developer', 'project inquiry'],
    alternates: { canonical },
    openGraph: {
      title: `Contact | ${profile.name}`,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: seo.ogImage, alt: `Contact ${profile.name}` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Contact | ${profile.name}`,
      description,
      creator: seo.twitterCreator,
      images: [seo.ogImage],
    },
  };
}

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
