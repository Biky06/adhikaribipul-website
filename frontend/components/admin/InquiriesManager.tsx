'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { Mail, Trash2, Loader2, Archive, CheckCircle2, Inbox } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import type { Inquiry } from '@/lib/cms/types';
import { AdminButton, AdminCard, StatusBanner } from './AdminUI';

const FILTERS: Array<{ key: 'all' | Inquiry['status']; label: string }> = [
  { key: 'all', label: 'All' },
  { key: 'new', label: 'New' },
  { key: 'read', label: 'Read' },
  { key: 'archived', label: 'Archived' },
];

export function InquiriesManager() {
  const [items, setItems] = useState<Inquiry[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | Inquiry['status']>('all');
  const [expanded, setExpanded] = useState<string | null>(null);
  const [message, setMessage] = useState<string | null>(null);

  const load = useCallback(async () => {
    setLoading(true);
    try {
      setItems(await adminApi.list<Inquiry>('inquiries'));
    } catch (err) {
      setMessage((err as Error).message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    load();
  }, [load]);

  const filtered = useMemo(
    () => (filter === 'all' ? items : items.filter((i) => i.status === filter)),
    [items, filter]
  );

  const setStatus = async (id: string, status: Inquiry['status']) => {
    await adminApi.update('inquiries', id, { status });
    await load();
  };

  const remove = async (id: string) => {
    if (!window.confirm('Delete this inquiry permanently?')) return;
    await adminApi.remove('inquiries', id);
    await load();
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Inquiries</h1>
          <p className="text-sm text-gray-400 mt-1">
            Contact form submissions captured from adhikaribipul.com.np.
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {FILTERS.map((f) => (
            <button
              key={f.key}
              onClick={() => setFilter(f.key)}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors cursor-pointer ${
                filter === f.key
                  ? 'bg-blue-600 text-white'
                  : 'bg-white/5 text-gray-400 hover:text-white border border-white/8'
              }`}
            >
              {f.label}
            </button>
          ))}
        </div>
      </div>

      {message && <StatusBanner tone="error">{message}</StatusBanner>}

      {loading ? (
        <div className="flex items-center gap-2 text-gray-400 text-sm py-10 justify-center">
          <Loader2 className="w-4 h-4 animate-spin" /> Loading inquiries...
        </div>
      ) : filtered.length === 0 ? (
        <AdminCard className="text-center py-14">
          <Inbox className="w-8 h-8 text-gray-600 mx-auto mb-3" />
          <p className="text-gray-400 text-sm">No inquiries in this view yet.</p>
        </AdminCard>
      ) : (
        <div className="space-y-3">
          {filtered.map((inq) => {
            const isOpen = expanded === inq.id;
            return (
              <AdminCard key={inq.id} className="space-y-3">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <button
                    className="text-left flex-1 min-w-0 cursor-pointer"
                    onClick={() => {
                      setExpanded(isOpen ? null : inq.id);
                      if (!isOpen && inq.status === 'new') setStatus(inq.id, 'read');
                    }}
                  >
                    <div className="flex items-center gap-2">
                      <Mail className="w-4 h-4 text-blue-400 shrink-0" />
                      <span className="text-white font-semibold truncate">{inq.name}</span>
                      {inq.status === 'new' && (
                        <span className="text-[10px] font-mono uppercase tracking-wider px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                          New
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-gray-400 mt-1 truncate">
                      {inq.email} • {inq.projectType} • {new Date(inq.createdAt).toLocaleString()}
                    </p>
                    {!isOpen && (
                      <p className="text-xs text-gray-500 mt-1 line-clamp-1">{inq.subject}</p>
                    )}
                  </button>
                  <div className="flex items-center gap-1.5 shrink-0">
                    <a
                      href={`mailto:${inq.email}?subject=Re: ${encodeURIComponent(inq.subject)}`}
                      className="inline-flex items-center gap-1.5 text-xs px-3 py-1.5 rounded-lg bg-blue-600 hover:bg-blue-500 text-white transition-colors"
                    >
                      Reply
                    </a>
                    <AdminButton size="sm" variant="secondary" onClick={() => setStatus(inq.id, 'archived')}>
                      <Archive className="w-3.5 h-3.5" />
                    </AdminButton>
                    <AdminButton size="sm" variant="danger" onClick={() => remove(inq.id)}>
                      <Trash2 className="w-3.5 h-3.5" />
                    </AdminButton>
                  </div>
                </div>

                {isOpen && (
                  <div className="pt-3 border-t border-white/8 space-y-3">
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
                      <div>
                        <p className="text-gray-500">Subject</p>
                        <p className="text-gray-200">{inq.subject}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Project Type</p>
                        <p className="text-gray-200">{inq.projectType}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Budget</p>
                        <p className="text-gray-200">{inq.budget}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Status</p>
                        <p className="text-gray-200 capitalize">{inq.status}</p>
                      </div>
                    </div>
                    <div className="rounded-xl bg-[#0B0E15] border border-white/8 p-4">
                      <p className="text-sm text-gray-200 whitespace-pre-wrap">{inq.message}</p>
                    </div>
                    <div className="flex items-center gap-2">
                      <AdminButton size="sm" variant="secondary" onClick={() => setStatus(inq.id, 'new')}>
                        <CheckCircle2 className="w-3.5 h-3.5" /> Mark unread
                      </AdminButton>
                    </div>
                  </div>
                )}
              </AdminCard>
            );
          })}
        </div>
      )}
    </div>
  );
}
