import type { Metadata } from 'next';
import { getSettings, getServices } from '@/lib/cms/store';
import { getSiteUrl } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { profile, seo } = getSettings();
  const url = getSiteUrl();
  const canonical = `${url}/ai`;
  const description = `Ask ADK NOVA — the AI concierge of ${profile.name} (${profile.founderTitle} of ${profile.companyName}). Get instant guidance on services, scoping, timelines, and tech stack for web, software, UI/UX, and AI projects.`;

  return {
    title: 'AI Concierge — ADK NOVA',
    description,
    keywords: [...seo.keywords, 'AI web development', 'project scoping assistant', 'ADK NOVA'],
    alternates: { canonical },
    openGraph: {
      title: `AI Concierge — ADK NOVA | ${profile.name}`,
      description,
      url: canonical,
      type: 'website',
      images: [{ url: seo.ogImage, alt: 'ADK NOVA AI Concierge' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `AI Concierge — ADK NOVA | ${profile.name}`,
      description,
      creator: seo.twitterCreator,
      images: [seo.ogImage],
    },
  };
}

export default function AiLayout({ children }: { children: React.ReactNode }) {
  const { profile } = getSettings();
  const url = getSiteUrl();
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: 'ADK NOVA',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: `${url}/ai`,
    description: `AI service advisor for ${profile.name} and ${profile.companyName}.`,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    creator: { '@type': 'Person', name: profile.name, url },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      {children}
    </>
  );
}
