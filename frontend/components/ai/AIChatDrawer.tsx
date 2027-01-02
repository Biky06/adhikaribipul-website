'use client';

import React, { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  Send,
  Sparkles,
  Loader2,
  ArrowUpRight,
  Bot,
  RotateCcw,
  Maximize2,
  Clock,
} from 'lucide-react';
import { useAIChat } from './AIChatContext';

export function FormattedMessage({ text }: { text: string }) {
  const lines = text.split('\n');
  return (
    <div className="space-y-1.5">
      {lines.map((line, i) => {
        if (!line.trim()) return <div key={i} className="h-1" />;
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={i} className="leading-relaxed">
            {parts.map((part, j) => {
              if (part.startsWith('**') && part.endsWith('**')) {
                return (
                  <strong key={j} className="font-semibold text-white">
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <span key={j}>{part}</span>;
            })}
          </p>
        );
      })}
    </div>
  );
}

export const AIChatDrawer: React.FC = () => {
  const pathname = usePathname();
  const { isOpen, messages, loading, activeMode, openChat, closeChat, sendMessage, resetChat } =
    useAIChat();
  const [input, setInput] = useState('');
  const bottomRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 200);
    }
  }, [isOpen]);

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

  // Hide floating trigger button when already on dedicated /ai page (drawer still works if opened)
  const showFloatingBubble = pathname !== '/ai' && !isOpen;

  return (
    <>
      {/* Floating AI Launch Button */}
      <AnimatePresence>
        {showFloatingBubble && (
          <motion.button
            initial={{ opacity: 0, scale: 0.85, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 16 }}
            onClick={() => openChat()}
            className="fixed bottom-6 right-6 z-40 group flex items-center gap-2.5 pl-3.5 pr-4 py-3 rounded-full bg-gradient-to-r from-blue-600 to-sky-500 text-white shadow-[0_10px_35px_rgba(59,130,246,0.45)] hover:shadow-[0_14px_45px_rgba(59,130,246,0.65)] border border-white/20 transition-all cursor-pointer"
            aria-label="Open ADK NOVA Assistant"
          >
            <span className="relative flex h-7 w-7 items-center justify-center rounded-full bg-white/15">
              <Sparkles className="w-4 h-4 text-amber-300" />
              <span className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-400 border-2 border-blue-600 animate-pulse" />
            </span>
            <span className="text-xs sm:text-sm font-semibold tracking-wide">
              Ask ADK NOVA
            </span>
          </motion.button>
        )}
      </AnimatePresence>

      {/* Slide-over Chat Drawer */}
      <AnimatePresence>
        {isOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeChat}
              className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ opacity: 0, y: 28, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 28, scale: 0.96 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[420px] h-[min(620px,calc(100vh-3rem))] flex flex-col rounded-2xl bg-[#0C0F16] border border-white/12 shadow-[0_30px_90px_rgba(0,0,0,0.85)] overflow-hidden"
              aria-label="ADK NOVA Assistant"
            >
              {/* Header */}
              <div className="flex items-center justify-between px-4 py-3.5 border-b border-white/8 bg-[#080A0F] shrink-0">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-600 via-sky-500 to-amber-400 p-[1px]">
                    <div className="w-full h-full rounded-[11px] bg-[#0B0E14] flex items-center justify-center">
                      <Bot className="w-4 h-4 text-blue-400" />
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-2">
                      <h3 className="text-sm font-semibold text-white">ADK NOVA</h3>
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/25">
                        {activeMode === 'openai' ? 'OpenAI' : activeMode === 'gemini' ? 'Gemini' : 'Live'}
                      </span>
                    </div>
                    <p className="text-[11px] text-gray-400">
                      Services • Scoping • WebCraft Studios
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1">
                  <Link
                    href="/ai"
                    onClick={closeChat}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/8 transition-colors"
                    title="Open full-screen ADK NOVA workspace"
                  >
                    <Maximize2 className="w-4 h-4" />
                  </Link>
                  <button
                    onClick={resetChat}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                    title="Reset conversation"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={closeChat}
                    className="p-1.5 rounded-lg text-gray-400 hover:text-white hover:bg-white/8 transition-colors cursor-pointer"
                    aria-label="Close AI chat"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Message Feed */}
              <div className="flex-1 overflow-y-auto px-4 py-4 space-y-4">
                {messages.map((msg) => (
                  <div key={msg.id} className="space-y-2.5">
                    <div className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                      <div
                        className={`max-w-[86%] px-3.5 py-2.5 rounded-2xl text-[13px] ${
                          msg.role === 'user'
                            ? 'bg-blue-600 text-white rounded-br-sm'
                            : 'bg-[#151924] text-gray-200 border border-white/8 rounded-bl-sm'
                        }`}
                      >
                        <FormattedMessage text={msg.content} />
                      </div>
                    </div>

                    {/* Matched Service Cards inside AI reply */}
                    {msg.matchedServices && msg.matchedServices.length > 0 && (
                      <div className="space-y-2 pl-1">
                        {msg.matchedServices.map((svc) => (
                          <div
                            key={svc.id}
                            className="p-3 rounded-xl bg-[#10141E] border border-blue-500/20 space-y-2"
                          >
                            <div className="flex items-center justify-between gap-2">
                              <span className="text-xs font-semibold text-white">
                                {svc.number}. {svc.title}
                              </span>
                              <span className="inline-flex items-center gap-1 text-[10px] font-mono text-amber-300">
                                <Clock className="w-3 h-3" />
                                {svc.timeline}
                              </span>
                            </div>
                            <p className="text-[11px] text-gray-400 leading-snug">{svc.shortDesc}</p>
                            <div className="flex items-center gap-2 pt-0.5">
                              <Link
                                href={`/services#${svc.id}`}
                                onClick={closeChat}
                                className="text-[11px] font-medium text-blue-400 hover:text-blue-300 inline-flex items-center gap-1"
                              >
                                Full Scope <ArrowUpRight className="w-3 h-3" />
                              </Link>
                              <span className="text-gray-600">•</span>
                              <Link
                                href={`/contact?service=${encodeURIComponent(svc.title)}`}
                                onClick={closeChat}
                                className="text-[11px] font-medium text-emerald-400 hover:text-emerald-300 inline-flex items-center gap-1"
                              >
                                Request Quote <ArrowUpRight className="w-3 h-3" />
                              </Link>
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Follow-up Suggestion Chips */}
                    {msg.role === 'assistant' &&
                      msg.followUps &&
                      msg.followUps.length > 0 &&
                      msg.id === messages[messages.length - 1]?.id &&
                      !loading && (
                        <div className="flex flex-wrap gap-1.5 pt-1">
                          {msg.followUps.map((q) => (
                            <button
                              key={q}
                              onClick={() => sendMessage(q)}
                              className="px-2.5 py-1 rounded-full text-[11px] bg-blue-500/10 border border-blue-500/25 text-blue-300 hover:bg-blue-500/20 transition-colors cursor-pointer"
                            >
                              {q}
                            </button>
                          ))}
                        </div>
                      )}
                  </div>
                ))}

                {loading && (
                  <div className="flex justify-start">
                    <div className="px-3.5 py-2.5 rounded-2xl rounded-bl-sm bg-[#151924] border border-white/8 flex items-center gap-2">
                      <Loader2 className="w-3.5 h-3.5 text-blue-400 animate-spin" />
                      <span className="text-xs text-gray-400">ADK NOVA is thinking...</span>
                    </div>
                  </div>
                )}

                <div ref={bottomRef} />
              </div>

              {/* Input Form */}
              <form
                onSubmit={handleSubmit}
                className="px-3.5 py-3 border-t border-white/8 bg-[#080A0F] shrink-0 space-y-2"
              >
                <div className="flex items-center gap-2 bg-[#141822] border border-white/10 rounded-xl px-3 py-2 focus-within:border-blue-500/60 transition-colors">
                  <input
                    ref={inputRef}
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Ask about services, stack, timelines..."
                    disabled={loading}
                    className="flex-1 bg-transparent text-sm text-white placeholder-gray-500 outline-none disabled:opacity-50"
                  />
                  <button
                    type="submit"
                    disabled={!input.trim() || loading}
                    className="p-2 rounded-lg bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer"
                    aria-label="Send message"
                  >
                    <Send className="w-3.5 h-3.5 text-white" />
                  </button>
                </div>
                <div className="flex items-center justify-between text-[10px] text-gray-500 px-1">
                  <span>adhikaribipul.com.np • ADK NOVA</span>
                  <Link
                    href="/contact"
                    onClick={closeChat}
                    className="text-blue-400 hover:text-blue-300 font-medium"
                  >
                    Direct Contact →
                  </Link>
                </div>
              </form>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};
