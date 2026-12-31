'use client';

import React, { useState } from 'react';
import { Terminal, Sparkles, Check, Copy, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useAIChat } from '@/components/ai/AIChatContext';

const codeSnippets = {
  aiAgent: `// adk-nova.concierge.ts
import { ADKNOVA, WebCraftStudios } from '@adhikaribipul/core';

export const clientConcierge = ADKNOVA.create({
  domain: 'adhikaribipul.com.np',
  capabilities: [
    'Web & Next.js Architecture',
    'UI/UX Systems & Brand Identity',
    'SaaS MVPs & AI Workflow Automation',
  ],
  onClientQuestion: async (prompt) => {
    return WebCraftStudios.recommendScope(prompt);
  },
});`,
  architecture: `// core-philosophy.ts
import { Engineering, Aesthetics, Business } from '@craft/foundations';

export const digitalExperience = async (vision: Idea) => {
  const system = await Engineering.architect({
    framework: 'Next.js 16 + TypeScript',
    performanceTarget: '99+ Core Web Vitals',
  });

  const identity = Aesthetics.compose({
    visuals: 'Editorial Typography & Spatial Geometry',
    interaction: 'Fluid Spring Physics',
  });

  return Business.scale({ engine: system, brand: identity });
};`,
  venture: `// webcraft-studios.config.ts
export default {
  company: 'WebCraft Studios Pvt. Ltd.',
  founder: 'Bipul Adhikari',
  role: 'Founder & CEO',
  slogan: 'We Craft Ideas Into Reality.',
  offerings: [
    'Enterprise Web Development',
    'Custom Software & APIs',
    'Bespoke UI/UX & Branding',
    'AI Assistants & SaaS MVPs',
  ],
};`,
};

type TabKey = keyof typeof codeSnippets;

export const HeroInteractive: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabKey>('aiAgent');
  const [copied, setCopied] = useState(false);
  const { openChat } = useAIChat();

  const handleCopy = () => {
    navigator.clipboard.writeText(codeSnippets[activeTab]);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.75, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
      className="w-full rounded-2xl bg-[#0D1017] border border-white/10 shadow-[0_24px_60px_rgba(0,0,0,0.65)] overflow-hidden backdrop-blur-xl relative group"
    >
      {/* Titlebar */}
      <div className="flex items-center justify-between px-4 py-3 bg-[#080A0E] border-b border-white/8 select-none">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-amber-400/80" />
          <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
          <span className="ml-2 text-[11px] font-mono text-gray-400 hidden sm:inline-flex items-center gap-1.5">
            <Terminal className="w-3 h-3 text-blue-400" />
            <span>adhikaribipul.com.np</span>
          </span>
        </div>

        <div className="flex items-center gap-1 bg-[#121621] p-1 rounded-lg border border-white/5">
          {(
            [
              ['aiAgent', 'adk-nova.ts'],
              ['architecture', 'craft.ts'],
              ['venture', 'webcraft.ts'],
            ] as [TabKey, string][]
          ).map(([key, label]) => (
            <button
              key={key}
              onClick={() => setActiveTab(key)}
              className={`px-2.5 py-1 rounded text-[11px] font-mono transition-colors cursor-pointer ${
                activeTab === key
                  ? 'bg-blue-600/25 text-blue-300 font-medium border border-blue-500/35'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              {label}
            </button>
          ))}
        </div>

        <button
          onClick={handleCopy}
          className="p-1.5 rounded-md text-gray-400 hover:text-white hover:bg-white/5 transition-colors cursor-pointer"
          title="Copy snippet"
          aria-label="Copy code snippet"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
        </button>
      </div>

      {/* Code Window */}
      <div className="p-4 sm:p-5 font-mono text-xs sm:text-[13px] leading-relaxed overflow-x-auto text-gray-300">
        <pre className="selection:bg-blue-500/30 selection:text-white">
          <code>{codeSnippets[activeTab]}</code>
        </pre>
      </div>

      {/* Interactive AI Launch Strip */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 bg-[#090B10] border-t border-white/8">
        <div className="flex items-center gap-2 text-[11px] font-mono text-gray-300">
          <span className="inline-block w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
          <span>ADK NOVA CONCIERGE READY</span>
        </div>

        <button
          onClick={() => openChat('What services does Bipul offer and how do we start?')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-medium text-amber-300 transition-colors cursor-pointer"
        >
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          <span>Ask AI About Services</span>
          <ArrowUpRight className="w-3 h-3" />
        </button>
      </div>
    </motion.div>
  );
};
