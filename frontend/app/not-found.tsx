'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowLeft, Sparkles, Terminal } from 'lucide-react';
import { useAIChat } from '@/components/ai/AIChatContext';

export default function NotFound() {
  const { openChat } = useAIChat();

  return (
    <div className="min-h-[75vh] flex items-center justify-center px-4 py-20">
      <div className="max-w-lg w-full p-8 sm:p-10 rounded-3xl bg-[#0D1017] border border-white/10 text-center space-y-6">
        <div className="w-12 h-12 rounded-2xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center mx-auto text-blue-400">
          <Terminal className="w-6 h-6" />
        </div>
        <div className="space-y-2">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
            HTTP 404 — Route Not Found
          </span>
          <h1 className="text-3xl font-bold text-white">Page Not Found</h1>
          <p className="text-sm text-gray-400">
            The route you requested doesn&apos;t exist on adhikaribipul.com.np. Return home or ask ADK NOVA to guide you.
          </p>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <Link
            href="/"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-sm font-medium text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Home</span>
          </Link>
          <button
            onClick={() => openChat('Help me find what I need on Bipul Adhikari’s website.')}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-sm font-medium text-amber-300 transition-colors cursor-pointer"
          >
            <Sparkles className="w-4 h-4" />
            <span>Ask ADK NOVA</span>
          </button>
        </div>
      </div>
    </div>
  );
}
