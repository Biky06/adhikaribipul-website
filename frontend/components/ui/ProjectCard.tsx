'use client';

import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Sparkles, BookOpen } from 'lucide-react';
import { Project } from '@/lib/data/projects';
import { GithubIcon } from '@/components/ui/Icons';
import { useAIChat } from '@/components/ai/AIChatContext';
import { motion } from 'framer-motion';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';

interface ProjectCardProps {
  project: Project;
  layout?: 'featured-large' | 'horizontal' | 'compact';
}

export const ProjectCard: React.FC<ProjectCardProps> = ({ project, layout = 'horizontal' }) => {
  const { openChat } = useAIChat();
  const isFeaturedLarge = layout === 'featured-large';
  const caseStudyHref = `/projects/${project.slug}`;

  return (
    <motion.article
      id={project.slug}
      layout
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.55, ease: EXPO_EASE }}
      whileHover={{ y: -4 }}
      className={`glass-card group rounded-3xl overflow-hidden relative ${
        isFeaturedLarge ? 'p-8 sm:p-10 lg:p-12' : 'p-6 sm:p-8 flex flex-col justify-between'
      }`}
    >
      <div
        className="absolute top-0 right-0 w-72 h-72 rounded-full blur-[110px] opacity-15 group-hover:opacity-30 transition-opacity duration-500 pointer-events-none"
        style={{ backgroundColor: project.accentColor || '#3B82F6' }}
      />

      <div
        className={`relative z-10 ${
          isFeaturedLarge ? 'grid grid-cols-1 lg:grid-cols-12 gap-8 items-center' : 'space-y-5'
        }`}
      >
        <div className={isFeaturedLarge ? 'lg:col-span-7 space-y-5' : 'space-y-4'}>
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25">
              {project.category}
            </span>
            <span className="text-xs font-mono text-gray-500">{project.year}</span>
          </div>

          <h3
            className={`${
              isFeaturedLarge ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'
            } font-bold text-white tracking-tight group-hover:text-blue-300 transition-colors`}
          >
            <Link href={caseStudyHref}>{project.title}</Link>
          </h3>

          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            {isFeaturedLarge ? project.fullDescription : project.shortDescription}
          </p>

          {project.metrics && (
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-xs font-mono">
              <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
              <span>{project.metrics}</span>
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 pt-1">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="px-2.5 py-1 rounded-lg text-xs font-mono bg-[#151A26] text-gray-300 border border-white/5"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div
          className={
            isFeaturedLarge
              ? 'lg:col-span-5 space-y-5 bg-[#080B10]/90 border border-white/8 rounded-2xl p-6'
              : 'pt-5 mt-5 border-t border-white/8 space-y-4'
          }
        >
          {project.deliverables && (
            <div className="space-y-2">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Key Deliverables
              </span>
              <ul className="space-y-1.5">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-center gap-2 text-xs text-gray-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2.5 pt-2">
            <Link
              href={caseStudyHref}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-medium text-white transition-colors cursor-pointer"
            >
              <BookOpen className="w-3.5 h-3.5 text-blue-400" />
              <span>Case Study</span>
            </Link>

            <button
              onClick={() =>
                openChat(`Tell me how Bipul built "${project.title}" and how I can request something similar.`)
              }
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/25 text-xs font-medium text-amber-300 transition-colors cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>Ask AI</span>
            </button>

            {project.liveUrl && project.liveUrl !== '#' && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-blue-400 hover:text-blue-300 px-1"
              >
                <span>Live</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-white px-1"
              >
                <GithubIcon className="w-3.5 h-3.5" />
                <span>Code</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </motion.article>
  );
};
