import { NextResponse } from 'next/server';
import { getProjects, getServices, getTestimonials, getInquiries } from '@/lib/cms/store';

export async function GET() {
  const projects = getProjects();
  const services = getServices();
  const testimonials = getTestimonials();
  const inquiries = getInquiries();

  return NextResponse.json({
    counts: {
      projects: projects.length,
      featuredProjects: projects.filter((p) => p.featured).length,
      services: services.length,
      testimonials: testimonials.length,
      inquiries: inquiries.length,
      newInquiries: inquiries.filter((i) => i.status === 'new').length,
    },
    recentInquiries: inquiries.slice(0, 5),
  });
}
