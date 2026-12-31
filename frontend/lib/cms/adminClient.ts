'use client';

import type { CmsSettings } from './types';

async function request<T>(url: string, options?: RequestInit): Promise<T> {
  let res: Response;
  try {
    res = await fetch(url, {
      cache: 'no-store',
      credentials: 'same-origin',
      headers: { 'Content-Type': 'application/json' },
      ...options,
    });
  } catch {
    throw new Error('Network error — could not reach the server.');
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    throw new Error((data as { error?: string }).error || `Request failed (${res.status})`);
  }
  return data as T;
}

export const adminApi = {
  login: (password: string) =>
    request<{ success: boolean }>('/api/admin/login', {
      method: 'POST',
      body: JSON.stringify({ password }),
    }),

  logout: () => request<{ success: boolean }>('/api/admin/logout', { method: 'POST' }),

  list: <T>(collection: string) =>
    request<{ items: T[] }>(`/api/admin/collections/${collection}`).then((r) => r.items),

  create: <T>(collection: string, item: Record<string, unknown>) =>
    request<{ item: T }>(`/api/admin/collections/${collection}`, {
      method: 'POST',
      body: JSON.stringify(item),
    }).then((r) => r.item),

  update: <T>(collection: string, id: string, item: Record<string, unknown>) =>
    request<{ item: T }>(`/api/admin/collections/${collection}/${id}`, {
      method: 'PUT',
      body: JSON.stringify(item),
    }).then((r) => r.item),

  remove: (collection: string, id: string) =>
    request<{ success: boolean }>(`/api/admin/collections/${collection}/${id}`, {
      method: 'DELETE',
    }),

  getSettings: () => request<{ settings: CmsSettings }>('/api/admin/settings').then((r) => r.settings),

  saveSettings: (settings: CmsSettings) =>
    request<{ settings: CmsSettings }>('/api/admin/settings', {
      method: 'PUT',
      body: JSON.stringify(settings),
    }).then((r) => r.settings),

  stats: () =>
    request<{
      counts: {
        projects: number;
        featuredProjects: number;
        services: number;
        testimonials: number;
        inquiries: number;
        newInquiries: number;
      };
      recentInquiries: Array<Record<string, unknown>>;
    }>('/api/admin/stats'),
};
