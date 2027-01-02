'use client';

import React, { useEffect, useState } from 'react';
import { ChevronDown, ChevronUp, Loader2, Plus, Save, Trash2 } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import type {
  ApproachStep,
  CmsAbout,
  SkillCategoryGroup,
  TimelineMilestone,
} from '@/lib/cms/types';
import { AdminButton, AdminCard, FieldLabel, StatusBanner, inputClass } from './AdminUI';

const MILESTONE_CATEGORIES = ['Foundation', 'Freelance', 'Leadership', 'Venture'];
const SKILL_CATEGORIES = ['Development', 'Design', 'Tools & Infrastructure'];
const SKILL_LEVELS = ['Expert', 'Advanced', 'Proficient'];

type Tab = 'journey' | 'skills' | 'approach';
type FieldType = 'text' | 'area' | 'select' | 'number' | 'lines' | 'tags';

const TABS: Array<{ key: Tab; label: string }> = [
  { key: 'journey', label: 'Journey Timeline' },
  { key: 'skills', label: 'Skills Matrix' },
  { key: 'approach', label: '7-Step Process' },
];

function Field({
  label,
  value,
  onChange,
  type = 'text',
  options,
  wide,
  help,
  rows,
}: {
  label: string;
  value: unknown;
  onChange: (value: unknown) => void;
  type?: FieldType;
  options?: string[];
  wide?: boolean;
  help?: string;
  rows?: number;
}) {
  const control = () => {
    if (type === 'area') {
      return (
        <textarea
          rows={rows ?? 3}
          className={`${inputClass} resize-y`}
          value={String(value ?? '')}
          onChange={(e) => onChange(e.target.value)}
        />
      );
    }
    if (type === 'select') {
      return (
        <select className={inputClass} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)}>
          {(options ?? []).map((opt) => (
            <option key={opt} value={opt} className="bg-[#0B0E15]">
              {opt}
            </option>
          ))}
        </select>
      );
    }
    if (type === 'number') {
      return (
        <input
          type="number"
          className={inputClass}
          value={Number(value ?? 0)}
          onChange={(e) => onChange(Number(e.target.value))}
        />
      );
    }
    if (type === 'lines') {
      return (
        <textarea
          rows={rows ?? 4}
          className={`${inputClass} resize-y`}
          value={Array.isArray(value) ? value.join('\n') : ''}
          placeholder="One item per line"
          onChange={(e) => onChange(e.target.value.split('\n').map((s) => s.trim()).filter(Boolean))}
        />
      );
    }
    if (type === 'tags') {
      return (
        <input
          className={inputClass}
          value={Array.isArray(value) ? value.join(', ') : ''}
          placeholder="Comma separated"
          onChange={(e) => onChange(e.target.value.split(',').map((s) => s.trim()).filter(Boolean))}
        />
      );
    }
    return <input className={inputClass} value={String(value ?? '')} onChange={(e) => onChange(e.target.value)} />;
  };

  return (
    <div className={wide ? 'sm:col-span-2' : ''}>
      <FieldLabel help={help}>{label}</FieldLabel>
      {control()}
    </div>
  );
}

