'use client';

import React from 'react';
import type { FieldDef } from '@/lib/cms/schemas';

export const inputClass =
  'w-full rounded-xl bg-[#0B0E15] border border-white/10 px-3.5 py-2.5 text-sm text-white placeholder-gray-500 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition-colors';

export function AdminCard({
  children,
  className = '',
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`rounded-2xl bg-[#0D1017] border border-white/8 p-5 sm:p-6 ${className}`}>
      {children}
    </div>
  );
}

export function FieldLabel({ children, help }: { children: React.ReactNode; help?: string }) {
  return (
    <div className="mb-1.5">
      <label className="text-xs font-medium text-gray-300 tracking-wide">{children}</label>
      {help && <p className="text-[11px] text-gray-500 mt-0.5">{help}</p>}
    </div>
  );
}

interface FieldRendererProps {
  field: FieldDef;
  value: unknown;
  onChange: (value: unknown) => void;
}

export function FieldRenderer({ field, value, onChange }: FieldRendererProps) {
  const common = { id: field.key, name: field.key };

  const control = () => {
    switch (field.type) {
      case 'textarea':
        return (
          <textarea
            {...common}
            value={String(value ?? '')}
            placeholder={field.placeholder}
            rows={4}
            onChange={(e) => onChange(e.target.value)}
            className={`${inputClass} resize-y min-h-[90px]`}
          />
        );
      case 'select':
        return (
          <select
            {...common}
            value={String(value ?? '')}
            onChange={(e) => onChange(e.target.value)}
            className={inputClass}
          >
            {(field.options || []).map((opt) => (
              <option key={opt} value={opt} className="bg-[#0B0E15]">
                {opt}
              </option>
            ))}
          </select>
        );
      case 'number':
        return (
          <input
            {...common}
            type="number"
            value={Number(value ?? 0)}
            onChange={(e) => onChange(Number(e.target.value))}
            className={inputClass}
          />
        );
      case 'boolean':
        return (
          <button
            type="button"
            onClick={() => onChange(!value)}
            className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
              value
                ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                : 'bg-white/5 border-white/10 text-gray-400'
            }`}
          >
            <span
              className={`w-8 h-4 rounded-full relative transition-colors ${
                value ? 'bg-emerald-500/60' : 'bg-white/15'
              }`}
            >
              <span
                className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${
                  value ? 'left-4' : 'left-0.5'
                }`}
              />
            </span>
            {value ? 'Enabled' : 'Disabled'}
          </button>
        );
      case 'tags':
        return (
          <input
            {...common}
            value={Array.isArray(value) ? value.join(', ') : ''}
            placeholder={field.placeholder || 'Comma separated values'}
            onChange={(e) =>
              onChange(
                e.target.value
                  .split(',')
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
            className={inputClass}
          />
        );
      case 'lines':
        return (
          <textarea
            {...common}
            value={Array.isArray(value) ? value.join('\n') : ''}
            placeholder={field.placeholder || 'One item per line'}
            rows={4}
            onChange={(e) =>
              onChange(
                e.target.value
                  .split('\n')
                  .map((s) => s.trim())
                  .filter(Boolean)
              )
            }
            className={`${inputClass} resize-y min-h-[90px]`}
          />
        );
      case 'color':
        return (
          <div className="flex items-center gap-2">
            <input
              type="color"
              value={String(value || '#3B82F6')}
              onChange={(e) => onChange(e.target.value)}
              className="w-10 h-10 rounded-lg bg-transparent border border-white/10 cursor-pointer"
            />
            <input
              {...common}
              value={String(value ?? '')}
              onChange={(e) => onChange(e.target.value)}
              className={inputClass}
            />
          </div>
        );
      default:
        return (
          <input
            {...common}
            type="text"
            value={String(value ?? '')}
            placeholder={field.placeholder}
            onChange={(e) => onChange(e.target.value)}
            className={inputClass}
          />
        );
    }
  };

  return (
    <div className={field.wide ? 'sm:col-span-2' : ''}>
      <FieldLabel help={field.help}>{field.label}</FieldLabel>
      {control()}
    </div>
  );
}

export function AdminButton({
  children,
  variant = 'primary',
  size = 'md',
  ...props
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md';
}) {
  const variants: Record<string, string> = {
    primary: 'bg-blue-600 hover:bg-blue-500 text-white border border-blue-400/25',
    secondary: 'bg-white/5 hover:bg-white/10 text-gray-200 border border-white/10',
    danger: 'bg-red-500/15 hover:bg-red-500/25 text-red-300 border border-red-500/30',
    ghost: 'bg-transparent hover:bg-white/5 text-gray-400 border border-transparent',
  };
  const sizes = {
    sm: 'text-xs px-3 py-1.5 gap-1.5',
    md: 'text-sm px-4 py-2.5 gap-2',
  };
  return (
    <button
      {...props}
      className={`inline-flex items-center justify-center rounded-xl font-medium transition-colors disabled:opacity-50 disabled:pointer-events-none cursor-pointer ${variants[variant]} ${sizes[size]} ${props.className || ''}`}
    >
      {children}
    </button>
  );
}

export function StatusBanner({ tone, children }: { tone: 'error' | 'success' | 'info'; children: React.ReactNode }) {
  const tones = {
    error: 'bg-red-500/10 border-red-500/30 text-red-300',
    success: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
    info: 'bg-blue-500/10 border-blue-500/30 text-blue-300',
  };
  return (
    <div className={`text-xs px-3.5 py-2.5 rounded-xl border ${tones[tone]}`}>{children}</div>
  );
}
