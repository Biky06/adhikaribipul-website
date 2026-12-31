'use client';

import React from 'react';
import { useAvailability } from '@/components/cms/PublicContentProvider';

// Hidden when the owner has marked themselves unavailable.
export const AvailabilityBadge: React.FC<{ className?: string }> = ({ className = '' }) => {
  const availability = useAvailability();
  if (!availability.available) return null;

  return (
    <div
      className={`inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl bg-emerald-500/10 border border-emerald-500/25 ${className}`}
    >
      <span className="relative flex h-2.5 w-2.5 shrink-0">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-60" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <div className="flex flex-col leading-tight">
        <span className="text-xs font-semibold text-emerald-300">{availability.label}</span>
        {availability.responseTime && (
          <span className="text-[10px] font-mono text-gray-400">{availability.responseTime}</span>
        )}
      </div>
    </div>
  );
};
