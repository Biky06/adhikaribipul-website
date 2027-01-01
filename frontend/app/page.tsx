'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { ArrowUpRight, ArrowRight, Code2, Sparkles, Bot, Send } from 'lucide-react';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { HeroInteractive } from '@/components/sections/HeroInteractive';
import { Marquee } from '@/components/sections/Marquee';
import { EditorialIntro } from '@/components/sections/EditorialIntro';
import { WebCraftShowcase } from '@/components/sections/WebCraftShowcase';
import { ServicesHoverList } from '@/components/sections/ServicesHoverList';
import { Testimonials } from '@/components/sections/Testimonials';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { AvailabilityBadge } from '@/components/ui/AvailabilityBadge';
import { useSiteContent } from '@/components/cms/PublicContentProvider';
import { useAIChat } from '@/components/ai/AIChatContext';
import { Reveal, EXPO_EASE } from '@/components/ui/MotionPrimitives';
import { asset } from '@/lib/asset';

export default function HomePage() {
  const { openChat } = useAIChat();
  const [heroPrompt, setHeroPrompt] = useState('');
  const { projects, settings } = useSiteContent();
  const profile = settings.profile;

  const featuredProjects = projects.filter((p) => p.featured);
  const largeProject = featuredProjects[0] || projects[0];
  const supportingProjects = featuredProjects.slice(1, 3);

  const handleHeroAsk = (e: React.FormEvent) => {
    e.preventDefault();
    const q = heroPrompt.trim() || 'What services does Bipul offer and how can we work together?';
    setHeroPrompt('');
    openChat(q);
  };

  return (
    <div className="flex flex-col gap-0 overflow-hidden">
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[92vh] flex items-center justify-center pt-10 pb-20 px-4 sm:px-6 lg:px-8 bg-grid-pattern overflow-hidden">
        <div className="hero-glow absolute inset-0 pointer-events-none -z-10" />
        {/* Animated floating background orbs */}
        <div className="animate-float-slow absolute top-16 left-[8%] w-72 h-72 rounded-full bg-blue-600/10 blur-[110px] pointer-events-none -z-10" />
        <div className="animate-float-slow absolute bottom-12 right-[10%] w-80 h-80 rounded-full bg-amber-500/8 blur-[120px] pointer-events-none -z-10" />

        <div className="max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
            {/* Left Column */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, ease: EXPO_EASE }}
              className="lg:col-span-6 space-y-6 sm:space-y-7"
            >
              {/* Founder Identity + Official Domain Pill */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.5, delay: 0.1, ease: EXPO_EASE }}
                className="inline-flex items-center gap-3 p-1.5 pr-4 rounded-full bg-[#10141E]/90 border border-white/12 shadow-lg backdrop-blur-md"
              >
                <Image
                  src={asset(profile.photo || '/bipul-adhikari.jpg')}
                  alt={profile.name}
                  width={34}
                  height={34}
                  className="w-8 h-8 rounded-full object-cover border border-amber-400/60"
                />
                <div className="flex items-center gap-2 text-xs font-mono text-gray-200">
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                  <span>{profile.domain}</span>
                </div>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-extrabold tracking-tight text-white leading-[1.07]">
                Building Digital Experiences{' '}
                <span className="animate-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
                  Where Code Meets Creativity.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-gray-300 max-w-xl leading-relaxed">
                {profile.role}. As the {profile.founderTitle} of{' '}
                <strong className="text-white font-medium">{profile.companyName}</strong>, I engineer high-performance software systems, AI assistants, UI/UX architectures, and enduring brand identities.
              </p>

              <AvailabilityBadge />

              {/* Inline Interactive AI Search Bar (First Talk With AI!) */}
              <form
                onSubmit={handleHeroAsk}
                className="p-1.5 rounded-2xl bg-[#0D111A]/95 border border-amber-500/30 shadow-[0_12px_40px_rgba(0,0,0,0.5)] flex items-center gap-2 max-w-xl focus-within:border-amber-400/70 transition-colors"
              >
                <div className="pl-2.5 text-amber-400 shrink-0">
                  <Bot className="w-4 h-4" />
                </div>
                <input
                  type="text"
                  value={heroPrompt}
                  onChange={(e) => setHeroPrompt(e.target.value)}
                  placeholder="Ask ADK NOVA about web dev, SaaS MVPs, UI/UX, or timelines..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-white placeholder-gray-400 outline-none py-2"
                />
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 to-yellow-500 hover:from-amber-400 hover:to-yellow-400 text-black text-xs font-semibold shrink-0 transition-all cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI</span>
                  <Send className="w-3 h-3 hidden sm:inline" />
                </button>
              </form>

              {/* Primary Navigation CTAs */}
              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <Button href="/services" variant="primary" size="lg" icon={<ArrowRight className="w-4 h-4" />}>
                  Explore Services
                </Button>

                <Button href="/projects" variant="secondary" size="lg" icon={<ArrowUpRight className="w-4 h-4" />}>
                  View Work
                </Button>

                <Button href="/ai" variant="outline" size="lg" icon={<Sparkles className="w-4 h-4 text-amber-300" />}>
                  Open AI Studio
                </Button>
              </div>

              {/* Stats Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-6 border-t border-white/8">
                {profile.stats.map((stat, idx) => (
                  <motion.div
                    key={stat.label}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.45, delay: 0.25 + idx * 0.08, ease: EXPO_EASE }}
                    className="space-y-0.5"
                  >
                    <span className="text-xl sm:text-2xl font-bold font-mono text-white">
                      {stat.value}
                    </span>
                    <p className="text-xs text-gray-400 leading-tight">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Right Column: Interactive Code & AI Workspace */}
            <div className="lg:col-span-6 space-y-4">
              <HeroInteractive />

              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.4, ease: EXPO_EASE }}
                className="glass-card p-4 rounded-2xl flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-amber-300 shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold text-white">
                      Personal AI Concierge — {profile.domain}
                    </p>
                    <p className="text-[11px] text-gray-400">
                      Instant answers on all 8 services, deliverables &amp; project scoping.
                    </p>
                  </div>
                </div>
                <Link
                  href="/ai"
                  className="inline-flex items-center justify-center gap-1.5 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white shrink-0 transition-colors"
                >
                  <span>Full AI Page</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. INFINITE SKILLS MARQUEE */}
      <Marquee />

      {/* 3. EDITORIAL INTRODUCTION */}
      <EditorialIntro />

      {/* 4. INTERACTIVE SERVICES HOVER LIST */}
      <ServicesHoverList />

      {/* 5. SELECTED WORK SECTION */}
      {largeProject && (
        <section id="work" className="py-24 sm:py-28 relative bg-[#06070A] border-t border-white/8">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 pb-4 border-b border-white/8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
                  <Code2 className="w-3.5 h-3.5" />
                  <span>Selected Portfolio Work</span>
                </div>
                <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white">
                  Featured Engineering &amp; Design.
                </h2>
              </div>
              <Link
                href="/projects"
                className="inline-flex items-center gap-2 text-sm font-semibold text-blue-400 hover:text-blue-300 transition-colors"
              >
                <span>Explore All Projects</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </Reveal>

            <div className="space-y-8">
              <ProjectCard project={largeProject} layout="featured-large" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {supportingProjects.map((proj) => (
                  <ProjectCard key={proj.id} project={proj} layout="horizontal" />
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 6. WEBCRAFT STUDIOS SECTION */}
      <WebCraftShowcase />

      {/* 7. CLIENT TESTIMONIALS (CMS-managed) */}
      <Testimonials />

      {/* 8. CLOSING CONVERSATION CTA */}
      <section className="py-24 sm:py-28 relative bg-gradient-to-b from-[#06070A] via-[#0B0F18] to-[#06070A] overflow-hidden">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-7 relative z-10">
          <Reveal>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{profile.domain} — Start With AI Or Direct Inquiry</span>
            </div>
          </Reveal>

          <Reveal delay={0.08}>
            <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-tight">
              Have an ambitious idea?<br />
              <span className="animate-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
                Let&apos;s build something exceptional.
              </span>
            </h2>
          </Reveal>

          <Reveal delay={0.14}>
            <p className="text-base sm:text-lg text-gray-300 max-w-2xl mx-auto leading-relaxed">
              Chat with ADK NOVA right now to explore services and scope your project, or send a direct inquiry to start collaborating.
            </p>
          </Reveal>

          <Reveal delay={0.2}>
            <div className="flex flex-wrap items-center justify-center gap-4 pt-3">
              <Button
                variant="gold"
                size="lg"
                icon={<Sparkles className="w-4 h-4" />}
                iconPosition="left"
                onClick={() => openChat('Help me plan my project with Bipul Adhikari.')}
              >
                Chat With ADK NOVA
              </Button>
              <Button href="/contact" variant="primary" size="lg" icon={<ArrowUpRight className="w-4 h-4" />}>
                Direct Contact Form
              </Button>
              <Button href="/about" variant="secondary" size="lg">
                About Bipul
              </Button>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
