'use client';

import React from 'react';
import { useProfile, useSiteContent } from '@/components/cms/PublicContentProvider';

export const Marquee: React.FC = () => {
  const profile = useProfile();
  const { services } = useSiteContent();

  const items = Array.from(
    new Set([...profile.rolesList, ...services.map((s) => s.title), profile.companyName])
  );

  return (
    <div className="border-y border-white/8 bg-[#090B10] py-4 overflow-hidden select-none">
      <div className="animate-ticker flex items-center gap-8">
        {[...items, ...items].map((label, idx) => (
          <div key={`${label}-${idx}`} className="flex items-center gap-8 shrink-0">
            <span className="text-xs sm:text-sm font-mono tracking-wider uppercase text-gray-400 hover:text-white transition-colors">
              {label}
            </span>
            <span className="w-1.5 h-1.5 rounded-full bg-blue-500/60" />
          </div>
        ))}
      </div>
    </div>
  );
};
