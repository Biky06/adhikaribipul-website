'use client';

import type { CmsAbout, CmsContact, CmsHome, CmsNova, CmsSettings } from './types';

export type EditablePage = 'home' | 'contact' | 'nova';

export interface EditablePageMap {
  home: CmsHome;
  contact: CmsContact;
  nova: CmsNova;
}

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

  getAbout: () => request<{ about: CmsAbout }>('/api/admin/about').then((r) => r.about),

  saveAbout: (about: CmsAbout) =>
    request<{ about: CmsAbout }>('/api/admin/about', {
      method: 'PUT',
      body: JSON.stringify(about),
    }).then((r) => r.about),

  getPage: <K extends EditablePage>(page: K) =>
    request<{ page: EditablePageMap[K] }>(`/api/admin/pages/${page}`).then((r) => r.page),

  savePage: <K extends EditablePage>(page: K, content: EditablePageMap[K]) =>
    request<{ page: EditablePageMap[K] }>(`/api/admin/pages/${page}`, {
      method: 'PUT',
      body: JSON.stringify(content),
    }).then((r) => r.page),

  passwordStatus: () =>
    request<{ usingDefault: boolean; updatedAt: string | null }>('/api/admin/password'),

  changePassword: (currentPassword: string, newPassword: string, confirmPassword: string) =>
    request<{ success: boolean; updatedAt: string; message: string }>('/api/admin/password', {
      method: 'PUT',
      body: JSON.stringify({ currentPassword, newPassword, confirmPassword }),
    }),

  uploadImage: async (file: File) => {
    const body = new FormData();
    body.append('file', file);
    let res: Response;
    try {
      res = await fetch('/api/admin/upload', {
        method: 'POST',
        body,
        cache: 'no-store',
        credentials: 'same-origin',
      });
    } catch {
      throw new Error('Network error — could not reach the server.');
    }
    const data = (await res.json().catch(() => ({}))) as { success?: boolean; path?: string; error?: string };
    if (!res.ok || !data.success || !data.path) {
      throw new Error(data.error || `Upload failed (${res.status})`);
    }
    return data as { success: true; path: string };
  },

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
      analytics: {
        totalViews: number;
        todayViews: number;
        last7Days: Array<{ date: string; views: number }>;
        lastViewedAt: string;
      };
      recentInquiries: Array<Record<string, unknown>>;
    }>('/api/admin/stats'),
};
