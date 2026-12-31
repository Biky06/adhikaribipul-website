'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Plus, Search, Trash2, Save, ArrowLeft, Loader2, Star, ExternalLink } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import { collectionSchemas, newItemTemplate } from '@/lib/cms/schemas';
import { AdminButton, AdminCard, FieldRenderer, StatusBanner, inputClass } from './AdminUI';

type Item = Record<string, unknown> & { id?: string };

export function CollectionManager({ collection }: { collection: 'projects' | 'services' | 'testimonials' }) {
  const schema = collectionSchemas[collection];
  const [items, setItems] = useState<Item[]>([]);
  const [loading, setLoading] = useState(true);
  const [active, setActive] = useState<Item | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);
  const [query, setQuery] = useState('');

  const load = useCallback(async () => {
    setLoading(true);
    try {
      const data = await adminApi.list<Item>(collection);
      setItems(data);
    } catch (err) {
      setMessage({ tone: 'error', text: (err as Error).message });
    } finally {
      setLoading(false);
    }
  }, [collection]);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(() => {
    if (!query.trim()) return items;
    const q = query.toLowerCase();
    return items.filter((item) =>
      JSON.stringify(item).toLowerCase().includes(q)
    );
  }, [items, query]);

  const startNew = () => {
    setActive(newItemTemplate(collection) as Item);
    setIsNew(true);
    setMessage(null);
  };

  const startEdit = (item: Item) => {
    setActive({ ...item });
    setIsNew(false);
    setMessage(null);
  };

  const updateField = (key: string, value: unknown) => {
    setActive((prev) => (prev ? { ...prev, [key]: value } : prev));
  };

  const save = async () => {
    if (!active) return;
    if (!String(active[schema.titleKey] || '').trim()) {
      setMessage({ tone: 'error', text: `${schema.singular} ${schema.titleKey} is required.` });
      return;
    }
    setSaving(true);
    setMessage(null);
    try {
      const payload = { ...active };
      delete payload.id;
      if (isNew) {
        await adminApi.create(collection, payload);
      } else if (active.id) {
        await adminApi.update(collection, String(active.id), payload);
      }
      await load();
      setActive(null);
      setMessage({ tone: 'success', text: `${schema.singular} saved successfully.` });
    } catch (err) {
      setMessage({ tone: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  const remove = async (id: string) => {
    if (!window.confirm(`Delete this ${schema.singular.toLowerCase()}? This cannot be undone.`)) return;
    try {
      await adminApi.remove(collection, id);
      if (active?.id === id) setActive(null);
      await load();
      setMessage({ tone: 'success', text: `${schema.singular} deleted.` });
    } catch (err) {
      setMessage({ tone: 'error', text: (err as Error).message });
    }
  };

  if (active) {
    return (
      <div className="space-y-5">
        <div className="flex items-center justify-between gap-3">
          <AdminButton variant="ghost" onClick={() => setActive(null)}>
            <ArrowLeft className="w-4 h-4" />
            Back to {schema.plural}
          </AdminButton>
          <div className="flex items-center gap-2">
            {!isNew && active.id && (
              <AdminButton variant="danger" size="sm" onClick={() => remove(String(active.id))}>
                <Trash2 className="w-3.5 h-3.5" />
                Delete
              </AdminButton>
            )}
            <AdminButton onClick={save} disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
              {isNew ? `Create ${schema.singular}` : 'Save Changes'}
            </AdminButton>
          </div>
        </div>

        {message && <StatusBanner tone={message.tone}>{message.text}</StatusBanner>}

        <AdminCard>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {schema.fields.map((field) => (
              <FieldRenderer
                key={field.key}
                field={field}
                value={active[field.key]}
                onChange={(value) => updateField(field.key, value)}
              />
            ))}
          </div>
        </AdminCard>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">{schema.plural}</h1>
          <p className="text-sm text-gray-400 mt-1">{schema.description}</p>
        </div>
        <AdminButton onClick={startNew}>
          <Plus className="w-4 h-4" />
          New {schema.singular}
        </AdminButton>
      </div>

      {message && <StatusBanner tone={message.tone}>{message.text}</StatusBanner>}

      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={`Search ${schema.plural.toLowerCase()}...`}
          className={`${inputClass} pl-10`}
        />
      </div>

      {loading ? (
        <div className="flex items-center gap-2 text-gray-400 text-sm py-10 justify-center">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading {schema.plural.toLowerCase()}...
        </div>
      ) : filtered.length === 0 ? (
        <AdminCard className="text-center py-12">
          <p className="text-gray-400 text-sm">
            No {schema.plural.toLowerCase()} yet. Click &ldquo;New {schema.singular}&rdquo; to add one.
          </p>
        </AdminCard>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
          {filtered.map((item) => (
            <AdminCard key={String(item.id)} className="flex flex-col gap-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="text-white font-semibold truncate">
                    {String(item[schema.titleKey] || 'Untitled')}
                  </h3>
                  {schema.subtitleKey && (
                    <p className="text-xs text-blue-400 font-mono mt-0.5">
                      {String(item[schema.subtitleKey] || '')}
                    </p>
                  )}
                </div>
                <div className="flex items-center gap-1.5 shrink-0">
                  {typeof item.featured === 'boolean' && item.featured && (
                    <span className="text-amber-400" title="Featured">
                      <Star className="w-4 h-4 fill-amber-400" />
                    </span>
                  )}
                  {collection === 'projects' && Boolean(item.slug) && (
                    <a
                      href={`/projects/${String(item.slug)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-gray-400 hover:text-white"
                      title="View case study"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  )}
                </div>
              </div>
              <p className="text-xs text-gray-400 line-clamp-2">
                {String(item.shortDescription || item.shortDesc || item.quote || '')}
              </p>
              <div className="flex items-center gap-2 pt-1">
                <AdminButton size="sm" variant="secondary" onClick={() => startEdit(item)}>
                  Edit
                </AdminButton>
                <AdminButton size="sm" variant="danger" onClick={() => item.id && remove(String(item.id))}>
                  <Trash2 className="w-3.5 h-3.5" />
                </AdminButton>
              </div>
            </AdminCard>
          ))}
        </div>
      )}
    </div>
  );
}