function ItemList<T>({
  items,
  onChange,
  template,
  addLabel,
  render,
}: {
  items: T[];
  onChange: (items: T[]) => void;
  template: () => T;
  addLabel: string;
  render: (item: T, update: (patch: Partial<T>) => void) => React.ReactNode;
}) {
  const update = (index: number, patch: Partial<T>) =>
    onChange(items.map((item, i) => (i === index ? { ...item, ...patch } : item)));

  const move = (index: number, delta: -1 | 1) => {
    const target = index + delta;
    if (target < 0 || target >= items.length) return;
    const next = [...items];
    [next[index], next[target]] = [next[target], next[index]];
    onChange(next);
  };

  return (
    <div className="space-y-4">
      {items.map((item, index) => (
        <AdminCard key={index} className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <span className="text-xs font-mono text-gray-500">#{String(index + 1).padStart(2, '0')}</span>
            <div className="flex items-center gap-1.5">
              <button
                type="button"
                title="Move up"
                onClick={() => move(index, -1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Move down"
                onClick={() => move(index, 1)}
                className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                title="Delete"
                onClick={() => onChange(items.filter((_, i) => i !== index))}
                className="p-2 rounded-lg bg-red-500/10 border border-red-500/30 text-red-300 hover:bg-red-500/20 transition-colors cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {render(item, (patch) => update(index, patch))}
          </div>
        </AdminCard>
      ))}
      <AdminButton variant="secondary" onClick={() => onChange([...items, template()])}>
        <Plus className="w-4 h-4" />
        {addLabel}
      </AdminButton>
    </div>
  );
}

export function AboutManager() {
  const [about, setAbout] = useState<CmsAbout | null>(null);
  const [tab, setTab] = useState<Tab>('journey');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    adminApi
      .getAbout()
      .then(setAbout)
      .catch((err) => setMessage({ tone: 'error', text: (err as Error).message }));
  }, []);

  if (!about) {
    return (
      <div className="flex items-center gap-2 text-gray-400 text-sm py-10 justify-center">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading about content...
      </div>
    );
  }

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const saved = await adminApi.saveAbout(about);
      setAbout(saved);
      setMessage({ tone: 'success', text: 'About content saved. Changes are live on the public site.' });
    } catch (err) {
      setMessage({ tone: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">About Page</h1>
          <p className="text-sm text-gray-400 mt-1">
            Edit the journey timeline, skills matrix and 7-step process shown on /about.
          </p>
        </div>
        <AdminButton onClick={save} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save About Content
        </AdminButton>
      </div>

      {message && <StatusBanner tone={message.tone}>{message.text}</StatusBanner>}

      <div className="flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              tab === t.key
                ? 'bg-blue-600 text-white'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/8'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'journey' && (
        <ItemList<TimelineMilestone>
          items={about.timeline}
          onChange={(timeline) => setAbout({ ...about, timeline })}
          addLabel="Add milestone"
          template={() => ({
            year: '',
            period: '',
            role: '',
            organization: '',
            category: 'Freelance' as TimelineMilestone['category'],
            description: '',
            highlights: [],
            technologies: [],
          })}
          render={(item, update) => (
            <>
              <Field label="Year / Range" value={item.year} onChange={(year) => update({ year: String(year) })} />
              <Field label="Period Label" value={item.period} onChange={(period) => update({ period: String(period) })} />
              <Field label="Role" value={item.role} onChange={(role) => update({ role: String(role) })} />
              <Field
                label="Organization"
                value={item.organization}
                onChange={(organization) => update({ organization: String(organization) })}
              />
              <Field
                label="Category"
                type="select"
                options={MILESTONE_CATEGORIES}
                value={item.category}
                onChange={(category) => update({ category: category as TimelineMilestone['category'] })}
              />
              <Field
                label="Description"
                type="area"
                wide
                value={item.description}
                onChange={(description) => update({ description: String(description) })}
              />
              <Field
                label="Highlights"
                type="lines"
                wide
                help="One highlight per line."
                value={item.highlights}
                onChange={(highlights) => update({ highlights: highlights as string[] })}
              />
              <Field
                label="Technologies"
                type="tags"
                wide
                value={item.technologies}
                onChange={(technologies) => update({ technologies: technologies as string[] })}
              />
            </>
          )}
        />
      )}

      {tab === 'skills' && (
        <ItemList<SkillCategoryGroup>
          items={about.skillGroups}
          onChange={(skillGroups) => setAbout({ ...about, skillGroups })}
          addLabel="Add skill group"
          template={() => ({ id: '', title: '', badge: '', description: '', skills: [] })}
          render={(group, update) => (
            <>
              <Field label="Group Title" value={group.title} onChange={(title) => update({ title: String(title) })} />
              <Field
                label="Group ID"
                value={group.id}
                help="Lowercase, unique (used for the tab key)."
                onChange={(id) => update({ id: String(id) })}
              />
              <Field label="Badge" value={group.badge} onChange={(badge) => update({ badge: String(badge) })} />
              <Field
                label="Group Description"
                type="area"
                value={group.description}
                onChange={(description) => update({ description: String(description) })}
              />
              <div className="sm:col-span-2 pt-2 border-t border-white/8 space-y-3">
                <p className="text-xs font-mono uppercase text-gray-400 pt-3">Skills in this group</p>
                <ItemList
                  items={group.skills}
                  onChange={(skills) => update({ skills })}
                  addLabel="Add skill"
                  template={() => ({
                    name: '',
                    category: (SKILL_CATEGORIES[0] as SkillCategoryGroup['skills'][number]['category']),
                    proficiency: 80,
                    level: 'Advanced' as SkillCategoryGroup['skills'][number]['level'],
                    description: '',
                  })}
                  render={(skill, updateSkill) => (
                    <>
                      <Field label="Skill Name" value={skill.name} onChange={(name) => updateSkill({ name: String(name) })} />
                      <Field
                        label="Proficiency (%)"
                        type="number"
                        value={skill.proficiency}
                        onChange={(proficiency) => updateSkill({ proficiency: Number(proficiency) })}
                      />
                      <Field
                        label="Category"
                        type="select"
                        options={SKILL_CATEGORIES}
                        value={skill.category}
                        onChange={(category) =>
                          updateSkill({ category: category as SkillCategoryGroup['skills'][number]['category'] })
                        }
                      />
                      <Field
                        label="Level"
                        type="select"
                        options={SKILL_LEVELS}
                        value={skill.level}
                        onChange={(level) => updateSkill({ level: level as SkillCategoryGroup['skills'][number]['level'] })}
                      />
                      <Field
                        label="Skill Description"
                        type="area"
                        wide
                        value={skill.description}
                        onChange={(description) => updateSkill({ description: String(description) })}
                      />
                    </>
                  )}
                />
              </div>
            </>
          )}
        />
      )}

      {tab === 'approach' && (
        <ItemList<ApproachStep>
          items={about.approachSteps}
          onChange={(approachSteps) => setAbout({ ...about, approachSteps })}
          addLabel="Add process step"
          template={() => ({ step: '', name: '', tagline: '', description: '', deliverables: [] })}
          render={(item, update) => (
            <>
              <Field label="Step Number" value={item.step} onChange={(step) => update({ step: String(step) })} />
              <Field label="Step Name" value={item.name} onChange={(name) => update({ name: String(name) })} />
              <Field label="Tagline" wide value={item.tagline} onChange={(tagline) => update({ tagline: String(tagline) })} />
              <Field
                label="Description"
                type="area"
                wide
                value={item.description}
                onChange={(description) => update({ description: String(description) })}
              />
              <Field
                label="Deliverables"
                type="lines"
                wide
                help="One deliverable per line."
                value={item.deliverables}
                onChange={(deliverables) => update({ deliverables: deliverables as string[] })}
              />
            </>
          )}
        />
      )}

      <div className="flex justify-end">
        <AdminButton onClick={save} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save About Content
        </AdminButton>
      </div>
    </div>
  );
}
