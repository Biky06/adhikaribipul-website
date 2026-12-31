'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { AIChatDrawer } from '@/components/ai/AIChatDrawer';
import { ScrollProgress } from '@/components/ui/ScrollProgress';
import { SpotlightBackground } from '@/components/ui/SpotlightBackground';
import { CommandPalette } from '@/components/ui/CommandPalette';

// Public chrome only — admin routes render without nav/footer.
export function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  if (pathname?.startsWith('/admin')) {
    return <>{children}</>;
  }

  return (
    <>
      <ScrollProgress />
      <SpotlightBackground />
      <Navbar />
      <main className="flex-1 pt-20 relative z-10">{children}</main>
      <Footer />
      <AIChatDrawer />
      <CommandPalette />
    </>
  );
}
