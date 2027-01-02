'use client';

import React, { Suspense } from 'react';
import { ContactForm } from '@/components/sections/ContactForm';
import { useProfile } from '@/components/cms/PublicContentProvider';
import { Mail, ArrowUpRight, HelpCircle } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon, InstagramIcon } from '@/components/ui/Icons';

const faqs = [
  {
    q: 'What is your typical project timeline?',
    a: 'Focused brand identity, UI/UX design, or AI workflow sprints take 1–3 weeks. Production Next.js websites take 2–5 weeks, and SaaS MVPs or custom enterprise software span 3–10 weeks.',
  },
  {
    q: 'How does engagement work with WebCraft Studios?',
    a: 'We offer both direct consulting partnerships with Bipul and full multidisciplinary squad delivery through WebCraft Studios Pvt. Ltd., complete with milestone tracking and weekly syncs.',
  },
  {
    q: 'Are you available for international projects?',
    a: 'Yes. While based in Nepal, we partner with clients globally across the US, Europe, Asia, and Australia.',
  },
  {
    q: 'What technologies do you specialize in?',
    a: 'Next.js, TypeScript, React 19, Node.js, Express, Go, PostgreSQL, Redis, Tailwind CSS, Docker, Figma design systems, and Gemini AI integrations.',
  },
];

const channelIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterXIcon,
  instagram: InstagramIcon,
  mail: Mail,
} as const;

export default function ContactPage() {
  const profile = useProfile();
  const channels = profile.socialLinks.filter((link) => link.iconName in channelIconMap);

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-20">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map((faq) => ({
              '@type': 'Question',
              name: faq.q,
              acceptedAnswer: { '@type': 'Answer', text: faq.a },
            })),
          }),
        }}
      />
      <Suspense fallback={<div className="h-96 rounded-3xl bg-[#0D1017] animate-pulse" />}>
        <ContactForm />
      </Suspense>

      {/* Direct Channels */}
      <div className="p-8 rounded-3xl bg-[#0D1017] border border-white/8 space-y-6">
        <h2 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
          Direct Channels &amp; Professional Networks
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {channels.map((channel) => {
            const Icon = channelIconMap[channel.iconName as keyof typeof channelIconMap];
            const isMail = channel.iconName === 'mail';
            const href = isMail ? `mailto:${profile.email}` : channel.url;
            const handle = isMail ? profile.email : channel.handle || channel.url;
            return (
              <a
                key={channel.name}
                href={href}
                target={isMail ? undefined : '_blank'}
                rel={isMail ? undefined : 'noopener noreferrer'}
                className="p-4 rounded-2xl bg-[#131722] border border-white/8 hover:border-blue-500/40 transition-colors flex items-center justify-between group"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <Icon className="w-5 h-5 text-gray-400 group-hover:text-white transition-colors shrink-0" />
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">{channel.name}</p>
                    <span className="text-[11px] text-gray-400 block truncate">{handle}</span>
                  </div>
                </div>
                <ArrowUpRight className="w-4 h-4 text-gray-500 group-hover:text-blue-400 transition-colors shrink-0" />
              </a>
            );
          })}
        </div>
      </div>

      {/* FAQs */}
      <div className="space-y-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Collaboration FAQ</span>
          </div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {faqs.map((faq) => (
            <div
              key={faq.q}
              className="p-6 rounded-2xl bg-[#0D1017] border border-white/8 space-y-2.5"
            >
              <h3 className="text-base font-semibold text-white">{faq.q}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
