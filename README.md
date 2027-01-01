# Bipul Adhikari — Portfolio & WebCraft Studios

Personal portfolio and brand platform for **Bipul Adhikari** — Programmer, Graphic Designer, Software Developer, Entrepreneur, and Founder & CEO of **WebCraft Studios Pvt. Ltd.**

Everything runs as a single Next.js app. Content is file-backed, editable from a built-in admin panel, and served with production SEO out of the box.

---

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS 4** + **Framer Motion**
- **lucide-react** for icons
- **@google/genai** for the ADK NOVA assistant (optional — falls back to a local advisor without a key)

---

## Structure

```
frontend/
├── app/
│   ├── page.tsx              # Home — hero, code terminal, work, services
│   ├── about/                # Story, timeline, approach, skills
│   ├── projects/             # Gallery + dynamic [slug] case studies
│   ├── services/             # Service breakdown + WebCraft Studios
│   ├── ai/                   # ADK NOVA assistant
│   ├── contact/              # Inquiry form (validation + honeypot)
│   ├── admin/                # Protected CMS (projects, services, testimonials, inquiries, settings)
│   ├── api/                  # contact, chat, and admin endpoints
│   ├── sitemap.ts            # Dynamic sitemap.xml
│   └── robots.ts             # Dynamic robots.txt
├── components/               # UI, layout, and section components
├── content/                  # JSON data written by the CMS
└── lib/
    ├── cms/                  # Store, auth, schemas, defaults
    ├── data/                 # Seed content (profile, projects, services, skills)
    └── seo.ts                # Schema builders + canonical URL
```

---

## Getting started

```bash
cd frontend
npm install
npm run dev
```

Open [http://localhost:5000](http://localhost:5000).

Production build:

```bash
npm run build
npm start
```

---

## Admin CMS

Log in at **`/admin/login`** (visiting `/admin` will redirect you there).

- The initial password comes from the `ADMIN_PASSWORD` value in your `.env.local` (see `.env.local.example`). Change it from the **Security** screen inside the panel — the new password is stored hashed and the environment value stops being used.
- Manage projects, services, testimonials, site settings, and read incoming inquiries.
- Edits are persisted to the JSON files in `content/` and picked up by the public site on the next request.

---

## Email notifications

Every contact-form submission is stored in the CMS and emailed to the owner. Configure one provider in `.env.local`:

- **Resend** — set `RESEND_API_KEY` (nothing else needed).
- **SMTP** — set `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` (works with any cPanel / Hostinger / Zoho / Gmail mailbox).

Also available: `MAIL_TO` (recipient, defaults to the profile email), `MAIL_FROM` (sender), and `MAIL_AUTO_REPLY=true` to send the visitor a courtesy copy.

Without a provider configured, inquiries still save to the CMS and appear in the admin dashboard — mail is simply skipped and logged.

---

## Unique features

- **⌘K command palette** — jump to any page, project, or service, or fire an action (ask ADK NOVA, start a brief, copy the email).
- **ADK NOVA AI concierge** — a site-aware assistant with a local fallback when no API key is set.
- **Instant project estimator** — pick scope, add-ons, and timeline to get an indicative budget, then send the brief straight to the contact form.
- **Live availability badge** and **CMS-managed testimonials**.

---

## SEO

- Dynamic `sitemap.xml` and `robots.txt` built from live CMS content.
- JSON-LD schema: Person, Organization, WebSite, ProfilePage, CreativeWork, BreadcrumbList, ItemList, and WebApplication.
- Per-route canonical URLs, Open Graph, and Twitter cards.
- Optional Google Analytics and Search Console verification via site settings.

Set the canonical domain through the `domain` field in admin settings (defaults to `adhikaribipul.com.np`).

---

## Notes

- `GEMINI_API_KEY` is optional. Without it, the assistant answers from a local knowledge base. See `.env.local.example`.
- The site reads content on each request (`force-dynamic`), so CMS changes appear without a rebuild.

---

Designed & built for **Bipul Adhikari** and **WebCraft Studios Pvt. Ltd.** All rights reserved.
