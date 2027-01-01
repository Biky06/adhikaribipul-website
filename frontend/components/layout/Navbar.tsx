'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { ArrowUpRight, Menu, X, Sparkles, Search } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useProfile } from '@/components/cms/PublicContentProvider';
import { openCommandPalette } from '@/components/ui/CommandPalette';
import { asset } from '@/lib/asset';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Projects', href: '/projects' },
  { label: 'ADK NOVA', href: '/ai', isAI: true },
  { label: 'Contact', href: '/contact' },
];

export const Navbar: React.FC = () => {
  const pathname = usePathname();
  const { openChat } = useAIChat();
  const profile = useProfile();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'py-3 bg-[#07080B]/90 backdrop-blur-md border-b border-white/8 shadow-2xl'
          : 'py-4 bg-[#07080B]/60 backdrop-blur-sm border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="group flex items-center gap-3 text-[#F5F7FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 rounded-lg p-1"
          >
            <div className="w-10 h-10 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
              <Image
                src={asset('/logo.png')}
                alt="Bipul Adhikari Logo"
                width={40}
                height={40}
                className="object-contain w-full h-full drop-shadow-[0_0_10px_rgba(234,179,8,0.45)]"
                priority
              />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold tracking-tight text-sm sm:text-base text-white group-hover:text-blue-400 transition-colors">
                {profile.name}
              </span>
              <span className="text-[10px] text-amber-300/90 font-mono tracking-wider -mt-0.5">
                {profile.domain}
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1 bg-[#10131B]/80 border border-white/8 backdrop-blur-md px-2.5 py-1.5 rounded-full shadow-inner">
            {navItems.map((item) => {
              const isActive = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative px-4 py-1.5 text-xs font-medium tracking-wide rounded-full transition-all duration-200 flex items-center gap-1.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${
                    isActive
                      ? 'text-white'
                      : item.isAI
                      ? 'text-amber-300 hover:text-amber-200 hover:bg-amber-500/10'
                      : 'text-gray-400 hover:text-gray-100 hover:bg-white/5'
                  }`}
                >
                  {isActive && (
                    <motion.div
                      layoutId="nav-pill"
                      className={`absolute inset-0 rounded-full -z-10 border ${
                        item.isAI
                          ? 'bg-amber-500/20 border-amber-400/40'
                          : 'bg-blue-600/20 border-blue-500/40'
                      }`}
                      transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                    />
                  )}
                  {item.isAI && <Sparkles className="w-3 h-3 text-amber-400" />}
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          {/* Right CTAs */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={openCommandPalette}
              className="hidden md:inline-flex items-center gap-2 px-3 py-2 text-xs font-medium text-gray-400 bg-[#11141C] hover:text-white hover:bg-[#161A25] border border-white/10 rounded-xl transition-all duration-200 cursor-pointer"
              aria-label="Open command palette"
            >
              <Search className="w-3.5 h-3.5" />
              <span className="font-mono">⌘K</span>
            </button>

            <button
              onClick={() => openChat()}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium tracking-wide text-amber-300 bg-amber-500/10 hover:bg-amber-500/20 border border-amber-500/30 rounded-xl transition-all duration-200 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>Talk to AI</span>
            </button>

            <Link
              href="/contact"
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 text-xs font-medium tracking-wide text-white bg-blue-600 hover:bg-blue-500 rounded-xl shadow-[0_0_20px_rgba(59,130,246,0.28)] hover:shadow-[0_0_25px_rgba(59,130,246,0.45)] transition-all duration-200 border border-blue-400/25"
            >
              <span>Let&apos;s Talk</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-gray-300 hover:text-white bg-[#11141C] border border-white/10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 cursor-pointer"
              aria-label={mobileMenuOpen ? 'Close Menu' : 'Open Menu'}
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden bg-[#0B0E14] border-b border-white/10 shadow-2xl"
          >
            <div className="px-6 py-5 space-y-2">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMobileMenuOpen(false)}
                    className={`flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium rounded-xl transition-colors ${
                      isActive
                        ? 'text-blue-400 bg-blue-500/10 border-l-2 border-blue-500'
                        : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }`}
                  >
                    {item.isAI && <Sparkles className="w-4 h-4 text-amber-400" />}
                    <span>{item.label}</span>
                  </Link>
                );
              })}
              <div className="pt-3 grid grid-cols-2 gap-3 border-t border-white/10">
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    openChat();
                  }}
                  className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-amber-300 bg-amber-500/10 border border-amber-500/30 rounded-xl cursor-pointer"
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Ask AI</span>
                </button>
                <Link
                  href="/contact"
                  className="flex items-center justify-center gap-1.5 py-2.5 text-xs font-semibold text-white bg-blue-600 hover:bg-blue-500 rounded-xl"
                >
                  <span>Let&apos;s Talk</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
