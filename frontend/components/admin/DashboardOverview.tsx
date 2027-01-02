'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import {
  FolderKanban,
  Wrench,
  Quote,
  Inbox,
  Sparkles,
  Loader2,
  ArrowUpRight,
  Eye,
} from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import { AdminCard } from './AdminUI';

interface Stats {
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
  recentInquiries: Array<{
    id: string;
    name: string;
    email: string;
    subject: string;
    createdAt: string;
    status: string;
  }>;
}

export function DashboardOverview() {
  const [stats, setStats] = useState<Stats | null>(null);

  useEffect(() => {
    adminApi.stats().then((data) => setStats(data as Stats));
  }, []);

  if (!stats) {
    return (
      <div className="flex items-center gap-2 text-gray-400 text-sm py-10 justify-center">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading dashboard...
      </div>
    );
  }

  const cards = [
    { label: 'Projects', value: stats.counts.projects, sub: `${stats.counts.featuredProjects} featured`, href: '/admin/projects', icon: FolderKanban, tone: 'blue' },
    { label: 'Services', value: stats.counts.services, sub: 'Offered capabilities', href: '/admin/services', icon: Wrench, tone: 'sky' },
    { label: 'Testimonials', value: stats.counts.testimonials, sub: 'Published quotes', href: '/admin/testimonials', icon: Quote, tone: 'amber' },
    { label: 'Inquiries', value: stats.counts.inquiries, sub: `${stats.counts.newInquiries} unread`, href: '/admin/inquiries', icon: Inbox, tone: 'emerald' },
  ];

  const toneMap: Record<string, string> = {
    blue: 'text-blue-400 bg-blue-500/10 border-blue-500/25',
    sky: 'text-sky-400 bg-sky-500/10 border-sky-500/25',
    amber: 'text-amber-400 bg-amber-500/10 border-amber-500/25',
    emerald: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/25',
  };

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-white tracking-tight flex items-center gap-2">
          <Sparkles className="w-5 h-5 text-amber-400" />
          Dashboard
        </h1>
        <p className="text-sm text-gray-400 mt-1">
          Welcome back. Manage your portfolio content, services, and client inquiries.
        </p>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {cards.map((card) => {
          const Icon = card.icon;
          return (
            <Link key={card.label} href={card.href}>
              <AdminCard className="h-full hover:border-blue-500/40 transition-colors">
                <div className={`w-9 h-9 rounded-xl border flex items-center justify-center ${toneMap[card.tone]}`}>
                  <Icon className="w-4 h-4" />
                </div>
                <p className="text-3xl font-bold text-white mt-3 font-mono">{card.value}</p>
                <p className="text-sm text-gray-300 mt-0.5">{card.label}</p>
                <p className="text-xs text-gray-500 mt-0.5">{card.sub}</p>
              </AdminCard>
            </Link>
          );
        })}
      </div>

      <AdminCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white flex items-center gap-2">
            <Eye className="w-4 h-4 text-blue-400" /> Site Views
          </h2>
          <span className="text-xs text-gray-500">All time</span>
        </div>
        {(() => {
          const days = stats.analytics.last7Days;
          const maxViews = Math.max(...days.map((d) => d.views), 1);
          return (
            <div className="flex flex-col sm:flex-row sm:items-end gap-6">
              <div className="shrink-0">
                <p className="text-4xl font-bold text-white font-mono">
                  {stats.analytics.totalViews.toLocaleString()}
                </p>
                <p className="text-sm text-gray-400 mt-1">Total page views</p>
                <p className="text-xs text-emerald-400 mt-2">
                  +{stats.analytics.todayViews.toLocaleString()} today
                </p>
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-end gap-2 h-24">
                  {days.map((d) => (
                    <div key={d.date} className="flex-1 flex flex-col items-center justify-end gap-1.5">
                      <div
                        className="w-full bg-blue-500/70 rounded-t"
                        style={{ height: `${Math.max(Math.round((d.views / maxViews) * 72), 3)}px` }}
                        title={`${d.views} views on ${d.date}`}
                      />
                      <span className="text-[10px] text-gray-500">
                        {new Date(d.date).toLocaleDateString(undefined, { weekday: 'short' }).slice(0, 2)}
                      </span>
                    </div>
                  ))}
                </div>
                <p className="text-[11px] text-gray-500 mt-1.5">Last 7 days</p>
              </div>
            </div>
          );
        })()}
      </AdminCard>

      <AdminCard>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-sm font-semibold text-white">Recent Inquiries</h2>
          <Link href="/admin/inquiries" className="text-xs text-blue-400 hover:text-blue-300 inline-flex items-center gap-1">
            View all <ArrowUpRight className="w-3 h-3" />
          </Link>
        </div>
        {stats.recentInquiries.length === 0 ? (
          <p className="text-sm text-gray-500 py-4">No inquiries yet. They will appear here as clients reach out.</p>
        ) : (
          <div className="divide-y divide-white/8">
            {stats.recentInquiries.map((inq) => (
              <div key={inq.id} className="py-3 flex items-center justify-between gap-3">
                <div className="min-w-0">
                  <p className="text-sm text-white truncate">{inq.name}</p>
                  <p className="text-xs text-gray-500 truncate">{inq.subject}</p>
                </div>
                <span className="text-[11px] text-gray-500 shrink-0">
                  {new Date(inq.createdAt).toLocaleDateString()}
                </span>
              </div>
            ))}
          </div>
        )}
      </AdminCard>

      <AdminCard className="bg-gradient-to-br from-blue-600/10 to-transparent border-blue-500/20">
        <h2 className="text-sm font-semibold text-white mb-2">Quick Actions</h2>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/projects" className="text-xs px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200">Add a project</Link>
          <Link href="/admin/testimonials" className="text-xs px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200">Add a testimonial</Link>
          <Link href="/admin/settings" className="text-xs px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-gray-200">Edit SEO settings</Link>
        </div>
      </AdminCard>
    </div>
  );
}
