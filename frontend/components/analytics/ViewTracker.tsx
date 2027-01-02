'use client';

import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

// The static export ships no API routes, so there is nothing to report to.
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

/**
 * Reports one page view per browser session per path to /api/track-view so the
 * admin dashboard can show how many people have seen the site. Renders nothing.
 */
export function ViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (IS_STATIC_EXPORT || !pathname) return;
    if (pathname.startsWith('/admin') || pathname.startsWith('/api')) return;

    const key = `adk_viewed:${pathname}`;
    try {
      if (sessionStorage.getItem(key)) return;
      sessionStorage.setItem(key, '1');
    } catch {
      // sessionStorage blocked — still record the view below.
    }

    fetch('/api/track-view', { method: 'POST', keepalive: true }).catch(() => {});
  }, [pathname]);

  return null;
}
