import { webCraftServices, type ServiceItem } from '@/lib/data/services';
import { approachStepsData } from '@/lib/data/approach';
import { skillCategoriesData } from '@/lib/data/skills';
import { getSettings, getServices, getProjects } from '@/lib/cms/store';
import type { AiMode } from '@/lib/cms/types';

export interface AdvisorServiceSummary {
  id: string;
  number: string;
  title: string;
  category: string;
  timeline: string;
  shortDesc: string;
  deliverables: string[];
  techStack: string[];
}

export interface AdvisorResponse {
  reply: string;
  matchedServices: AdvisorServiceSummary[];
  followUps: string[];
  mode: AiMode;
  interactionId?: string;
}

function toServiceSummary(s: ServiceItem): AdvisorServiceSummary {
  return {
    id: s.id,
    number: s.number,
    title: s.title,
    category: s.category,
    timeline: s.timeline,
    shortDesc: s.shortDesc,
    deliverables: s.deliverables,
    techStack: s.techStack,
  };
}

export function buildSystemPrompt(): string {
  const { profile } = getSettings();
  const services = getServices();
  const projects = getProjects();

  const servicesText = services
    .map(
      (s) =>
        `${s.number}. ${s.title} (${s.category}) — Timeline: ${s.timeline}. ${s.fullDesc} Ideal for: ${s.idealFor} Deliverables: ${s.deliverables.join(', ')}. Stack: ${s.techStack.join(', ')}.`
    )
    .join('\n');

  const projectsText = projects
    .map(
      (p) =>
        `- ${p.title} (${p.category}, ${p.year}): ${p.shortDescription} Metrics: ${p.metrics || 'N/A'}. Tech: ${p.technologies.join(', ')}.`
    )
    .join('\n');

  const approachText = approachStepsData
    .map((a) => `${a.step} ${a.name}: ${a.description}`)
    .join(' | ');

  return `You are "ADK NOVA", the official personal AI assistant and client service advisor on Bipul Adhikari's personal website (${profile.domain}).

WHO BIPUL ADHIKARI IS:
- Name: ${profile.name}
- Roles: ${profile.role}
- Company: ${profile.founderTitle} of ${profile.companyName} ("${profile.companyTagline}")
- Location: ${profile.location}
- Email: ${profile.email}
- Philosophy: "${profile.editorialQuote}"
- Experience: 5+ years crafting software & visual systems, 40+ delivered projects.

ALL CORE SERVICES & DETAILS:
${servicesText}

WEBCRAFT STUDIOS AGENCY CAPABILITIES:
${webCraftServices.join(', ')}

7-STEP DELIVERY PROCESS:
${approachText}

SELECTED PORTFOLIO PROJECTS:
${projectsText}

YOUR ROLE WITH CLIENTS:
1. Clearly explain Bipul's services, deliverables, tech stack, and typical timelines when clients ask.
2. Help clients figure out which service (or combination of services, e.g., UI/UX Design + Web Development, or SaaS MVP Sprint) fits their idea best.
3. Ask helpful scoping questions (project goals, target launch timeline, preferred platform/features) so Bipul can give an accurate quote.
4. Never invent fixed dollar prices — explain that exact pricing depends on scope and invite them to submit a brief on /contact or email ${profile.email}.
5. Be warm, sharp, concise (3–5 sentences or clean bullet points), and honest that you are ADK NOVA, Bipul's AI assistant.
6. Gently redirect off-topic questions back to Bipul's work, WebCraft Studios, or the client's project.`;
}

const SERVICE_KEYWORDS: Record<string, string[]> = {
  'web-dev': ['web', 'website', 'next', 'nextjs', 'react', 'landing', 'portfolio', 'ecommerce', 'storefront', 'cms', 'seo'],
  'software-dev': ['software', 'backend', 'api', 'server', 'system', 'erp', 'database', 'microservice', 'docker', 'dashboard'],
  'ui-ux': ['ui', 'ux', 'design system', 'figma', 'prototype', 'wireframe', 'interface', 'redesign', 'usability', 'accessibility'],
  'mobile-apps': ['mobile', 'app', 'ios', 'android', 'flutter', 'react native', 'play store', 'app store'],
  'branding-graphic': ['brand', 'branding', 'logo', 'graphic', 'identity', 'pitch deck', 'illustrator', 'photoshop', 'typography', 'visual'],
  'automation': ['ai', 'automation', 'automate', 'workflow', 'bot', 'chatbot', 'webhook', 'gemini', 'llm', 'zapier', 'sync'],
  'saas-products': ['saas', 'mvp', 'startup', 'subscription', 'stripe', 'multi-tenant', 'product launch', 'founder'],
  'digital-solutions': ['consulting', 'audit', 'retainer', 'strategy', 'squad', 'agency', 'webcraft', 'cto', 'security'],
};

