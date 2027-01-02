'use client';

import React, { useState } from 'react';
import { useSearchParams } from 'next/navigation';
import { Send, CheckCircle2, AlertCircle, Sparkles, Mail, MapPin, Globe } from 'lucide-react';
import { submitContactInquiry, submitContactInquiryViaRelay } from '@/lib/api';
import { trackInquiryConversion } from '@/lib/tracking';
import { Button } from '@/components/ui/Button';
import { useAIChat } from '@/components/ai/AIChatContext';
import { useSiteContent, useContact } from '@/components/cms/PublicContentProvider';

// Static hosting has no /api/contact, so fall back to a mailto handoff.
const IS_STATIC_EXPORT = process.env.NEXT_PUBLIC_STATIC_EXPORT === 'true';

export const ContactForm: React.FC = () => {
  const searchParams = useSearchParams();
  const { openChat } = useAIChat();
  const { services, settings } = useSiteContent();
  const profile = settings.profile;
  const { budgetRanges } = useContact();
  const defaultBudget = budgetRanges[budgetRanges.length - 1] ?? 'Flexible / Discussion';

  // Ad-platform conversion config (no-op unless IDs are configured in the CMS).
  const { googleAdsId, googleAdsConversionLabel, metaPixelId } = settings.seo;
  const adsSendTo = googleAdsId
    ? googleAdsConversionLabel
      ? `${googleAdsId}/${googleAdsConversionLabel}`
      : googleAdsId
    : undefined;

  const projectTypes = [
    ...services.map((s) => s.title),
    'WebCraft Studios Agency Retainer',
    'Other / Strategic Advisory',
  ];

  const [formData, setFormData] = useState(() => {
    const preselectedService = searchParams.get('service');
    const prefilledSummary = searchParams.get('summary');
    return {
      name: '',
      email: '',
      subject: '',
      projectType:
        preselectedService && projectTypes.includes(preselectedService)
          ? preselectedService
          : projectTypes[0],
      budget: defaultBudget,
      message: prefilledSummary || '',
      _hp_company: '',
    };
  });

  const [isLoading, setIsLoading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [statusMessage, setStatusMessage] = useState('');

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const openMailFallback = () => {
    const mailtoSubject = encodeURIComponent(
      formData.subject.trim() || `New project inquiry from ${formData.name.trim()}`
    );
    const mailtoBody = encodeURIComponent(
      [
        `Name: ${formData.name}`,
        `Email: ${formData.email}`,
        `Service / Project Type: ${formData.projectType}`,
        `Estimated Budget: ${formData.budget}`,
        `Subject: ${formData.subject}`,
        '',
        'Project Details & Goals:',
        formData.message,
      ].join('\n')
    );
    window.location.href = `mailto:${profile.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus('success');
    setStatusMessage(
      `Opening your email app to send this to ${profile.email}. If it doesn't open, please email ${profile.email} directly.`
    );
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.name.trim() || !formData.email.trim() || formData.message.trim().length < 10) {
      setStatus('error');
      setStatusMessage('Please fill in your name, email, and a short message (at least 10 characters).');
      return;
    }

    if (IS_STATIC_EXPORT) {
      setIsLoading(true);
      const relay = await submitContactInquiryViaRelay(formData);
      setIsLoading(false);

      if (relay.success) {
        setStatus('success');
        setStatusMessage(relay.message || `Your inquiry was delivered to ${profile.email}.`);
        trackInquiryConversion({ adsSendTo, metaPixelId });
        setFormData({
          name: '',
          email: '',
          subject: '',
          projectType: projectTypes[0],
          budget: defaultBudget,
          message: '',
          _hp_company: '',
        });
        return;
      }

      // Relay unavailable — hand the composed message to the visitor's mail app.
      openMailFallback();
      return;
    }

    setIsLoading(true);
    setStatus('idle');

    try {
      const response = await submitContactInquiry(formData);
      if (response.success) {
        setStatus('success');
        setStatusMessage(
          response.message || 'Thank you for reaching out! Bipul will review your inquiry promptly.'
        );
        trackInquiryConversion({ adsSendTo, metaPixelId });
        setFormData({
          name: '',
          email: '',
          subject: '',
          projectType: projectTypes[0],
          budget: defaultBudget,
          message: '',
          _hp_company: '',
        });
      } else {
        setStatus('error');
        setStatusMessage(response.error || 'Failed to submit inquiry. Please try again.');
      }
    } catch {
      setStatus('error');
      setStatusMessage(`Network error occurred. Please email ${profile.email} directly.`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
      <div className="lg:col-span-5 space-y-8">
        <div className="space-y-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-400 text-xs font-mono uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Initiate Collaboration</span>
          </div>
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.15]">
            Have an idea?<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-sky-300 to-white">
              Let&apos;s build it.
            </span>
          </h1>
          <p className="text-sm sm:text-base text-gray-300 leading-relaxed">
            Whether you need a web application, custom software, UI/UX design system, brand identity, or AI workflow automation through WebCraft Studios, send a brief below—or ask ADK NOVA first to scope your project.
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-between gap-4">
          <div>
            <p className="text-xs font-semibold text-amber-300">Not sure which service fits?</p>
            <p className="text-xs text-gray-300">Talk with ADK NOVA for instant scope advice.</p>
          </div>
          <button
            type="button"
            onClick={() => openChat('Help me choose the right service and scope for my project.')}
            className="px-3.5 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-black text-xs font-semibold shrink-0 cursor-pointer transition-colors"
          >
            Ask AI
          </button>
        </div>

        <div className="space-y-3.5">
          <a
            href={`mailto:${profile.email}`}
            className="flex items-start gap-4 p-4 rounded-xl bg-[#10131C] border border-white/8 hover:border-blue-500/40 transition-colors group"
          >
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-colors shrink-0">
              <Mail className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400 block">Direct Email</span>
              <span className="text-sm font-medium text-white">{profile.email}</span>
            </div>
          </a>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#10131C] border border-white/8">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <MapPin className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400 block">Location</span>
              <span className="text-sm font-medium text-white">{profile.location}</span>
            </div>
          </div>

          <div className="flex items-start gap-4 p-4 rounded-xl bg-[#10131C] border border-white/8">
            <div className="w-10 h-10 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center justify-center text-blue-400 shrink-0">
              <Globe className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-mono text-gray-400 block">Official Domain</span>
              <span className="text-sm font-medium text-white">{profile.domain}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Panel */}
      <form
        onSubmit={handleSubmit}
        className="lg:col-span-7 p-6 sm:p-8 lg:p-10 rounded-3xl bg-[#0D1017] border border-white/10 shadow-2xl space-y-5"
      >
        {/* Honeypot */}
        <input
          type="text"
          name="_hp_company"
          value={formData._hp_company}
          onChange={handleChange}
          tabIndex={-1}
          autoComplete="off"
          className="hidden"
          aria-hidden="true"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="name" className="text-xs font-mono text-gray-300">
              Full Name *
            </label>
            <input
              id="name"
              name="name"
              type="text"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="Your name"
              className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="email" className="text-xs font-mono text-gray-300">
              Email Address *
            </label>
            <input
              id="email"
              name="email"
              type="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@company.com"
              className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
          <div className="space-y-1.5">
            <label htmlFor="projectType" className="text-xs font-mono text-gray-300">
              Service / Project Type *
            </label>
            <select
              id="projectType"
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {projectTypes.map((type) => (
                <option key={type} value={type} className="bg-[#0D1017]">
                  {type}
                </option>
              ))}
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="budget" className="text-xs font-mono text-gray-300">
              Estimated Budget
            </label>
            <select
              id="budget"
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white focus:outline-none focus:border-blue-500 transition-colors"
            >
              {budgetRanges.map((b) => (
                <option key={b} value={b} className="bg-[#0D1017]">
                  {b}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="space-y-1.5">
          <label htmlFor="subject" className="text-xs font-mono text-gray-300">
            Subject
          </label>
          <input
            id="subject"
            name="subject"
            type="text"
            value={formData.subject}
            onChange={handleChange}
            placeholder="e.g., Next.js SaaS MVP or Brand Redesign"
            className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors"
          />
        </div>

        <div className="space-y-1.5">
          <label htmlFor="message" className="text-xs font-mono text-gray-300">
            Project Details &amp; Goals *
          </label>
          <textarea
            id="message"
            name="message"
            rows={5}
            required
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell Bipul about your project goals, features, and desired timeline..."
            className="w-full px-4 py-3 rounded-xl bg-[#141824] border border-white/10 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-blue-500 transition-colors resize-none"
          />
        </div>

        {status === 'success' && (
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs sm:text-sm">
            <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{statusMessage}</span>
          </div>
        )}

        {status === 'error' && (
          <div className="flex items-start gap-2.5 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs sm:text-sm">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{statusMessage}</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          isLoading={isLoading}
          icon={<Send className="w-4 h-4" />}
          className="w-full"
        >
          Send Project Inquiry
        </Button>
      </form>
    </div>
  );
};
