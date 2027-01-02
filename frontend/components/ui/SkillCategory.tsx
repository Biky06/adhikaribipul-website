'use client';

import React, { useState } from 'react';
import { skillCategoriesData } from '@/lib/data/skills';
import { useAbout } from '@/components/cms/PublicContentProvider';
import { motion, AnimatePresence } from 'framer-motion';
import { EXPO_EASE } from '@/components/ui/MotionPrimitives';

export const SkillCategory: React.FC = () => {
  const { skillGroups } = useAbout();
  const groups = skillGroups.length > 0 ? skillGroups : skillCategoriesData;
  const [activeTab, setActiveTab] = useState(groups[0]?.id ?? '');
  const activeGroup = groups.find((g) => g.id === activeTab) || groups[0];

  if (!activeGroup) return null;

  return (
    <div className="space-y-8">
      <div className="flex flex-wrap gap-2">
        {groups.map((group) => {
          const isSelected = group.id === activeTab;
          return (
            <button
              key={group.id}
              onClick={() => setActiveTab(group.id)}
              className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                isSelected ? 'text-white' : 'text-gray-400 hover:text-white bg-[#0F1219] border border-white/8'
              }`}
            >
              {isSelected && (
                <motion.div
                  layoutId="skill-tab-pill"
                  transition={{ type: 'spring', stiffness: 320, damping: 28 }}
                  className="absolute inset-0 bg-blue-600 rounded-xl shadow-lg shadow-blue-600/25 -z-10"
                />
              )}
              <span>{group.title}</span>
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeGroup.id}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -12 }}
          transition={{ duration: 0.28, ease: EXPO_EASE }}
          className="glass-card p-6 sm:p-8 rounded-3xl space-y-6"
        >
          <div className="space-y-2 max-w-2xl">
            <span className="text-xs font-mono text-blue-400 uppercase tracking-wider">{activeGroup.badge}</span>
            <h3 className="text-2xl font-bold text-white">{activeGroup.title}</h3>
            <p className="text-sm text-gray-400">{activeGroup.description}</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {activeGroup.skills.map((skill, idx) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: idx * 0.03 }}
                className="p-4 rounded-2xl bg-[#111520] border border-white/6 hover:border-blue-500/30 transition-colors space-y-2.5"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-semibold text-white">{skill.name}</span>
                  <span className="text-[11px] font-mono text-blue-400">{skill.proficiency}%</span>
                </div>
                <div className="h-1.5 w-full rounded-full bg-white/8 overflow-hidden">
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ width: `${skill.proficiency}%` }}
                    transition={{ duration: 0.7, delay: 0.1 + idx * 0.03, ease: EXPO_EASE }}
                    className="h-full rounded-full bg-gradient-to-r from-blue-500 via-sky-400 to-amber-400"
                  />
                </div>
                <p className="text-xs text-gray-400 leading-relaxed">{skill.description}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