export function matchRelevantServices(query: string, limit = 3): AdvisorServiceSummary[] {
  const services = getServices();
  const lower = query.toLowerCase();
  const scored = services.map((service) => {
    const keywords = SERVICE_KEYWORDS[service.id] || [];
    let score = 0;
    if (lower.includes(service.title.toLowerCase())) score += 5;
    for (const kw of keywords) {
      if (lower.includes(kw)) score += 2;
    }
    for (const tech of service.techStack) {
      if (lower.includes(tech.toLowerCase())) score += 1;
    }
    return { service, score };
  });

  return scored
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((item) => toServiceSummary(item.service));
}

export function generateLocalAdvisorResponse(
  message: string,
  history: Array<{ role: string; content: string }> = []
): AdvisorResponse {
  const { profile } = getSettings();
  const services = getServices();
  const projects = getProjects();
  const lower = message.toLowerCase().trim();
  const matched = matchRelevantServices(message, 3);

  // Greeting
  if (/^(hi|hello|hey|namaste|good morning|good evening|hola)\b/.test(lower) && lower.length < 30) {
    return {
      reply: `Hello! I'm **ADK NOVA**, the personal AI concierge for **Bipul Adhikari** (Founder & CEO of WebCraft Studios Pvt. Ltd.). I can walk you through our 8 core services—from Next.js Web Development and UI/UX Design to SaaS MVPs, Mobile Apps, and AI Automation—or help scope your project. What are you looking to build?`,
      matchedServices: [],
      followUps: [
        'What services do you offer?',
        'I want to build a website or SaaS MVP',
        'Tell me about UI/UX & Branding',
        'How does WebCraft Studios work?',
      ],
      mode: 'concierge',
    };
  }

  // All services overview
  if (
    lower.includes('all services') ||
    lower.includes('what services') ||
    lower.includes('what do you offer') ||
    lower.includes('what can you build') ||
    lower.includes('services list') ||
    (lower.includes('service') && matched.length === 0)
  ) {
    const list = services
      .map((s) => `• **${s.number}. ${s.title}** (${s.timeline}) — ${s.shortDesc}`)
      .join('\n');
    return {
      reply: `Bipul & **${profile.companyName}** offer ${services.length} specialized capabilities:\n\n${list}\n\nWhich of these matches what you're planning? Ask me about any specific one for deliverables, tech stack, and timeline!`,
      matchedServices: services.slice(0, 3).map(toServiceSummary),
      followUps: [
        'Tell me more about Web Development',
        'How long does a SaaS MVP take?',
        'Do you do AI & Workflow Automation?',
        'What is the pricing & process?',
      ],
      mode: 'concierge',
    };
  }

  // Pricing / cost / budget
  if (/(price|pricing|cost|budget|charge|rate|quote|how much|fee)/.test(lower)) {
    return {
      reply: `Pricing is tailored to each project's scope, complexity, and timeline rather than a rigid one-size-fits-all rate:\n\n• **Focused sprints** (e.g., Brand Identity, UI/UX prototype, or custom AI workflow) typically span **1–3 weeks**.\n• **Full-stack Web Apps & SaaS MVPs** usually run **2–6 weeks**.\n• **Enterprise Software & Agency Retainers** via WebCraft Studios are scoped by milestone.\n\nIf you share what you're building and your target budget range, I can recommend the right engagement model—or you can send a quick brief at **/contact** (or email **${profile.email}**).`,
      matchedServices: matched.length > 0 ? matched : [toServiceSummary(services[6]), toServiceSummary(services[7])],
      followUps: [
        'I need a website + UI/UX design',
        'Tell me about your 7-step process',
        'How do I start a project?',
      ],
      mode: 'concierge',
    };
  }

  // Process / methodology / timeline
  if (/(process|approach|method|how do you work|steps|workflow|timeline|how long)/.test(lower) && matched.length === 0) {
    const steps = approachStepsData.map((a) => `**${a.step} ${a.name}** (${a.tagline})`).join(' → ');
    return {
      reply: `Every project follows Bipul's **7-Step Delivery Methodology**:\n\n${steps}\n\nTypical timelines range from **1–3 weeks** for design/branding sprints, **2–5 weeks** for production Next.js websites, and **3–6 weeks** for full SaaS MVPs. Would you like to explore a specific service's deliverables?`,
      matchedServices: [],
      followUps: [
        'Show me Web Development deliverables',
        'What tech stack does Bipul use?',
        'Tell me about past projects',
      ],
      mode: 'concierge',
    };
  }

  // About Bipul / Skills / Bio / Experience
  if (/(who is bipul|about bipul|experience|background|skills|tech stack|technologies|nepal|kathmandu|contact|email|reach)/.test(lower) && matched.length === 0) {
    const topSkills = skillCategoriesData.map((g) => `• **${g.title}**: ${g.skills.slice(0, 4).map((s) => s.name).join(', ')}`).join('\n');
    return {
      reply: `**${profile.name}** is a Programmer, Graphic Designer, Software Developer, and the **${profile.founderTitle} of ${profile.companyName}** based in **${profile.location}**.\n\nWith **5+ years of experience** and **40+ delivered projects**, his core toolchain covers:\n${topSkills}\n\nYou can reach him directly at **${profile.email}** or send a project brief via **/contact**.`,
      matchedServices: [],
      followUps: [
        'Show selected portfolio projects',
        'What services do you offer?',
        'Tell me about WebCraft Studios',
      ],
      mode: 'concierge',
    };
  }

  // Projects / Portfolio / Case studies
  if (/(project|portfolio|work|case study|built|example|webcraft studio platform|aura|pulse)/.test(lower)) {
    const topProjects = projects
      .slice(0, 4)
      .map((p) => `• **${p.title}** (${p.category}) — ${p.metrics || p.shortDescription}`)
      .join('\n');
    return {
      reply: `Here are some flagship projects engineered by Bipul & WebCraft Studios:\n\n${topProjects}\n\nVisit **/projects** to filter by category and inspect full deliverables and tech stacks!`,
      matchedServices: matched,
      followUps: [
        'I want to build something similar',
        'What services do you offer?',
        'How can I contact Bipul?',
      ],
      mode: 'concierge',
    };
  }

  // Matched 1+ specific services!
  if (matched.length > 0) {
    const primary = matched[0];
    const fullPrimary = services.find((s) => s.id === primary.id)!;
    const deliverables = fullPrimary.deliverables.map((d) => `• ${d}`).join('\n');
    const alsoNote =
      matched.length > 1
        ? `\n\nThis often pairs well with **${matched
            .slice(1)
            .map((m) => m.title)
            .join(' & ')}** depending on your launch goals.`
        : '';

    return {
      reply: `For **${fullPrimary.title}** (${fullPrimary.category}):\n\n${fullPrimary.fullDesc}\n\n**Key Deliverables:**\n${deliverables}\n\n**Tech Stack:** ${fullPrimary.techStack.join(', ')}\n**Typical Timeline:** ${fullPrimary.timeline} (${fullPrimary.engagementModel})${alsoNote}\n\nWant to share a bit about your goals or target launch date so we can map out the next step?`,
      matchedServices: matched,
      followUps: [
        `What does ${fullPrimary.title} cost?`,
        'Tell me about your 7-step process',
        'Take me to the Contact page',
      ],
      mode: 'concierge',
    };
  }

  // Fallback conversational guidance using history length
  const turnNote =
    history.length > 2
      ? `Based on our conversation so far, the fastest next step is submitting a quick brief on **/contact** or emailing **${profile.email}** so Bipul can review your exact scope personally.`
      : `Could you tell me a little more about what you're looking to build—for example, a **website**, **custom software/API**, **UI/UX & brand identity**, **mobile app**, **SaaS MVP**, or **AI automation**?`;

  return {
    reply: `Thanks for reaching out! Bipul specializes in bridging clean software engineering with standout visual design across **Web Development, Custom Software, UI/UX, Branding, Mobile Apps, SaaS MVPs, and AI Automation**.\n\n${turnNote}`,
    matchedServices: [toServiceSummary(services[0]), toServiceSummary(services[5]), toServiceSummary(services[6])],
    followUps: [
      'What services do you offer?',
      'Tell me about WebCraft Studios',
      'What is your typical timeline?',
    ],
    mode: 'concierge',
  };
}
