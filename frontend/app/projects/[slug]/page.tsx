import React from 'react';
import Link from 'next/link';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Calendar,
  Layers,
  User,
} from 'lucide-react';
import { getProjectBySlug, getProjects, getSettings } from '@/lib/cms/store';
import { getProjectSchema, getBreadcrumbSchema, getSiteUrl } from '@/lib/seo';
import { GithubIcon } from '@/components/ui/Icons';
import { Reveal } from '@/components/ui/MotionPrimitives';
import { CaseStudyActions } from '@/components/sections/CaseStudyActions';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return {};

  const { seo } = getSettings();
  const url = getSiteUrl();
  const ogImage = seo.ogImage.startsWith('http') ? seo.ogImage : `${url}${seo.ogImage}`;
  const canonical = `${url}/projects/${project.slug}`;

  return {
    title: `${project.title} — Case Study`,
    description: project.shortDescription,
    keywords: [...project.technologies, project.category, ...seo.keywords],
    alternates: { canonical },
    openGraph: {
      title: `${project.title} — Case Study | ${seo.siteName}`,
      description: project.shortDescription,
      url: canonical,
      type: 'article',
      images: [{ url: ogImage, width: 1200, height: 630, alt: project.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${project.title} — Case Study | ${seo.siteName}`,
      description: project.shortDescription,
      images: [ogImage],
      creator: seo.twitterCreator,
    },
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const allProjects = getProjects();
  const currentIndex = allProjects.findIndex((p) => p.slug === project.slug);
  const prevProject = currentIndex > 0 ? allProjects[currentIndex - 1] : undefined;
  const nextProject =
    currentIndex >= 0 && currentIndex < allProjects.length - 1 ? allProjects[currentIndex + 1] : undefined;
  const accent = project.accentColor || '#3B82F6';

  const projectSchema = getProjectSchema(project);
  const breadcrumbSchema = getBreadcrumbSchema([
    { name: 'Home', path: '/' },
    { name: 'Projects', path: '/projects' },
    { name: project.title, path: `/projects/${project.slug}` },
  ]);

  return (
    <article className="relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      {/* Ambient accent glow */}
      <div
        className="absolute top-0 right-0 w-[32rem] h-[32rem] rounded-full blur-[140px] opacity-15 pointer-events-none"
        style={{ backgroundColor: accent }}
      />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-12 sm:pt-16 pb-24 space-y-14">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs font-mono text-gray-400">
          <Link href="/" className="hover:text-white transition-colors">
            Home
          </Link>
          <span className="text-gray-600">/</span>
          <Link href="/projects" className="hover:text-white transition-colors">
            Projects
          </Link>
          <span className="text-gray-600">/</span>
          <span className="text-gray-300 truncate">{project.title}</span>
        </nav>

        {/* Hero */}
        <Reveal className="space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-blue-500/10 text-blue-400 border border-blue-500/25">
              {project.category}
            </span>
            <span className="text-xs font-mono text-gray-500">{project.year}</span>
            {project.featured && (
              <span className="px-2.5 py-1 rounded-full text-[11px] font-mono bg-amber-500/10 text-amber-300 border border-amber-500/25">
                Featured
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white leading-[1.1]">
            {project.title}
          </h1>

          <p className="text-base sm:text-lg text-gray-300 leading-relaxed max-w-3xl">
            {project.shortDescription}
          </p>

          <div className="flex flex-wrap gap-4 pt-2">
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <User className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{project.role}</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Calendar className="w-4 h-4 text-blue-400 shrink-0" />
              <span>{project.year}</span>
            </div>
          </div>
        </Reveal>

        {/* Metrics highlight */}
        {project.metrics && (
          <Reveal className="glass-card rounded-3xl p-6 sm:p-8 border-l-4" delay={0.05}>
            <div className="flex items-center gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
              <p className="text-sm sm:text-base font-medium text-emerald-200">{project.metrics}</p>
            </div>
          </Reveal>
        )}

        {/* Overview + deliverable/stack sidebar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-7 space-y-5" delay={0.05}>
            <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">Project Overview</h2>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed whitespace-pre-line">
              {project.fullDescription}
            </p>
          </Reveal>

          <Reveal className="lg:col-span-5 space-y-6 bg-[#080B10]/90 border border-white/8 rounded-3xl p-6 sm:p-7" delay={0.1}>
            {project.deliverables && project.deliverables.length > 0 && (
              <div className="space-y-3">
                <span className="flex items-center gap-2 text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  <Layers className="w-3.5 h-3.5" />
                  Key Deliverables
                </span>
                <ul className="space-y-2">
                  {project.deliverables.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-sm text-gray-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-blue-400 shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            <div className="space-y-3">
              <span className="text-[11px] font-mono uppercase tracking-wider text-gray-400">
                Technology Stack
              </span>
              <div className="flex flex-wrap gap-1.5">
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

            {(project.liveUrl || project.githubUrl) && (
              <div className="flex flex-wrap gap-3 pt-1">
                {project.liveUrl && project.liveUrl !== '#' && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>View Live</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </a>
                )}
                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-gray-400 hover:text-white transition-colors"
                  >
                    <GithubIcon className="w-4 h-4" />
                    <span>Source Code</span>
                  </a>
                )}
              </div>
            )}
          </Reveal>
        </div>

        {/* CTA */}
        <Reveal className="glass-card rounded-3xl p-7 sm:p-9 space-y-4" delay={0.05}>
          <h2 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Want results like this?
          </h2>
          <p className="text-sm text-gray-300 max-w-2xl">
            Ask the AI advisor for a tailored breakdown of this build, or reach out directly to scope your
            own project.
          </p>
          <CaseStudyActions title={project.title} />
        </Reveal>

        {/* Prev / Next navigation */}
        {(prevProject || nextProject) && (
          <nav className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-white/8">
            {prevProject ? (
              <Link
                href={`/projects/${prevProject.slug}`}
                className="group glass-card rounded-2xl p-5 space-y-1.5 hover:border-white/20 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400">
                  <ArrowLeft className="w-3.5 h-3.5" />
                  Previous Project
                </span>
                <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {prevProject.title}
                </p>
              </Link>
            ) : (
              <span className="hidden sm:block" />
            )}

            {nextProject && (
              <Link
                href={`/projects/${nextProject.slug}`}
                className="group glass-card rounded-2xl p-5 space-y-1.5 text-right hover:border-white/20 transition-colors"
              >
                <span className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-wider text-gray-400 sm:justify-end w-full">
                  Next Project
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="text-sm font-semibold text-white group-hover:text-blue-300 transition-colors">
                  {nextProject.title}
                </p>
              </Link>
            )}
          </nav>
        )}

        <div className="pt-2">
          <Link
            href="/projects"
            className="inline-flex items-center gap-2 text-sm font-medium text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all projects</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
