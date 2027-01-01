'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  Sparkles,
  Send,
  Loader2,
  Bot,
  RotateCcw,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  MessageSquarePlus,
} from 'lucide-react';
import { useAIChat } from '@/components/ai/AIChatContext';
import { FormattedMessage } from '@/components/ai/AIChatDrawer';
import { useSiteContent } from '@/components/cms/PublicContentProvider';
import { motion } from 'framer-motion';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';
import { asset } from '@/lib/asset';

const QUICK_TOPICS = [
  {
    label: 'All 8 Services Overview',
    prompt: 'What services do Bipul Adhikari and WebCraft Studios offer?',
  },
  {
    label: 'Build a Website / Next.js App',
    prompt: 'Tell me about your Web Development service, deliverables, tech stack, and timeline.',
  },
  {
    label: 'SaaS Product & Startup MVP',
    prompt: 'How do you build SaaS Products & MVPs and how long does launch take?',
  },
  {
    label: 'UI/UX Design & Branding',
    prompt: 'What is included in your UI/UX Design and Branding & Graphic Design services?',
  },
  {
    label: 'AI & Workflow Automation',
    prompt: 'Can Bipul build a custom AI assistant or workflow automation for my business?',
  },
  {
    label: 'Pricing & Engagement Process',
    prompt: 'How does pricing work and what is your 7-step delivery process?',
  },
];

