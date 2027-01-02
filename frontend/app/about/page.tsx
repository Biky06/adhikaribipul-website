'use client';

import React from 'react';
import Image from 'next/image';
import { Sparkles, Terminal, Compass, Award, ArrowUpRight, MapPin } from 'lucide-react';
import { timelineData } from '@/lib/data/timeline';
import { ProcessFlow } from '@/components/ui/ProcessFlow';
import { SkillCategory } from '@/components/ui/SkillCategory';
import { Button } from '@/components/ui/Button';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useAbout, useProfile } from '@/components/cms/PublicContentProvider';
import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge';
import { motion } from 'framer-motion';
import { Reveal, EXPO_EASE } from '@/components/ui/MotionPrimitives';
import { asset } from '@/lib/asset';

export default function AboutPage() {
  const { openChat } = useAIChat();
  const profile = useProfile();
  const about = useAbout();
  const timeline = about.timeline.length > 0 ? about.timeline : timelineData;

  return (
    <div className="py-12 sm:py-20 space-y-24 sm:space-y-28">
      {/* 1. HERO SECTION WITH PORTRAIT */}
      <section className="relative px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EXPO_EASE }}
            className="lg:col-span-7 space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Profile &amp; Professional Narrative • {profile.domain}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
              More Than Code.<br />
              <span className="animate-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
                More Than Design.
              </span>
            </h1>

            <p className="text-base sm:text-xl text-gray-300 leading-relaxed">
              I am <strong className="text-white">{profile.name}</strong> — {profile.role}, and the {profile.founderTitle} of{' '}
              <span className="text-white font-semibold">{profile.companyName}</span>. My work lives where rigorous systems engineering intersects with intentional, editorial-grade visual design.
            </p>

            <AvailabilityBadge />

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <Button
                variant="gold"
                size="md"
                icon={<Sparkles className="w-4 h-4" />}
                iconPosition="left"
                onClick={() => openChat("Tell me about Bipul Adhikari's background and expertise.")}
              >
                Ask AI About Bipul
              </Button>
              <Button href="/contact" variant="primary" size="md" icon={<ArrowUpRight className="w-4 h-4" />}>
                Start a Project
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.15, ease: EXPO_EASE }}
            className="lg:col-span-5"
          >
            <div className="glass-card relative rounded-3xl overflow-hidden p-3 shadow-2xl">
              <div className="relative aspect-[4/4.5] rounded-2xl overflow-hidden">
                <Image
                  src={asset(profile.photo || '/bipul-adhikari.jpg')}
                  alt={`${profile.name} — ${profile.founderTitle} of ${profile.companyName}`}
                  fill
                  className="object-cover"
                  priority
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#06070A] via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 p-4 rounded-xl bg-[#0A0D14]/90 backdrop-blur-md border border-white/10 space-y-1">
                  <p className="text-sm font-semibold text-white">{profile.name}</p>
                  <p className="text-xs text-blue-300 font-mono">
                    {profile.founderTitle}, {profile.companyName}
                  </p>
                  <p className="text-[11px] text-gray-400 flex items-center gap-1 pt-0.5">
                    <MapPin className="w-3 h-3 text-amber-400" />
                    <span>{profile.location}</span>
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. WHO I AM & PHILOSOPHY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-4 space-y-4">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              Identity &amp; Positioning
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white tracking-tight">
              The Convergence of Engineering &amp; Aesthetic
            </h2>
            <div className="glass-card p-5 rounded-2xl space-y-2.5">
              <span className="text-xs font-mono text-gray-400">Positioning</span>
              <p className="text-sm font-semibold text-white leading-relaxed">{profile.role}</p>
              <div className="pt-2 flex items-center gap-2 text-xs text-amber-300 font-mono">
                <Terminal className="w-3.5 h-3.5" />
                <span>{profile.domain}</span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="lg:col-span-8 space-y-6 text-sm sm:text-base text-gray-300 leading-relaxed">
            {profile.editorialParagraphs.map((para, idx) => (
              <p key={idx} className="border-l-2 border-blue-500/30 pl-6 py-1">
                {para}
              </p>
            ))}
            <blockquote className="glass-card p-6 rounded-2xl border-blue-500/25 text-white font-mono text-base italic">
              &ldquo;{profile.editorialQuote}&rdquo;
            </blockquote>
          </Reveal>
        </div>
      </section>

      {/* 3. VISUAL 7-STEP METHODOLOGY */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <Reveal className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Compass className="w-3.5 h-3.5" />
            <span>Process &amp; Execution</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">My 7-Step Approach</h2>
          <p className="text-sm sm:text-base text-gray-400">
            Click any stage to examine how projects move from initial ambiguity to production software.
          </p>
        </Reveal>

        <ProcessFlow />
      </section>

      {/* 4. SKILLS MATRIX */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-10">
        <Reveal className="space-y-4 max-w-2xl">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Award className="w-3.5 h-3.5" />
            <span>Verified Toolchain</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            Core Competencies &amp; Technologies
          </h2>
        </Reveal>

        <SkillCategory />
      </section>

      {/* 5. CHRONOLOGICAL TIMELINE */}
      <section className="px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-12">
        <Reveal className="space-y-3 max-w-2xl">
          <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
            Milestones &amp; Evolution
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">My Journey</h2>
        </Reveal>

        <div className="space-y-6">
          {timeline.map((item, idx) => (
            <Reveal
              key={item.year}
              delay={idx * 0.08}
              className="glass-card p-6 sm:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-6"
            >
              <div className="lg:col-span-4 space-y-2">
                <span className="inline-block px-3 py-1 rounded-full text-xs font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25">
                  {item.year}
                </span>
                <h3 className="text-xl font-bold text-white">{item.role}</h3>
                <p className="text-sm text-amber-300 font-medium">{item.organization}</p>
              </div>

              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{item.description}</p>
                <ul className="space-y-1.5">
                  {item.highlights.map((h) => (
                    <li key={h} className="text-xs sm:text-sm text-gray-400 flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 mt-1.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {item.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#151924] text-gray-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
