import { getProjects, saveProjects, getServices, saveServices, getTestimonials, saveTestimonials, getInquiries, saveInquiries } from './store';
import type { Project, ServiceItem, Testimonial, Inquiry } from './types';

export type CollectionName = 'projects' | 'services' | 'testimonials' | 'inquiries';

const COLLECTION_NAMES: CollectionName[] = ['projects', 'services', 'testimonials', 'inquiries'];

export function isCollectionName(value: string): value is CollectionName {
  return (COLLECTION_NAMES as string[]).includes(value);
}

export function readCollection(name: CollectionName): unknown[] {
  switch (name) {
    case 'projects':
      return getProjects();
    case 'services':
      return getServices();
    case 'testimonials':
      return getTestimonials();
    case 'inquiries':
      return getInquiries();
  }
}

export function writeCollection(name: CollectionName, items: unknown[]): void {
  switch (name) {
    case 'projects':
      saveProjects(items as Project[]);
      return;
    case 'services':
      saveServices(items as ServiceItem[]);
      return;
    case 'testimonials':
      saveTestimonials(items as Testimonial[]);
      return;
    case 'inquiries':
      saveInquiries(items as Inquiry[]);
      return;
  }
}

export function findIndexById(items: unknown[], id: string): number {
  return items.findIndex((item) => {
    if (item && typeof item === 'object' && 'id' in item) {
      return String((item as { id: unknown }).id) === id;
    }
    return false;
  });
}
