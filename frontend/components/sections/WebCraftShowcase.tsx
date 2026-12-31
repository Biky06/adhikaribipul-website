'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, ShieldCheck, Zap, Layers, Sparkles } from 'lucide-react';
import { webCraftServices } from '@/lib/data/services';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useProfile } from '@/components/cms/PublicContentProvider';

export const WebCraftShowcase: React.FC = () => {
  const { openChat } = useAIChat();
  const profile = useProfile();

  return (
    <section className="py-24 sm:py-28 relative bg-[#090B10] border-y border-white/8 overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[620px] h-[320px] bg-blue-600/10 blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="rounded-3xl bg-[#0F131C] border border-white/10 p-8 sm:p-12 lg:p-14 relative overflow-hidden shadow-2xl">
          <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />

          <div className="relative z-10 max-w-4xl space-y-8">
            <div className="flex flex-wrap items-center gap-3">
              <span className="px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25 flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5" />
                <span>Agency &amp; Venture Spotlight</span>
              </span>
              <span className="text-xs font-mono text-gray-400">
                Founded &amp; Led by {profile.name} ({profile.founderTitle})
              </span>
            </div>

            <div className="space-y-4">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-tight">
                {profile.companyName}
              </h2>
              <p className="text-xl sm:text-2xl font-light text-amber-300 font-mono tracking-tight">
                &ldquo;{profile.companyTagline}&rdquo;
              </p>
              <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
                WebCraft Studios is a premier technology and creative design studio. We partner with forward-thinking enterprises, digital startups, and ambitious founders to build high-performance software, AI-powered workflows, and transformative digital experiences.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-5 pt-2">
              <div className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-2">
                <div className="flex items-center gap-2 text-blue-400">
                  <Zap className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">ENGINEERING SPEED</span>
                </div>
                <p className="text-xs text-gray-400">
                  Sub-second web architectures, type-safe APIs, and zero-bloat codebase deliveries.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-2">
                <div className="flex items-center gap-2 text-sky-400">
                  <Layers className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">COHESIVE SYSTEMS</span>
                </div>
                <p className="text-xs text-gray-400">
                  Flawless synchronization between Figma design tokens and production components.
                </p>
              </div>

              <div className="p-4 rounded-xl bg-white/5 border border-white/8 space-y-2">
                <div className="flex items-center gap-2 text-emerald-400">
                  <ShieldCheck className="w-4 h-4" />
                  <span className="text-xs font-mono font-semibold">ENTERPRISE SECURITY</span>
                </div>
                <p className="text-xs text-gray-400">
                  Strict authorization schemes, sanitization standards, and resilient infrastructure.
                </p>
              </div>
            </div>

            <div className="space-y-3 pt-2">
              <h4 className="text-xs font-mono text-gray-400 uppercase tracking-widest">
                Agency Capabilities &amp; Specialized Services:
              </h4>
              <div className="flex flex-wrap gap-2">
                {webCraftServices.map((service) => (
                  <button
                    key={service}
                    onClick={() => openChat(`Tell me about WebCraft Studios' ${service} service.`)}
                    className="px-3 py-1.5 rounded-lg text-xs font-medium bg-[#171C28] text-gray-300 border border-white/10 hover:border-blue-500/40 hover:text-white transition-colors cursor-pointer"
                  >
                    {service}
                  </button>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap items-center gap-4">
              <button
                onClick={() => openChat('How does working with WebCraft Studios Pvt. Ltd. work?')}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-black bg-gradient-to-r from-amber-400 to-yellow-500 hover:from-amber-300 hover:to-yellow-400 shadow-lg transition-all cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Ask AI About Agency Retainers</span>
              </button>

              <Link
                href="/contact?service=Digital+Solutions+%26+Consulting"
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl text-sm font-semibold text-white bg-blue-600 hover:bg-blue-500 shadow-xl shadow-blue-600/30 transition-all"
              >
                <span>Inquire Directly</span>
                <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
