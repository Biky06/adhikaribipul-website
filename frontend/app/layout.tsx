import type { Metadata } from 'next';
import { Inter, Space_Grotesk, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { SiteChrome } from '@/components/layout/SiteChrome';
import { AIChatProvider } from '@/components/ai/AIChatContext';
import { PublicContentProvider } from '@/components/cms/PublicContentProvider';
import {
  getPersonSchema,
  getOrganizationSchema,
  getWebSiteSchema,
  getProfilePageSchema,
} from '@/lib/seo';
import { getSiteContent } from '@/lib/cms/store';
import { asset } from '@/lib/asset';

// Content is CMS-driven, so render on demand to reflect edits immediately.
// The static export build rewrites this value (see scripts/export-static.mjs).
export const dynamic = 'force-dynamic';

const inter = Inter({
  variable: '--font-inter',
  subsets: ['latin'],
  display: 'swap',
});

const spaceGrotesk = Space_Grotesk({
  variable: '--font-space-grotesk',
  subsets: ['latin'],
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  variable: '--font-mono',
  subsets: ['latin'],
  display: 'swap',
});

export async function generateMetadata(): Promise<Metadata> {
  const { settings } = getSiteContent();
  const { seo, profile } = settings;
  const url = `https://${profile.domain.replace(/^https?:\/\//, '')}`;
  const ogImageUrl = seo.ogImage.startsWith('/') ? asset(seo.ogImage) : seo.ogImage;

  return {
    metadataBase: new URL(url),
    title: {
      default: seo.title,
      template: `%s | ${seo.siteName}`,
    },
    description: seo.description,
    keywords: seo.keywords,
    authors: [{ name: seo.siteName, url }],
    creator: seo.siteName,
    publisher: 'WebCraft Studios Pvt. Ltd.',
    alternates: {
      canonical: '/',
    },
    icons: {
      icon: asset('/logo.png'),
      apple: asset('/logo.png'),
    },
    openGraph: {
      title: seo.title,
      description: seo.description,
      url,
      siteName: `${seo.siteName} — ${profile.domain}`,
      locale: 'en_US',
      type: 'website',
      images: [{ url: ogImageUrl, width: 512, height: 512, alt: `${seo.siteName} Logo` }],
    },
    twitter: {
      card: 'summary_large_image',
      title: seo.title,
      description: seo.description,
      creator: seo.twitterCreator,
      images: [ogImageUrl],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
    },
    verification: seo.googleSiteVerification
      ? { google: seo.googleSiteVerification }
      : undefined,
  };
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const content = getSiteContent();
  const { seo } = content.settings;
  const jsonLd = [getPersonSchema(), getOrganizationSchema(), getWebSiteSchema(), getProfilePageSchema()];

  return (
    <html
      lang="en"
      className={`${inter.variable} ${spaceGrotesk.variable} ${jetbrainsMono.variable} dark scroll-smooth`}
      // Browser extensions / theme tools can inject attributes (e.g. data-theme)
      // onto <html> before React hydrates; ignore those extra attributes.
      suppressHydrationWarning
    >
      <head>
        {jsonLd.map((schema, idx) => (
          <script
            key={idx}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}
        {seo.gaMeasurementId && (
          <>
            <script
              async
              src={`https://www.googletagmanager.com/gtag/js?id=${seo.gaMeasurementId}`}
            />
            <script
              dangerouslySetInnerHTML={{
                __html: `window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${seo.gaMeasurementId}');`,
              }}
            />
          </>
        )}
      </head>
      <body
        className="bg-[#06070A] text-[#F5F7FA] font-sans antialiased min-h-screen flex flex-col"
        // Extensions (theme tools, readers) also inject attributes onto <body>.
        suppressHydrationWarning
      >
        <AIChatProvider
          welcome={{
            message: content.nova.welcomeMessage,
            followUps: content.nova.welcomeFollowUps,
          }}
        >
          <PublicContentProvider content={content}>
            <SiteChrome>{children}</SiteChrome>
          </PublicContentProvider>
        </AIChatProvider>
      </body>
    </html>
  );
}
