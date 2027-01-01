'use client';

import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, Mail, Sparkles, Lock } from 'lucide-react';
import { GithubIcon, LinkedinIcon, TwitterXIcon } from '@/components/ui/Icons';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useProfile } from '@/components/cms/PublicContentProvider';
import { asset } from '@/lib/asset';

const socialIconMap = {
  github: GithubIcon,
  linkedin: LinkedinIcon,
  twitter: TwitterXIcon,
  mail: Mail,
} as const;

// Static export has no admin/server routes, so hide the CMS link.
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export const Footer: React.FC = () => {
  const { openChat } = useAIChat();
  const profile = useProfile();
  const socialLinks = profile.socialLinks.filter((link) => link.iconName in socialIconMap);

  return (
    <footer className="relative border-t border-white/8 bg-[#07080B] pt-16 pb-12 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-blue-500/5 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/8">
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="w-10 h-10 flex items-center justify-center">
                <Image
                  src={asset('/logo.png')}
                  alt="Bipul Adhikari Logo"
                  width={40}
                  height={40}
                  className="object-contain w-full h-full drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-semibold text-lg text-white tracking-tight group-hover:text-blue-400 transition-colors">
                  {profile.name}
                </span>
                <span className="text-[11px] font-mono text-gray-400">
                  {profile.domain}
                </span>
              </div>
            </Link>

            <p className="text-sm text-gray-400 max-w-sm leading-relaxed">
              {profile.role}. {profile.founderTitle} of{' '}
              <a
                href={profile.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-400 hover:text-blue-300 font-medium underline underline-offset-4 decoration-blue-500/40"
              >
                {profile.companyName}
              </a>
              . {profile.companyTagline}
            </p>

            <div className="flex items-center gap-2 text-xs font-mono text-gray-400">
              <span className="inline-block w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span>Available for select software, AI &amp; design partnerships</span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="text-gray-400 hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-400 hover:text-white transition-colors">
                  About &amp; Journey
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-400 hover:text-white transition-colors">
                  Services &amp; Capabilities
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-400 hover:text-white transition-colors">
                  Selected Projects
                </Link>
              </li>
              <li>
                <Link
                  href="/ai"
                  className="inline-flex items-center gap-1.5 text-amber-300 hover:text-amber-200 transition-colors"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>ADK NOVA AI</span>
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-400 hover:text-white transition-colors">
                  Contact &amp; Inquiries
                </Link>
              </li>
            </ul>
          </div>

          {/* WebCraft Studios & AI Quick Launch */}
          <div className="md:col-span-4 space-y-4">
            <div className="p-4 rounded-2xl bg-[#0F1219] border border-white/8 space-y-2.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-blue-400 tracking-wider uppercase">
                  Venture Spotlight
                </span>
                <span className="text-[10px] bg-blue-500/10 text-blue-300 px-2 py-0.5 rounded border border-blue-500/20">
                  Pvt. Ltd.
                </span>
              </div>
              <h5 className="text-sm font-semibold text-white">WebCraft Studios</h5>
              <p className="text-xs text-gray-400 leading-relaxed">
                Full-cycle software engineering, AI automation, brand identity, and modern digital product studio.
              </p>
              <div className="flex items-center gap-4 pt-1">
                <a
                  href={profile.companyUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs text-blue-400 hover:text-blue-300 font-medium"
                >
                  <span>Visit Company</span>
                  <ArrowUpRight className="w-3 h-3" />
                </a>
                <button
                  onClick={() => openChat('Tell me about WebCraft Studios services')}
                  className="inline-flex items-center gap-1 text-xs text-amber-300 hover:text-amber-200 font-medium cursor-pointer"
                >
                  <Sparkles className="w-3 h-3" />
                  <span>Ask AI</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-3 pt-1">
              {socialLinks.map((link) => {
                const Icon = socialIconMap[link.iconName as keyof typeof socialIconMap];
                const href = link.iconName === 'mail' ? `mailto:${profile.email}` : link.url;
                return (
                  <a
                    key={link.name}
                    href={href}
                    target={link.iconName === 'mail' ? undefined : '_blank'}
                    rel={link.iconName === 'mail' ? undefined : 'noopener noreferrer'}
                    className="p-2 rounded-lg bg-[#111318] border border-white/8 text-gray-400 hover:text-white hover:border-blue-500/40 transition-colors"
                    aria-label={`${profile.name} on ${link.name}`}
                  >
                    <Icon className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} {profile.name} ({profile.domain}). All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <p className="font-mono text-gray-400">
              Engineered by WebCraft Studios Pvt. Ltd.
            </p>
            {!IS_STATIC_EXPORT && (
              <Link
                href="/admin/login"
                className="inline-flex items-center gap-1.5 font-mono text-gray-500 hover:text-amber-300 transition-colors"
                aria-label="Admin CMS login"
              >
                <Lock className="w-3 h-3" />
                <span>Admin</span>
              </Link>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
};
