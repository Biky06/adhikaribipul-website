import { NextResponse } from 'next/server';
import {
  getProjects,
  getServices,
  getTestimonials,
  getInquiries,
  getAnalytics,
} from '@/lib/cms/store';

export async function GET() {
  const projects = getProjects();
  const services = getServices();
  const testimonials = getTestimonials();
  const inquiries = getInquiries();
  const analytics = getAnalytics();

  const today = new Date().toISOString().slice(0, 10);
  const dailyViews = analytics.dailyViews;

  // Last 7 days (oldest → newest) for the dashboard chart.
  const last7Days = Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const key = d.toISOString().slice(0, 10);
    return { date: key, views: dailyViews[key] || 0 };
  });

  return NextResponse.json({
    counts: {
      projects: projects.length,
      featuredProjects: projects.filter((p) => p.featured).length,
      services: services.length,
      testimonials: testimonials.length,
      inquiries: inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === 'new').length,
    },
    analytics: {
      totalViews: analytics.totalViews,
      todayViews: dailyViews[today] || 0,
      last7Days,
      lastViewedAt: analytics.lastViewedAt,
    },
    recentInquiries: inquiries.slice(0, 5),
  });
}
