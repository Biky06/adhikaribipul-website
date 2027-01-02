'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { adminApi, type EditablePage } from '@/lib/cms/adminClient';
import { AdminButton, AdminCard, FieldLabel, StatusBanner, inputClass } from './AdminUI';

type FieldKind = 'text' | 'area' | 'lines' | 'select' | 'faqList' | 'topicList';

interface FieldSpec {
  key: string;
  label: string;
  kind: FieldKind;
  help?: string;
  placeholder?: string;
  options?: string[];
  wide?: boolean;
}

interface PageSchema {
  title: string;
  description: string;
  preview: string;
  fields: FieldSpec[];
}

const SCHEMAS: Record<EditablePage, PageSchema> = {
  home: {
    title: 'Home Page',
    description:
      'Hero headline, AI ask-bar, featured-work section and the closing call-to-action on the home page.',
    preview: '/',
    fields: [
      { key: 'heroHeadline', label: 'Hero Headline', kind: 'text' },
      { key: 'heroHeadlineAccent', label: 'Hero Headline (gradient part)', kind: 'text' },
      {
        key: 'heroIntro',
        label: 'Hero Paragraph',
        kind: 'area',
        wide: true,
        help: 'Tokens: {role}, {founderTitle}, {companyName}, {domain}',
      },
      { key: 'askPlaceholder', label: 'AI Ask-Bar Placeholder', kind: 'text', wide: true },
      { key: 'askButtonLabel', label: 'AI Ask-Bar Button Label', kind: 'text' },
      { key: 'workEyebrow', label: 'Featured Work Badge', kind: 'text' },
      { key: 'workHeadline', label: 'Featured Work Headline', kind: 'text' },
      { key: 'workLinkLabel', label: 'Featured Work Link Label', kind: 'text' },
      { key: 'ctaBadge', label: 'Closing CTA Badge', kind: 'text', help: 'Token: {domain}' },
      { key: 'ctaHeadline', label: 'Closing CTA Headline', kind: 'text' },
      { key: 'ctaHeadlineAccent', label: 'Closing CTA Headline (gradient part)', kind: 'text' },
      { key: 'ctaText', label: 'Closing CTA Paragraph', kind: 'area', wide: true },
    ],
  },
  contact: {
    title: 'Contact Page',
    description: 'The FAQ grid (also used for Google FAQ schema) and the budget options in the inquiry form.',
    preview: '/contact',
    fields: [
      { key: 'faqs', label: 'Frequently Asked Questions', kind: 'faqList', wide: true },
      {
        key: 'budgetRanges',
        label: 'Budget Options',
        kind: 'lines',
        wide: true,
        help: 'One option per line. The last option is selected by default.',
      },
    ],
  },
  nova: {
    title: 'ADK NOVA',
    description: 'AI page copy, quick topics, opening message and the AI engine used to answer clients.',
    preview: '/ai',
    fields: [
      { key: 'eyebrow', label: 'Header Badge', kind: 'text' },
      { key: 'title', label: 'Header Title', kind: 'text' },
      { key: 'titleAccent', label: 'Header Title (gradient part)', kind: 'text' },
      { key: 'subtitle', label: 'Header Subtitle', kind: 'area', wide: true },
      {
        key: 'quickTopics',
        label: 'Quick Topics',
        kind: 'topicList',
        wide: true,
        help: 'Buttons shown in the left sidebar of the AI page.',
      },
      {
        key: 'welcomeMessage',
        label: 'Opening Message',
        kind: 'area',
        wide: true,
        help: 'Use **double asterisks** for bold text.',
      },
      {
        key: 'welcomeFollowUps',
        label: 'Opening Message Follow-Up Chips',
        kind: 'lines',
        wide: true,
        help: 'One follow-up question per line.',
      },
      {
        key: 'provider',
        label: 'Preferred AI Engine',
        kind: 'select',
        options: ['openai', 'gemini'],
        help: 'ADK NOVA uses this engine first, then falls back to the other, then to the built-in knowledge engine.',
      },
      {
        key: 'model',
        label: 'Model ID',
        kind: 'text',
        help: 'e.g. gpt-4o-mini for OpenAI, gemini-3.8-flash for Gemini.',
      },
      { key: 'inputPlaceholder', label: 'Chat Input Placeholder', kind: 'text', wide: true },
    ],
  },
};

type Dict = Record<string, unknown>;

function toDict(value: unknown): Dict {
  return value && typeof value === 'object' && !Array.isArray(value) ? { ...(value as Dict) } : {};
}

