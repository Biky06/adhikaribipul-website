'use client';

import React, { useState } from 'react';
import { ProjectCategory } from '@/lib/data/projects';
import { ProjectCard } from '@/components/ui/ProjectCard';
import { Code2, Filter, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useAIChat } from '@/components/ai/AIChatContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { useSiteContent } from '@/components/cms/PublicContentProvider';

const categories: ProjectCategory[] = [
  'All',
  'Software Development',
  'Web Development',
  'UI/UX',
  'Digital Product',
  'Brand Identity',
];

export default function ProjectsPage() {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>('All');
  const { openChat } = useAIChat();
  const { projects, settings } = useSiteContent();
  const profile = settings.profile;

  const filteredProjects =
    selectedCategory === 'All'
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <div className="py-12 sm:py-20 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto space-y-14">
      <Reveal className="space-y-4 max-w-3xl">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
          <Code2 className="w-3.5 h-3.5" />
          <span>Engineered Systems &amp; Visual Design • {profile.domain}</span>
        </div>
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white leading-tight">
          Selected Works &amp;<br />
          <span className="animate-gradient-text text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-amber-300">
            Digital Products.
          </span>
        </h1>
        <p className="text-base sm:text-lg text-gray-300 leading-relaxed">
          Enterprise client portals, design systems, edge telemetry platforms, and brand identities crafted by {profile.name} and {profile.companyName}. Open any build to read the full case study.
        </p>
      </Reveal>

      {/* Animated Category Filter */}
      <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-white/8">
        <div className="flex items-center gap-1.5 text-xs font-mono text-gray-400 mr-2">
          <Filter className="w-3.5 h-3.5" />
          <span>FILTER:</span>
        </div>
        {categories.map((cat) => {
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
                  layoutId="project-filter-pill"
                  transition={{ type: 'spring', stiffness: 330, damping: 28 }}
                  className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/25 -z-10"
                />
              )}
              <span>{cat}</span>
            </button>
          );
        })}
      </div>

      {/* Grid */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <AnimatePresence mode="popLayout">
          {filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} layout="horizontal" />
          ))}
        </AnimatePresence>
      </motion.div>

      <Reveal className="glass-card p-8 sm:p-12 rounded-3xl text-center space-y-4 max-w-3xl mx-auto">
        <h2 className="text-2xl font-bold text-white tracking-tight">
          Want to build a custom product like these?
        </h2>
        <p className="text-sm text-gray-300">
          Discuss your project goals with ADK NOVA for instant scope suggestions, or reach out directly.
        </p>
        <div className="pt-2 flex flex-wrap items-center justify-center gap-3">
          <Button
            variant="gold"
            size="md"
            icon={<Sparkles className="w-4 h-4" />}
            iconPosition="left"
            onClick={() => openChat('I saw your portfolio projects and want to build something similar.')}
          >
            Scope With ADK NOVA
          </Button>
          <Button href="/contact" variant="primary" size="md">
            Discuss Your Project Scope
          </Button>
        </div>
      </Reveal>
    </div>
  );
}
