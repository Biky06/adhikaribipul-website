'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import {
  ArrowRight,
  Briefcase,
  Home,
  Layers,
  Mail,
  Search,
  Sparkles,
  User,
} from 'lucide-react';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useSiteContent } from '@/components/cms/PublicContentProvider';

type CommandGroup = 'Navigate' | 'Projects' | 'Services' | 'Actions';

interface Command {
  id: string;
  label: string;
  group: CommandGroup;
  keywords?: string;
  icon: React.ReactNode;
  run: () => void;
}

const OPEN_EVENT = 'adk:command-palette';

export function openCommandPalette(): void {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

export const CommandPalette: React.FC = () => {
  const router = useRouter();
  const { openChat } = useAIChat();
  const { projects, services, settings } = useSiteContent();
  const email = settings.profile.email;

  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);

  const close = useCallback(() => {
    setOpen(false);
    setQuery('');
    setActiveIndex(0);
  }, []);

  const commands = useMemo<Command[]>(() => {
    const go = (href: string) => () => {
      close();
      router.push(href);
    };

    const navigation: Command[] = [
      { id: 'nav-home', label: 'Home', group: 'Navigate', icon: <Home className="w-4 h-4" />, run: go('/') },
      { id: 'nav-about', label: 'About Bipul', group: 'Navigate', icon: <User className="w-4 h-4" />, run: go('/about') },
      { id: 'nav-services', label: 'Services', group: 'Navigate', icon: <Layers className="w-4 h-4" />, run: go('/services') },
      { id: 'nav-projects', label: 'Projects', group: 'Navigate', icon: <Briefcase className="w-4 h-4" />, run: go('/projects') },
      { id: 'nav-ai', label: 'ADK NOVA Assistant', group: 'Navigate', keywords: 'ai chat', icon: <Sparkles className="w-4 h-4" />, run: go('/ai') },
      { id: 'nav-contact', label: 'Contact', group: 'Navigate', icon: <Mail className="w-4 h-4" />, run: go('/contact') },
    ];

    const actions: Command[] = [
      { id: 'act-ai', label: 'Ask ADK NOVA anything', group: 'Actions', keywords: 'ai assistant chat', icon: <Sparkles className="w-4 h-4" />, run: () => { close(); openChat(); } },
      { id: 'act-quote', label: 'Start a project brief', group: 'Actions', keywords: 'hire quote budget', icon: <ArrowRight className="w-4 h-4" />, run: go('/contact') },
      { id: 'act-email', label: `Email ${email}`, group: 'Actions', keywords: 'mail contact', icon: <Mail className="w-4 h-4" />, run: () => { close(); window.location.href = `mailto:${email}`; } },
      {
        id: 'act-copy',
        label: 'Copy email address',
        group: 'Actions',
        keywords: 'clipboard',
        icon: <Mail className="w-4 h-4" />,
        run: () => {
          close();
          navigator.clipboard?.writeText(email).catch(() => {});
        },
      },
    ];

    const projectCommands: Command[] = projects.map((project) => ({
      id: `project-${project.slug}`,
      label: project.title,
      group: 'Projects',
      keywords: project.category,
      icon: <Briefcase className="w-4 h-4" />,
      run: go(`/projects/${project.slug}`),
    }));

    const serviceCommands: Command[] = services.map((service) => ({
      id: `service-${service.id}`,
      label: service.title,
      group: 'Services',
      keywords: service.category,
      icon: <Layers className="w-4 h-4" />,
      run: go(`/services#${service.id}`),
    }));

    return [...navigation, ...actions, ...projectCommands, ...serviceCommands];
  }, [projects, services, email, router, openChat, close]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return commands;
    return commands.filter((c) =>
      `${c.label} ${c.group} ${c.keywords ?? ''}`.toLowerCase().includes(q)
    );
  }, [commands, query]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setOpen(false);
      }
    };
    const onOpen = () => setOpen(true);

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener(OPEN_EVENT, onOpen);
    };
  }, []);

  useEffect(() => {
    if (open) {
      document.body.style.overflow = 'hidden';
      requestAnimationFrame(() => inputRef.current?.focus());
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => setActiveIndex(0), [query]);

  if (!open) return null;

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => Math.min(i + 1, results.length - 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => Math.max(i - 1, 0));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      results[activeIndex]?.run();
    }
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center pt-[14vh] px-4 bg-black/70 backdrop-blur-sm"
      onClick={close}
      role="dialog"
      aria-modal="true"
      aria-label="Command palette"
    >
      <div
        className="w-full max-w-xl bg-[#0C0F16] border border-white/10 rounded-2xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/8">
          <Search className="w-4 h-4 text-gray-500 shrink-0" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="Search pages, projects, services or actions…"
            className="flex-1 bg-transparent text-sm text-white placeholder:text-gray-500 outline-none"
          />
          <kbd className="hidden sm:inline-block text-[10px] font-mono text-gray-500 border border-white/10 rounded px-1.5 py-0.5">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto py-2">
          {results.length === 0 ? (
            <p className="px-4 py-8 text-center text-sm text-gray-500">No matches found.</p>
          ) : (
            results.map((item, idx) => (
              <button
                key={item.id}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={item.run}
                className={`w-full flex items-center gap-3 px-4 py-2.5 text-left transition-colors cursor-pointer ${
                  idx === activeIndex ? 'bg-blue-600/15 text-white' : 'text-gray-300 hover:text-white'
                }`}
              >
                <span className={idx === activeIndex ? 'text-blue-400' : 'text-gray-500'}>
                  {item.icon}
                </span>
                <span className="flex-1 text-sm truncate">{item.label}</span>
                <span className="text-[10px] font-mono uppercase tracking-wider text-gray-600">
                  {item.group}
                </span>
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between px-4 py-2.5 border-t border-white/8 text-[10px] font-mono text-gray-600">
          <span>↑ ↓ navigate · ⏎ select</span>
          <span>⌘K / Ctrl+K</span>
        </div>
      </div>
    </div>
  );
};
