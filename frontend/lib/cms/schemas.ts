export type FieldType =
  | 'text'
  | 'textarea'
  | 'select'
  | 'number'
  | 'boolean'
  | 'tags'
  | 'lines'
  | 'color';

export interface FieldDef {
  key: string;
  label: string;
  type: FieldType;
  options?: string[];
  placeholder?: string;
  help?: string;
  wide?: boolean;
}

export interface CollectionSchema {
  name: 'projects' | 'services' | 'testimonials';
  singular: string;
  plural: string;
  description: string;
  titleKey: string;
  subtitleKey?: string;
  fields: FieldDef[];
}

export const PROJECT_CATEGORIES = [
  'Software Development',
  'Web Development',
  'UI/UX',
  'Digital Product',
  'Brand Identity',
];

export const PROJECT_LAYOUTS = ['featured-large', 'horizontal', 'editorial', 'compact'];

export const SERVICE_CATEGORIES = [
  'Engineering',
  'Design',
  'Creative',
  'Efficiency',
  'Entrepreneurship',
  'Strategy',
];

export const collectionSchemas: Record<'projects' | 'services' | 'testimonials', CollectionSchema> = {
  projects: {
    name: 'projects',
    singular: 'Project',
    plural: 'Projects',
    description: 'Portfolio case studies shown on the home page and /projects gallery.',
    titleKey: 'title',
    subtitleKey: 'category',
    fields: [
      { key: 'title', label: 'Title', type: 'text', placeholder: 'Project name' },
      { key: 'slug', label: 'URL Slug', type: 'text', help: 'Used for /projects/[slug]' },
      { key: 'category', label: 'Category', type: 'select', options: PROJECT_CATEGORIES },
      { key: 'year', label: 'Year', type: 'text', placeholder: 'e.g. 2024 - Present' },
      { key: 'shortDescription', label: 'Short Description', type: 'textarea', wide: true },
      { key: 'fullDescription', label: 'Full Description', type: 'textarea', wide: true },
      { key: 'role', label: 'Role', type: 'text', wide: true },
      { key: 'technologies', label: 'Technologies', type: 'tags', wide: true },
      { key: 'deliverables', label: 'Deliverables', type: 'lines', wide: true },
      { key: 'metrics', label: 'Key Metric / Result', type: 'text', wide: true },
      { key: 'liveUrl', label: 'Live URL', type: 'text' },
      { key: 'githubUrl', label: 'GitHub URL', type: 'text' },
      { key: 'accentColor', label: 'Accent Color', type: 'color' },
      { key: 'layoutType', label: 'Home Layout', type: 'select', options: PROJECT_LAYOUTS },
      { key: 'featured', label: 'Featured on home page', type: 'boolean' },
    ],
  },
  services: {
    name: 'services',
    singular: 'Service',
    plural: 'Services',
    description: 'The service offerings listed across the site and shown to the AI concierge.',
    titleKey: 'title',
    subtitleKey: 'category',
    fields: [
      { key: 'number', label: 'Order Number', type: 'text', placeholder: '01' },
      { key: 'title', label: 'Title', type: 'text' },
      { key: 'category', label: 'Category', type: 'select', options: SERVICE_CATEGORIES },
      { key: 'shortDesc', label: 'Short Description', type: 'textarea', wide: true },
      { key: 'fullDesc', label: 'Full Description', type: 'textarea', wide: true },
      { key: 'idealFor', label: 'Ideal For', type: 'textarea', wide: true },
      { key: 'timeline', label: 'Typical Timeline', type: 'text' },
      { key: 'engagementModel', label: 'Engagement Model', type: 'text' },
      { key: 'deliverables', label: 'Deliverables', type: 'lines', wide: true },
      { key: 'techStack', label: 'Tech Stack', type: 'tags', wide: true },
      { key: 'accentColor', label: 'Accent Color', type: 'color' },
    ],
  },
  testimonials: {
    name: 'testimonials',
    singular: 'Testimonial',
    plural: 'Testimonials',
    description: 'Client endorsements displayed on the home page. Only publish genuine quotes.',
    titleKey: 'name',
    subtitleKey: 'role',
    fields: [
      { key: 'name', label: 'Client Name', type: 'text' },
      { key: 'role', label: 'Role / Title', type: 'text' },
      { key: 'company', label: 'Company', type: 'text' },
      { key: 'avatar', label: 'Avatar Image URL', type: 'text' },
      { key: 'quote', label: 'Quote', type: 'textarea', wide: true },
      { key: 'rating', label: 'Rating (1-5)', type: 'number' },
      { key: 'featured', label: 'Show on home page', type: 'boolean' },
    ],
  },
};

export function newItemTemplate(collection: 'projects' | 'services' | 'testimonials') {
  if (collection === 'projects') {
    return {
      title: '',
      slug: '',
      category: PROJECT_CATEGORIES[0],
      year: new Date().getFullYear().toString(),
      shortDescription: '',
      fullDescription: '',
      role: '',
      technologies: [],
      deliverables: [],
      metrics: '',
      liveUrl: '',
      githubUrl: '',
      accentColor: '#3B82F6',
      layoutType: 'horizontal',
      featured: false,
    };
  }
  if (collection === 'services') {
    return {
      number: '01',
      title: '',
      category: SERVICE_CATEGORIES[0],
      shortDesc: '',
      fullDesc: '',
      idealFor: '',
      timeline: '',
      engagementModel: '',
      deliverables: [],
      techStack: [],
      accentColor: '#3B82F6',
    };
  }
  return {
    name: '',
    role: '',
    company: '',
    avatar: '',
    quote: '',
    rating: 5,
    featured: true,
  };
}
