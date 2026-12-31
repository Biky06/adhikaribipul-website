import type { Metadata } from 'next';
import { getSettings, getProjects } from '@/lib/cms/store';
import { getSiteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const canonical = `${url}/projects`;
  const description = `Selected works and case studies by ${profile.name} and ${profile.companyName} — enterprise client portals, design systems, edge telemetry platforms, headless commerce, and brand identities.`;

  return {
    title: 'Projects',
    description,
    keywords: [...seo.keywords, 'portfolio', 'case studies', 'software projects', 'design projects'],
    alternates: { canonical },
    openGraph: {
      title: `Projects | ${profile.name}`,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: seo.ogImage, alt: `${profile.name} projects` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `Projects | ${profile.name}`,
      description,
      creator: seo.twitterCreator,
      images: [seo.ogImage],
    },
  };
}

export default function ProjectsLayout({ children }: { children: React.ReactNode }) {
  const url = getSiteUrl();
  const itemList = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    itemListElement: getProjects().map((project, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: project.title,
      description: project.shortDescription,
      url: `${url}/projects/${project.slug}`,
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
