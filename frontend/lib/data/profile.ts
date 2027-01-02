export interface SocialLink {
  name: string;
  url: string;
  handle: string;
  iconName: 'github' | 'linkedin' | 'twitter' | 'instagram' | 'mail' | 'external';
}

export interface ProfileData {
  name: string;
  domain: string;
  eyebrow: string;
  tagline: string;
  supportingText: string;
  role: string;
  rolesList: string[];
  founderTitle: string;
  companyName: string;
  companyTagline: string;
  companyUrl: string;
  location: string;
  email: string;
  editorialQuote: string;
  editorialParagraphs: string[];
  socialLinks: SocialLink[];
  stats: { label: string; value: string; helper: string }[];
}

export const profileData: ProfileData = {
  name: 'Bipul Adhikari',
  domain: 'adhikaribipul.com.np',
  eyebrow: 'BIPUL ADHIKARI / DIGITAL CREATOR',
  tagline: 'Building Digital Experiences Where Code Meets Creativity.',
  supportingText:
    'Programmer, graphic designer, software developer, and Founder & CEO of WebCraft Studios Pvt. Ltd. Bridging rigorous engineering with editorial design to craft scalable software, digital products, and enduring brand systems.',
  role: 'Programmer • Graphic Designer • Software Developer • Entrepreneur',
  rolesList: [
    'Software Development',
    'Web Systems',
    'UI/UX Design',
    'Graphic Design',
    'Brand Identity',
    'Digital Products',
    'AI & Automation',
    'Entrepreneurship',
  ],
  founderTitle: 'Founder & CEO',
  companyName: 'WebCraft Studios Pvt. Ltd.',
  companyTagline: 'We Craft Ideas Into Reality.',
  companyUrl: 'https://webcraftstudios.com',
  location: 'Pokhara, Nepal (Available Worldwide)',
  email: 'contact.bipuladk@gmail.com',
  editorialQuote: "I don't just build websites. I build digital experiences.",
  editorialParagraphs: [
    'The modern digital landscape is saturated with generic templates and disconnected interfaces. True impact happens when clean code, deliberate design, and product intuition operate in complete harmony.',
    'As both an engineer and a designer, I eliminate the friction between concept and execution. Every interaction is engineered for speed, every layout is composed with editorial precision, and every product is built with business scalability at its core.',
    'Through WebCraft Studios Pvt. Ltd. and independent software ventures, I partner with forward-thinking teams worldwide to transform ambitious concepts into enduring digital realities.',
  ],
  socialLinks: [
    { name: 'GitHub', url: 'https://github.com/bipuladhikari', handle: '@bipuladhikari', iconName: 'github' },
    { name: 'LinkedIn', url: 'https://www.linkedin.com/in/bipul-adhikari-829089315', handle: '/in/bipul-adhikari-829089315', iconName: 'linkedin' },
    { name: 'Twitter / X', url: 'https://x.com/bipuladhikari', handle: '@bipuladhikari', iconName: 'twitter' },
    { name: 'Instagram', url: 'https://www.instagram.com/bipuladhikari135', handle: '@bipuladhikari135', iconName: 'instagram' },
    { name: 'WebCraft Studios', url: 'https://webcraftstudios.com', handle: 'webcraftstudios.com', iconName: 'external' },
    { name: 'Email', url: 'mailto:contact.bipuladk@gmail.com', handle: 'contact.bipuladk@gmail.com', iconName: 'mail' },
  ],
  stats: [
    { value: '5+', label: 'Years Crafting Systems', helper: 'Code & Visual Design' },
    { value: '40+', label: 'Projects Delivered', helper: 'Web, SaaS & Brand' },
    { value: '99+', label: 'Performance Target', helper: 'Core Web Vitals' },
    { value: 'CEO', label: 'WebCraft Studios', helper: 'Pvt. Ltd. Leadership' },
  ],
};
