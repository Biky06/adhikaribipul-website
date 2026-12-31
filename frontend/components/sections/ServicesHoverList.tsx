'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Sparkles, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useSiteContent } from '@/components/cms/PublicContentProvider';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';

export const ServicesHoverList: React.FC = () => {
  const { services } = useSiteContent();
  const [activeId, setActiveId] = useState<string>(services[0]?.id ?? '');
  const { openChat } = useAIChat();

  const activeService = services.find((s) => s.id === activeId) || services[0];

  if (!activeService) return null;

  return (
    <section className="py-24 sm:py-28 relative bg-[#06070A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="space-y-4 max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
              <span>Expertise &amp; Capabilities</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
              Tailored services for ambitious products.
            </h2>
          </div>
          <div className="flex flex-col sm:items-end gap-3">
            <p className="text-sm text-gray-400 max-w-md md:text-right">
              Hover or tap any service to examine deliverables—or talk with ADK NOVA for instant personalized advice.
            </p>
            <button
              onClick={() => openChat('Compare your services and help me pick the best fit for my project.')}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-semibold text-amber-300 transition-colors cursor-pointer w-fit"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Talk to AI Service Advisor</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left 01-08 Interactive List */}
          <div className="lg:col-span-7 space-y-2.5">
            {services.map((service) => {
              const isSelected = activeId === service.id;
              return (
                <motion.div
                  key={service.id}
                  onMouseEnter={() => setActiveId(service.id)}
                  onClick={() => setActiveId(service.id)}
                  whileHover={{ x: 4 }}
                  transition={{ duration: 0.2 }}
                  className={`relative group cursor-pointer rounded-2xl p-5 transition-colors duration-300 border overflow-hidden ${
                    isSelected
                      ? 'border-blue-500/45 shadow-xl'
                      : 'bg-[#0B0E15] border-white/6 hover:border-white/15'
                  }`}
                >
                  {isSelected && (
                    <motion.div
                      layoutId="service-active-bg"
                      transition={{ type: 'spring', stiffness: 320, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-r from-[#131826] to-[#0E121D] -z-10"
                    />
                  )}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 sm:gap-5">
                      <span
                        className={`font-mono text-sm sm:text-base transition-colors ${
                          isSelected ? 'text-blue-400 font-bold' : 'text-gray-500 group-hover:text-gray-300'
                        }`}
                      >
                        {service.number}
                      </span>
                      <h3
                        className={`text-lg sm:text-xl font-semibold tracking-tight transition-colors ${
                          isSelected ? 'text-white' : 'text-gray-300 group-hover:text-white'
                        }`}
                      >
                        {service.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-3">
                      <span className="hidden sm:inline text-xs font-mono text-gray-400">
                        {service.category}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${
                          isSelected
                            ? 'bg-blue-600 text-white rotate-45'
                            : 'bg-white/5 text-gray-400 group-hover:bg-white/10 group-hover:text-white'
                        }`}
                      >
                        <ArrowUpRight className="w-4 h-4" />
                      </div>
                    </div>
                  </div>

                  {isSelected && (
                    <div className="lg:hidden mt-4 pt-4 border-t border-white/10 space-y-3">
                      <p className="text-xs sm:text-sm text-gray-300 leading-relaxed">{service.shortDesc}</p>
                      <div className="flex flex-wrap gap-2">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            openChat(`Tell me about ${service.title}: deliverables, stack, and timeline.`);
                          }}
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-amber-500/15 border border-amber-500/30 text-xs font-medium text-amber-300"
                        >
                          <Sparkles className="w-3 h-3" />
                          <span>Ask AI</span>
                        </button>
                        <Link
                          href={`/services#${service.id}`}
                          className="inline-flex items-center gap-1 px-3 py-1.5 rounded-lg bg-blue-600 text-xs font-medium text-white"
                        >
                          <span>Full Details</span>
                        </Link>
                      </div>
                    </div>
                  )}
                </motion.div>
              );
            })}
          </div>

          {/* Right Sticky Preview Drawer */}
          <div className="hidden lg:block lg:col-span-5 sticky top-28">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeService.id}
                initial={{ opacity: 0, y: 14, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -14, scale: 0.98 }}
                transition={{ duration: 0.28, ease: EXPO_EASE }}
                className="glass-card p-8 rounded-3xl shadow-2xl space-y-6 relative overflow-hidden"
              >
                <div
                  className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[90px] opacity-20 pointer-events-none"
                  style={{ backgroundColor: activeService.accentColor }}
                />

                <div className="flex items-center justify-between border-b border-white/8 pb-4 relative z-10">
                  <span className="text-2xl font-mono font-bold text-blue-400">{activeService.number}</span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-mono text-amber-300 bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full">
                    <Clock className="w-3.5 h-3.5" />
                    {activeService.timeline}
                  </span>
                </div>

                <div className="space-y-2.5 relative z-10">
                  <h3 className="text-2xl font-bold text-white">{activeService.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{activeService.fullDesc}</p>
                </div>

                <div className="space-y-2 relative z-10">
                  <span className="text-xs font-mono uppercase text-gray-400">Deliverables</span>
                  <ul className="space-y-1.5">
                    {activeService.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-gray-200">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-1.5 relative z-10">
                  {activeService.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#181D2B] text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="pt-2 grid grid-cols-2 gap-3 relative z-10">
                  <button
                    onClick={() =>
                      openChat(`Give me complete details about ${activeService.title} and how it fits my project.`)
                    }
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 text-xs font-semibold text-amber-300 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask AI Details</span>
                  </button>
                  <Link
                    href={`/services#${activeService.id}`}
                    className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-xs font-semibold text-white transition-colors"
                  >
                    <span>Explore Scope</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  );
};
