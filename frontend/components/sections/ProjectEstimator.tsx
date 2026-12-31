'use client';

import React, { useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowRight, Calculator, Clock } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/MotionPrimitives';

const PROJECT_TYPES = [
  { id: 'portfolio', label: 'Portfolio / Landing', base: [800, 2000], weeks: [1, 3] },
  { id: 'business', label: 'Business Website', base: [1500, 4000], weeks: [2, 5] },
  { id: 'webapp', label: 'Web App / SaaS MVP', base: [4000, 12000], weeks: [4, 10] },
  { id: 'ecommerce', label: 'E-commerce Store', base: [3000, 8000], weeks: [3, 7] },
  { id: 'mobile', label: 'Mobile App', base: [5000, 15000], weeks: [6, 12] },
  { id: 'software', label: 'Custom Software', base: [6000, 20000], weeks: [6, 14] },
  { id: 'brand', label: 'Brand + UI/UX System', base: [1500, 5000], weeks: [2, 6] },
  { id: 'ai', label: 'AI Automation', base: [3500, 10000], weeks: [3, 8] },
] as const;

const COMPLEXITY = [
  { id: 'starter', label: 'Starter', factor: 1 },
  { id: 'growth', label: 'Growth', factor: 1.6 },
  { id: 'scale', label: 'Scale', factor: 2.4 },
] as const;

const ADD_ONS = [
  { id: 'cms', label: 'CMS / Admin Panel', cost: 1200 },
  { id: 'payments', label: 'Payments', cost: 900 },
  { id: 'ai', label: 'AI Features', cost: 1800 },
  { id: 'i18n', label: 'Multi-language', cost: 700 },
  { id: 'integrations', label: 'Third-party APIs', cost: 1000 },
  { id: 'support', label: 'Ongoing Support', cost: 600 },
] as const;

const URGENCY = [
  { id: 'flexible', label: 'Flexible', price: 0.9, weeks: 1.2 },
  { id: 'standard', label: 'Standard', price: 1, weeks: 1 },
  { id: 'fast', label: 'Fast-track', price: 1.25, weeks: 0.75 },
] as const;

type ComplexityId = (typeof COMPLEXITY)[number]['id'];
type UrgencyId = (typeof URGENCY)[number]['id'];

const money = (n: number) => `$${Math.round(n).toLocaleString('en-US')}`;

