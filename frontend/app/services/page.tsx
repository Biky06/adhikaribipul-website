'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Layers, Sparkles, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAIChat } from '@/components/ai/AIChatContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal, EXPO_EASE } from '@/components/ui/MotionPrimitives';
import { useSiteContent } from '@/components/cms/PublicContentProvider';
import { ProjectEstimator } from '@/components/sections/ProjectEstimator';

const serviceCategories = ['All', 'Engineering', 'Design', 'Creative', 'Efficiency', 'Entrepreneurship', 'Strategy'] as const;

export default function ServicesPage() {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const { openChat } = useAIChat();
  const { services, settings } = useSiteContent();
  const profile = settings.profile;

  const visibleServices =
    selectedCategory === 'All'
      ? services
      : services.filter((s) => s.category === selectedCategory);

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-16">
      <Reveal className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
        <div className="space-y-4 max-w-3xl">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Layers className="w-3.5 h-3.5" />
            <span>Technical &amp; Creative Capabilities • {profile.domain}</span>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
            Comprehensive Services for<br />
            <span className="animate-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
              Ambitious Digital Products.
            </span>
          </h1>
          <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
            Explore all {services.length} core capabilities offered directly by {profile.name} and through{' '}
            <strong className="text-white">{profile.companyName}</strong>. Click &ldquo;Ask AI&rdquo; on any service for instant scoping, deliverables, and timeline guidance.
          </p>
        </div>

        <Button
          variant="gold"
          size="lg"
          icon={<Sparkles className="w-4 h-4" />}
          iconPosition="left"
          onClick={() => openChat('Compare your 8 services and help me find the right fit for my project.')}
          className="shrink-0"
        >
          Talk to Service Advisor AI
        </Button>
      </Reveal>

      {/* Animated Category Filters */}
      <div className="flex flex-wrap gap-2 pb-4 border-b border-white/8">
        {serviceCategories.map((cat) => {
          const isActive = selectedCategory === cat;
          return (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`relative px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isActive ? 'text-white' : 'text-gray-400 hover:text-white bg-[#0F1219] border border-white/8'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="service-filter-pill"
                  transition={{ type: 'spring', stiffness: 330, damping: 28 }}
                  className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/25 -z-10"
                />
              )}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Animated Services Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {visibleServices.map((service, idx) => (
            <motion.div
              layout
              key={service.id}
              id={service.id}
              initial={{ opacity: 0, y: 18, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.35, delay: idx * 0.04, ease: EXPO_EASE }}
              whileHover={{ y: -4 }}
              className="glass-card p-7 sm:p-8 rounded-3xl space-y-6 flex flex-col justify-between group relative overflow-hidden"
            >
              <div
                className="absolute -top-16 -right-16 w-48 h-48 rounded-full blur-[90px] opacity-15 group-hover:opacity-30 transition-opacity pointer-events-none"
                style={{ backgroundColor: service.accentColor }}
              />

              <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between border-b border-white/8 pb-4">
                  <span className="text-2xl font-mono font-bold text-blue-400">{service.number}</span>
                  <div className="flex items-center gap-2">
                    <span className="inline-flex items-center gap-1 text-[11px] font-mono px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-300">
                      <Clock className="w-3 h-3" />
                      {service.timeline}
                    </span>
                    <span className="text-xs font-mono px-3 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
                      {service.category}
                    </span>
                  </div>
                </div>

                <h2 className="text-2xl font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors">
                  {service.title}
                </h2>

                <p className="text-sm text-gray-300 leading-relaxed">{service.fullDesc}</p>

                <p className="text-xs text-gray-400 bg-[#111520] border border-white/6 rounded-xl p-3">
                  <strong className="text-gray-200">Ideal for:</strong> {service.idealFor}
                </p>

                <div className="space-y-2 pt-1">
                  <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Deliverables</h3>
                  <ul className="space-y-1.5">
                    {service.deliverables.map((d) => (
                      <li key={d} className="flex items-center gap-2 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-blue-400 shrink-0" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="pt-4 border-t border-white/8 space-y-4 relative z-10">
                <div className="flex flex-wrap gap-1.5">
                  {service.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#161A25] text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    onClick={() =>
                      openChat(
                        `Give me full details about ${service.title}: deliverables, process, tech stack, and how to get started.`
                      )
                    }
                    className="inline-flex items-center justify-center gap-1.5 p-3 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 border border-amber-500/30 transition-all text-xs font-semibold text-amber-300 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Ask AI About {service.title}</span>
                  </button>

                  <Link
                    href={`/contact?service=${encodeURIComponent(service.title)}`}
                    className="inline-flex items-center justify-center gap-1.5 p-3 rounded-xl bg-blue-600 hover:bg-blue-500 transition-all text-xs font-semibold text-white"
                  >
                    <span>Request Quote</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {/* Instant Project Estimator */}
      <div className="space-y-6">
        <Reveal className="space-y-3 max-w-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
            Not sure where your project lands?
          </h2>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Pick a shape, a scope, and a timeline and get an indicative budget and duration in
            seconds. Send the brief straight to Bipul with one click.
          </p>
        </Reveal>
        <ProjectEstimator />
      </div>

      {/* WebCraft Studios Retainer Callout */}
      <Reveal className="glass-card p-8 sm:p-12 rounded-3xl border-blue-500/25 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs font-mono text-blue-400 uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Enterprise Agency Partnership</span>
          </div>
          <span className="text-xs font-mono text-gray-400">{profile.companyName}</span>
        </div>

        <h3 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
          Need a dedicated multidisciplinary engineering &amp; design squad?
        </h3>
        <p className="text-sm sm:text-base text-gray-300 max-w-2xl leading-relaxed">
          Through WebCraft Studios, we assemble dedicated squads to take enterprise web platforms, custom business software, mobile apps, and AI workflows from architecture to continuous deployment.
        </p>

        <div className="pt-2 flex flex-wrap items-center gap-4">
          <Button
            variant="gold"
            size="md"
            icon={<Sparkles className="w-4 h-4" />}
            iconPosition="left"
            onClick={() => openChat('How does a WebCraft Studios agency retainer work?')}
          >
            Ask AI About Retainers
          </Button>
          <Button href="/contact?service=WebCraft+Studios+Agency+Retainer" variant="primary" size="md">
            Schedule Agency Consultation
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
