'use client';

import React, { useEffect, useState } from 'react';

export const SpotlightBackground: React.FC = () => {
  const [coords, setCoords] = useState({ x: -1000, y: -1000 });
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches;
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (!isFinePointer || prefersReduced) return;

    const handleMove = (e: MouseEvent) => {
      setEnabled(true);
      setCoords({ x: e.clientX, y: e.clientY });
    };

    window.addEventListener('mousemove', handleMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMove);
  }, []);

  if (!enabled) return null;

  return (
    <div
      className="fixed inset-0 pointer-events-none z-30 transition-opacity duration-500"
      style={{
        background: `radial-gradient(520px circle at ${coords.x}px ${coords.y}px, rgba(59, 130, 246, 0.065), rgba(234, 179, 8, 0.02) 40%, transparent 72%)`,
      }}
      aria-hidden="true"
    />
  );
};