export const ProjectEstimator: React.FC = () => {
  const router = useRouter();
  const [typeId, setTypeId] = useState<(typeof PROJECT_TYPES)[number]['id']>('webapp');
  const [complexityId, setComplexityId] = useState<ComplexityId>('growth');
  const [urgencyId, setUrgencyId] = useState<UrgencyId>('standard');
  const [addOns, setAddOns] = useState<string[]>(['cms']);

  const estimate = useMemo(() => {
    const type = PROJECT_TYPES.find((t) => t.id === typeId)!;
    const complexity = COMPLEXITY.find((c) => c.id === complexityId)!;
    const urgency = URGENCY.find((u) => u.id === urgencyId)!;
    const addOnCost = ADD_ONS.filter((a) => addOns.includes(a.id)).reduce((sum, a) => sum + a.cost, 0);

    const low = type.base[0] * complexity.factor * urgency.price + addOnCost * urgency.price;
    const high = type.base[1] * complexity.factor * urgency.price + addOnCost * urgency.price;

    const weekBoost = 1 + (complexity.factor - 1) * 0.4;
    const lowWeeks = Math.max(1, Math.round(type.weeks[0] * weekBoost * urgency.weeks));
    const highWeeks = Math.max(lowWeeks + 1, Math.round(type.weeks[1] * weekBoost * urgency.weeks));

    return { type, complexity, urgency, low, high, lowWeeks, highWeeks };
  }, [typeId, complexityId, urgencyId, addOns]);

  const toggleAddOn = (id: string) =>
    setAddOns((prev) => (prev.includes(id) ? prev.filter((a) => a !== id) : [...prev, id]));

  const sendBrief = () => {
    const chosen = ADD_ONS.filter((a) => addOns.includes(a.id)).map((a) => a.label);
    const summary = [
      `Project type: ${estimate.type.label}`,
      `Scope: ${estimate.complexity.label}`,
      `Add-ons: ${chosen.length ? chosen.join(', ') : 'None'}`,
      `Timeline preference: ${estimate.urgency.label}`,
      `Estimator range: ${money(estimate.low)} – ${money(estimate.high)}`,
      '',
      'A little about what I need:',
    ].join('\n');

    router.push(`/contact?summary=${encodeURIComponent(summary)}`);
  };

  return (
    <Reveal className="glass-card p-7 sm:p-10 rounded-3xl border-amber-500/20 space-y-8">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-xs font-mono text-amber-300 uppercase tracking-wider">
          <Calculator className="w-3.5 h-3.5" />
          <span>Instant Project Estimator</span>
        </div>
        <span className="text-xs text-gray-500">Indicative range — not a binding quote</span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
        <div className="lg:col-span-3 space-y-7">
          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Project type</h3>
            <div className="flex flex-wrap gap-2">
              {PROJECT_TYPES.map((type) => (
                <button
                  key={type.id}
                  onClick={() => setTypeId(type.id)}
                  className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                    typeId === type.id
                      ? 'bg-blue-600 text-white border border-blue-400/40'
                      : 'bg-[#0F1219] text-gray-300 border border-white/8 hover:text-white'
                  }`}
                >
                  {type.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Scope</h3>
              <div className="flex flex-wrap gap-2">
                {COMPLEXITY.map((c) => (
                  <button
                    key={c.id}
                    onClick={() => setComplexityId(c.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      complexityId === c.id
                        ? 'bg-blue-600 text-white border border-blue-400/40'
                        : 'bg-[#0F1219] text-gray-300 border border-white/8 hover:text-white'
                    }`}
                  >
                    {c.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Timeline</h3>
              <div className="flex flex-wrap gap-2">
                {URGENCY.map((u) => (
                  <button
                    key={u.id}
                    onClick={() => setUrgencyId(u.id)}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      urgencyId === u.id
                        ? 'bg-amber-500 text-black border border-amber-400/50'
                        : 'bg-[#0F1219] text-gray-300 border border-white/8 hover:text-white'
                    }`}
                  >
                    {u.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="text-xs font-mono uppercase text-gray-400 tracking-wider">Add-ons</h3>
            <div className="flex flex-wrap gap-2">
              {ADD_ONS.map((addOn) => {
                const on = addOns.includes(addOn.id);
                return (
                  <button
                    key={addOn.id}
                    onClick={() => toggleAddOn(addOn.id)}
                    aria-pressed={on}
                    className={`px-3 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
                      on
                        ? 'bg-blue-500/15 text-blue-200 border border-blue-400/40'
                        : 'bg-[#0F1219] text-gray-400 border border-white/8 hover:text-white'
                    }`}
                  >
                    {addOn.label}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl bg-[#0B0E14] border border-white/8 p-6 flex flex-col justify-between gap-6">
          <div className="space-y-5">
            <div>
              <p className="text-xs font-mono uppercase text-gray-500 tracking-wider mb-1">
                Estimated investment
              </p>
              <p className="text-3xl sm:text-4xl font-bold text-white tracking-tight">
                {money(estimate.low)} – {money(estimate.high)}
              </p>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-300">
              <Clock className="w-4 h-4 text-blue-400" />
              <span>
                Roughly {estimate.lowWeeks}–{estimate.highWeeks} weeks
              </span>
            </div>
          </div>

          <Button
            variant="gold"
            size="lg"
            icon={<ArrowRight className="w-4 h-4" />}
            onClick={sendBrief}
            className="w-full"
          >
            Send This Brief
          </Button>
        </div>
      </div>
    </Reveal>
  );
};