export default function AdkNovaPage() {
  const { messages, loading, activeMode, sendMessage, resetChat } = useAIChat();
  const { services, settings } = useSiteContent();
  const profile = settings.profile;
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, loading]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim() || loading) return;
    const text = input;
    setInput('');
    sendMessage(text);
  };

  // Build concise summary of user messages so user can carry AI context directly to /contact
  const userSummary = messages
    .filter((m) => m.role === 'user')
    .map((m) => m.content)
    .join(' | ');

  return (
    <div className="py-10 sm:py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Personal Website AI • {profile.domain}</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
            Talk With{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-blue-400 to-sky-300">
              ADK NOVA
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 max-w-2xl">
            Ask anything about Bipul Adhikari&apos;s services, WebCraft Studios Pvt. Ltd., deliverables, timelines, or describe your project idea to get an instant recommendation.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={resetChat}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#111520] hover:bg-[#171C2B] border border-white/10 text-xs font-medium text-gray-300 cursor-pointer transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>New Chat</span>
          </button>
          <Link
            href={
              userSummary
                ? `/contact?summary=${encodeURIComponent(`From ADK NOVA chat: ${userSummary}`)}`
                : '/contact'
            }
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
          >
            <MessageSquarePlus className="w-3.5 h-3.5" />
            <span>Send Inquiry to Bipul</span>
          </Link>
        </div>
      </div>

      {/* Main Split AI Workspace */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Quick Service Topics */}
        <aside className="lg:col-span-4 space-y-5">
          <div className="p-5 rounded-3xl bg-[#0D1017] border border-white/10 space-y-4">
            <div className="flex items-center gap-3 pb-3 border-b border-white/8">
              <Image
                src={asset('/logo.png')}
                alt="Bipul Adhikari"
                width={38}
                height={38}
                className="w-9 h-9 object-contain"
              />
              <div>
                <p className="text-sm font-semibold text-white">Client Service Advisor</p>
                <p className="text-[11px] text-emerald-400 font-mono">
                  {activeMode === 'gemini' ? 'Powered by Gemini 3.8 Flash' : 'ADK NOVA Knowledge Engine'}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
                Ask About a Topic
              </p>
              <div className="space-y-1.5">
                {QUICK_TOPICS.map((topic) => (
                  <button
                    key={topic.label}
                    onClick={() => sendMessage(topic.prompt)}
                    disabled={loading}
                    className="w-full text-left px-3.5 py-2.5 rounded-xl bg-[#131723] hover:bg-blue-600/15 border border-white/6 hover:border-blue-500/40 text-xs font-medium text-gray-200 transition-all flex items-center justify-between gap-2 cursor-pointer disabled:opacity-50"
                  >
                    <span>{topic.label}</span>
                    <ArrowUpRight className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Service Directory Pills */}
          <div className="p-5 rounded-3xl bg-[#0D1017] border border-white/10 space-y-3">
            <p className="text-xs font-mono uppercase tracking-wider text-gray-400">
              Jump to Specific Service
            </p>
            <div className="flex flex-wrap gap-1.5">
              {services.map((svc) => (
                <button
                  key={svc.id}
                  onClick={() =>
                    sendMessage(`Tell me everything about ${svc.title} (deliverables, tech stack, timeline).`)
                  }
                  disabled={loading}
                  className="px-2.5 py-1.5 rounded-lg bg-[#141824] hover:bg-amber-500/15 border border-white/8 hover:border-amber-500/35 text-[11px] font-medium text-gray-300 hover:text-amber-200 transition-colors cursor-pointer"
                >
                  {svc.number}. {svc.title}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Chat Area */}
        <div className="lg:col-span-8 flex flex-col h-[660px] rounded-3xl bg-[#0D1017] border border-white/10 shadow-2xl overflow-hidden">
          {/* Chat Header */}
          <div className="px-5 py-3.5 bg-[#080A0F] border-b border-white/8 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-lg bg-blue-600/20 border border-blue-500/30 flex items-center justify-center text-blue-400">
                <Bot className="w-4 h-4" />
              </div>
              <div>
                <span className="text-sm font-semibold text-white block">ADK NOVA Conversation</span>
                <span className="text-[11px] text-gray-400">Instant service details &amp; project scoping</span>
              </div>
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              Online
            </span>
          </div>

          {/* Messages Feed */}
          <div className="flex-1 overflow-y-auto p-5 space-y-5">
            {messages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.25, ease: EXPO_EASE }}
                className="space-y-3"
              >
                <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div
                    className={`max-w-[85%] px-4 py-3 rounded-2xl text-sm ${
                      msg.role === 'user'
                        ? 'bg-blue-600 text-white rounded-br-sm'
                        : 'bg-[#151925] text-gray-200 border border-white/8 rounded-bl-sm'
                    }`}
                  >
                    <FormattedMessage text={msg.content} />
                  </div>
                </div>

                {/* Rich Service Recommendation Cards */}
                {msg.matchedServices && msg.matchedServices.length > 0 && (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pl-1">
                    {msg.matchedServices.map((svc) => (
                      <div
                        key={svc.id}
                        className="p-4 rounded-2xl bg-[#10141F] border border-blue-500/25 space-y-2.5"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-bold text-white">
                            {svc.number}. {svc.title}
                          </span>
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-300">
                            <Clock className="w-3 h-3" />
                            {svc.timeline}
                          </span>
                        </div>
                        <ul className="space-y-1">
                          {svc.deliverables.slice(0, 3).map((d) => (
                            <li key={d} className="flex items-center gap-1.5 text-[11px] text-gray-300">
                              <CheckCircle2 className="w-3 h-3 text-blue-400 shrink-0" />
                              <span>{d}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="flex items-center gap-3 pt-1 border-t border-white/6">
                          <Link
                            href={`/services#${svc.id}`}
                            className="text-[11px] font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                          >
                            View Service <ArrowUpRight className="w-3 h-3" />
                          </Link>
                          <Link
                            href={`/contact?service=${encodeURIComponent(svc.title)}`}
                            className="text-[11px] font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                          >
                            Book / Inquire <ArrowUpRight className="w-3 h-3" />
                          </Link>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {/* Follow-up Buttons */}
                {msg.role === 'assistant' &&
                  msg.followUps &&
                  msg.followUps.length > 0 &&
                  msg.id === messages[messages.length - 1]?.id &&
                  !loading && (
                    <div className="flex flex-wrap gap-2">
                      {msg.followUps.map((q) => (
                        <button
                          key={q}
                          onClick={() => sendMessage(q)}
                          className="px-3 py-1.5 rounded-full text-xs bg-blue-500/10 border border-blue-500/25 text-blue-300 hover:bg-blue-500/20 transition-colors cursor-pointer"
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  )}
              </motion.div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-[#151925] border border-white/8 flex items-center gap-2">
                  <Loader2 className="w-4 h-4 text-blue-400 animate-spin" />
                  <span className="text-xs text-gray-400">ADK NOVA is preparing your answer...</span>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-4 border-t border-white/8 bg-[#080A0F] shrink-0"
          >
            <div className="flex items-center gap-2.5 bg-[#141824] border border-white/10 rounded-2xl px-4 py-2.5 focus-within:border-blue-500/60 transition-colors">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask ADK NOVA about web development, UI/UX, SaaS MVPs, AI automation, or your project..."
                disabled={loading}
                className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none disabled:opacity-50"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed text-xs font-semibold text-white transition-colors cursor-pointer"
              >
                <span>Send</span>
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
