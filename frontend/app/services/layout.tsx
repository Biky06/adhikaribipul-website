import type { Metadata } from 'next';
import { getSettings, getServices } from '@/lib/cms/store';
import { getSiteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const canonical = `${url}/services`;
  const count = getServices().length;
  const description = `Explore ${count} core capabilities offered by ${profile.name} and ${profile.companyName} — web development, custom software, UI/UX design, branding, mobile apps, SaaS MVPs, and AI automation.`;

  return {
    title: 'Services',
    description,
    keywords: [...seo.keywords, 'web development services', 'custom software development', 'UI UX design services'],
    alternates: { canonical },
    openGraph: {
      title: `Services | ${profile.name}`,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: seo.ogImage, alt: `${profile.name} services` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Services | ${profile.name}`,
      description,
      creator: seo.twitterCreator,
      images: [seo.ogImage],
    },
  };
}

export default function ServicesLayout({ children }: { children: React.ReactNode }) {
  const url = getSiteUrl();
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: getServices().map((service, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: service.title,
      description: service.shortDesc,
      url: `${url}/services#${service.id}`,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(itemList) }}
      />
      {children}
    </>
  );
}
