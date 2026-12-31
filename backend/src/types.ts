export interface Inquiry {
  id: string;
  name: string;
  email: string;
  subject?: string;
  projectType: string;
  budget?: string;
  message: string;
  createdAt: string;
  ipAddress?: string;
  userAgent?: string;
}

export interface ProjectData {
  id: string;
  title: string;
  slug: string;
  category: string;
  shortDescription: string;
  fullDescription: string;
  technologies: string[];
  role: string;
  year: string;
  featured: boolean;
  link?: string;
  github?: string;
  metrics?: string;
}

export interface ServiceData {
  number: string;
  title: string;
  category: string;
  shortDesc: string;
  fullDesc: string;
  deliverables: string[];
  techStack: string[];
}
