'use client';

import React, { useState } from 'react';
import { approachStepsData } from '@/lib/data/approach';
import { useAbout } from '@/components/cms/PublicContentProvider';
import { CheckCircle2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';

export const ProcessFlow: React.FC = () => {
  const { approachSteps } = useAbout();
  const steps = approachSteps.length > 0 ? approachSteps : approachStepsData;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeStep = steps[activeIndex] || steps[0];

  if (!activeStep) return null;

  return (
    <div className="space-y-8">
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
        {steps.map((item, idx) => {
          const isActive = idx === activeIndex;
          return (
            <button
              key={item.step}
              onClick={() => setActiveIndex(idx)}
              className="relative p-4 rounded-2xl border border-white/8 text-left transition-colors cursor-pointer overflow-hidden bg-[#0C0F16] hover:border-white/20"
            >
              {isActive && (
                <motion.div
                  layoutId="process-active-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 bg-blue-600/15 border border-blue-500/50 rounded-2xl pointer-events-none"
                />
              )}
              <span
                className={`relative z-10 text-xs font-mono block mb-1 ${
                  isActive ? 'text-blue-400 font-bold' : 'text-gray-500'
                }`}
              >
                {item.step}
              </span>
              <span
                className={`relative z-10 text-sm font-semibold block ${
                  isActive ? 'text-white' : 'text-gray-300'
                }`}
              >
                {item.name}
              </span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeStep.step}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: EXPO_EASE }}
          className="glass-card p-6 sm:p-8 rounded-3xl grid grid-cols-1 lg:grid-cols-12 gap-6 items-center"
        >
          <div className="lg:col-span-7 space-y-3">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-widest">
              Step {activeStep.step} — {activeStep.tagline}
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-white">{activeStep.name}</h3>
            <p className="text-sm sm:text-base text-gray-300 leading-relaxed">{activeStep.description}</p>
          </div>

          <div className="lg:col-span-5 p-5 rounded-2xl bg-[#080B10] border border-white/8 space-y-3">
            <span className="text-xs font-mono uppercase text-gray-400">Phase Deliverables</span>
            <ul className="space-y-2">
              {activeStep.deliverables.map((d) => (
                <li key={d} className="flex items-center gap-2 text-xs sm:text-sm text-gray-200">
                  <CheckCircle2 className="w-4 h-4 text-blue-400 shrink-0" />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