export function PageContentManager({ page }: { page: EditablePage }) {
  const schema = SCHEMAS[page];
  const [data, setData] = useState<Dict | null>(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    let active = true;
    setLoading(true);
    setError(null);
    adminApi
      .getPage(page)
      .then((content) => {
        if (active) setData(toDict(content));
      })
      .catch((err: Error) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [page]);

  const set = (key: string, value: unknown) => {
    setData((prev) => ({ ...(prev ?? {}), [key]: value }));
    setSaved(false);
  };

  const save = async () => {
    if (!data) return;
    setSaving(true);
    setError(null);
    try {
      const result = await adminApi.savePage(page, data as never);
      setData(toDict(result));
      setSaved(true);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setSaving(false);
    }
  };

  const renderField = (field: FieldSpec) => {
    const value = data?.[field.key];

    if (field.kind === 'area') {
      return (
        <textarea
          rows={4}
          className={`${inputClass} resize-y`}
          value={String(value ?? '')}
          placeholder={field.placeholder}
          onChange={(e) => set(field.key, e.target.value)}
        />
      );
    }

    if (field.kind === 'lines') {
      return (
        <textarea
          rows={5}
          className={`${inputClass} resize-y`}
          placeholder={field.placeholder ?? 'One item per line'}
          value={Array.isArray(value) ? (value as string[]).join('\n') : ''}
          onChange={(e) =>
            set(
              field.key,
              e.target.value
                .split('\n')
                .map((line) => line.trim())
                .filter(Boolean)
            )
          }
        />
      );
    }

    if (field.kind === 'select') {
      return (
        <select
          className={inputClass}
          value={String(value ?? '')}
          onChange={(e) => set(field.key, e.target.value)}
        >
          {(field.options ?? []).map((option) => (
            <option key={option} value={option} className="bg-[#0B0E15]">
              {option}
            </option>
          ))}
        </select>
      );
    }

    if (field.kind === 'faqList' || field.kind === 'topicList') {
      const items = Array.isArray(value) ? (value as Array<Record<string, string>>) : [];
      const isFaq = field.kind === 'faqList';
      const primary = isFaq ? 'question' : 'label';
      const secondary = isFaq ? 'answer' : 'prompt';

      const updateItem = (index: number, patch: Record<string, string>) =>
        set(
          field.key,
          items.map((item, i) => (i === index ? { ...item, ...patch } : item))
        );

      const move = (index: number, delta: -1 | 1) => {
        const target = index + delta;
        if (target < 0 || target >= items.length) return;
        const next = [...items];
        [next[index], next[target]] = [next[target], next[index]];
        set(field.key, next);
      };

      return (
        <div className="space-y-4">
          {items.map((item, index) => (
            <AdminCard key={index} className="space-y-3">
              <div className="flex items-center justify-between gap-3">
                <span className="text-xs font-mono text-gray-500">
                  #{String(index + 1).padStart(2, '0')}
                </span>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => move(index, -1)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 cursor-pointer"
                    aria-label="Move up"
                  >
                    <ChevronUp className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => move(index, 1)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-gray-300 hover:bg-white/10 cursor-pointer"
                    aria-label="Move down"
                  >
                    <ChevronDown className="w-3.5 h-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => set(field.key, items.filter((_, i) => i !== index))}
                    className="p-1.5 rounded-lg bg-red-500/10 border border-red-500/25 text-red-300 hover:bg-red-500/20 cursor-pointer"
                    aria-label="Delete"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div>
                <FieldLabel>{isFaq ? 'Question' : 'Button Label'}</FieldLabel>
                <input
                  className={inputClass}
                  value={item[primary] ?? ''}
                  onChange={(e) => updateItem(index, { [primary]: e.target.value })}
                />
              </div>

              <div>
                <FieldLabel>{isFaq ? 'Answer' : 'Prompt Sent to ADK NOVA'}</FieldLabel>
                {isFaq ? (
                  <textarea
                    rows={3}
                    className={`${inputClass} resize-y`}
                    value={item[secondary] ?? ''}
                    onChange={(e) => updateItem(index, { [secondary]: e.target.value })}
                  />
                ) : (
                  <input
                    className={inputClass}
                    value={item[secondary] ?? ''}
                    onChange={(e) => updateItem(index, { [secondary]: e.target.value })}
                  />
                )}
              </div>
            </AdminCard>
          ))}

          <AdminButton
            variant="secondary"
            size="sm"
            onClick={() =>
              set(field.key, [
                ...items,
                isFaq ? { question: '', answer: '' } : { label: '', prompt: '' },
              ])
            }
          >
            <Plus className="w-4 h-4" />
            Add {isFaq ? 'FAQ' : 'Topic'}
          </AdminButton>
        </div>
      );
    }

    return (
      <input
        className={inputClass}
        value={String(value ?? '')}
        placeholder={field.placeholder}
        onChange={(e) => set(field.key, e.target.value)}
      />
    );
  };

  if (loading) {
    return (
      <div className="flex items-center gap-3 text-sm text-gray-400">
        <Loader2 className="w-4 h-4 animate-spin" />
        Loading {schema.title} content...
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
        <div className="space-y-1.5">
          <h1 className="text-xl font-semibold text-white">{schema.title}</h1>
          <p className="text-sm text-gray-400 max-w-2xl">{schema.description}</p>
        </div>
        <a
          href={schema.preview}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 shrink-0"
        >
          <ExternalLink className="w-3.5 h-3.5" />
          View page
        </a>
      </div>

      {error && <StatusBanner tone="error">{error}</StatusBanner>}
      {saved && <StatusBanner tone="success">Changes saved. Refresh the live site to see them.</StatusBanner>}

      {data && (
        <AdminCard className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {schema.fields.map((field) => (
              <div key={field.key} className={field.wide ? 'sm:col-span-2' : ''}>
                <FieldLabel help={field.help}>{field.label}</FieldLabel>
                {renderField(field)}
              </div>
            ))}
          </div>
        </AdminCard>
      )}

      <div className="flex items-center gap-3">
        <AdminButton variant="primary" disabled={saving || !data} onClick={save}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          {saving ? 'Saving...' : `Save ${schema.title}`}
        </AdminButton>
      </div>
    </div>
  );
}
