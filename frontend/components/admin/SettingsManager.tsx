'use client';

import React, { useEffect, useRef, useState } from 'react';
import { ImageIcon, Loader2, RotateCcw, Save, Save as SaveIcon, Upload } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import type { CmsSettings } from '@/lib/cms/types';
import { asset } from '@/lib/asset';
import { AdminButton, AdminCard, FieldLabel, StatusBanner, inputClass } from './AdminUI';

type Tab = 'seo' | 'profile' | 'availability';

const TABS: Array<{ key: Tab; label: string }> = [
  { key: 'seo', label: 'SEO & Metadata' },
  { key: 'profile', label: 'Profile' },
  { key: 'availability', label: 'Availability' },
];

function JsonEditor({
  label,
  value,
  onChange,
  help,
}: {
  label: string;
  value: unknown;
  onChange: (v: unknown) => void;
  help?: string;
}) {
  const [text, setText] = useState(() => JSON.stringify(value, null, 2));
  const [error, setError] = useState<string | null>(null);

  return (
    <div className="sm:col-span-2">
      <FieldLabel help={help}>{label}</FieldLabel>
      <textarea
        value={text}
        rows={8}
        onChange={(e) => {
          setText(e.target.value);
          try {
            onChange(JSON.parse(e.target.value));
            setError(null);
          } catch {
            setError('Invalid JSON');
          }
        }}
        className={`${inputClass} font-mono text-xs resize-y min-h-[140px]`}
      />
      {error && <p className="text-[11px] text-red-400 mt-1">{error}</p>}
    </div>
  );
}

const DEFAULT_PHOTO = '/bipul-adhikari.jpg';

function PhotoField({ value, onChange }: { value: string; onChange: (path: string) => void }) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const upload = async (file: File) => {
    setUploading(true);
    setError(null);
    try {
      const { path } = await adminApi.uploadImage(file);
      onChange(path);
    } catch (err) {
      setError((err as Error).message);
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="sm:col-span-2">
      <FieldLabel help="Shown in the About section and the home-page header. Upload an image or paste an image URL.">
        Profile Photo
      </FieldLabel>
      <div className="flex flex-col sm:flex-row gap-4">
        <div className="relative w-28 h-32 rounded-2xl overflow-hidden bg-black/40 border border-white/10 shrink-0">
          {value ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={asset(value)} alt="Profile preview" className="w-full h-full object-cover" />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-gray-600">
              <ImageIcon className="w-6 h-6" />
            </div>
          )}
        </div>

        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-blue-600 hover:bg-blue-500 text-white transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
            >
              {uploading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Upload className="w-4 h-4" />}
              {uploading ? 'Uploading…' : value ? 'Change photo' : 'Add new photo'}
            </button>
            {value && value !== DEFAULT_PHOTO && (
              <button
                type="button"
                onClick={() => onChange(DEFAULT_PHOTO)}
                className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium bg-white/5 border border-white/10 text-gray-300 hover:text-white transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
                Reset to default
              </button>
            )}
            <input
              ref={inputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void upload(file);
                e.target.value = '';
              }}
            />
          </div>

          <input
            className={inputClass}
            value={value}
            onChange={(e) => onChange(e.target.value)}
            placeholder="/uploads/photo.jpg or https://…"
          />

          {error && <p className="text-[11px] text-red-400">{error}</p>}
          <p className="text-[11px] text-gray-500">
            JPG, PNG, WebP, GIF or AVIF · up to 5 MB. Click Save Settings to publish the change.
          </p>
        </div>
      </div>
    </div>
  );
}

export function SettingsManager() {
  const [settings, setSettings] = useState<CmsSettings | null>(null);
  const [tab, setTab] = useState<Tab>('seo');
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState<{ tone: 'error' | 'success'; text: string } | null>(null);

  useEffect(() => {
    adminApi
      .getSettings()
      .then(setSettings)
      .catch((err) => setMessage({ tone: 'error', text: (err as Error).message }));
  }, []);

  if (!settings) {
    return (
      <div className="flex items-center gap-2 text-gray-400 text-sm py-10 justify-center">
        <Loader2 className="w-4 h-4 animate-spin" /> Loading settings...
      </div>
    );
  }

  const updateSeo = (patch: Partial<CmsSettings['seo']>) =>
    setSettings((s) => (s ? { ...s, seo: { ...s.seo, ...patch } } : s));
  const updateProfile = (patch: Partial<CmsSettings['profile']>) =>
    setSettings((s) => (s ? { ...s, profile: { ...s.profile, ...patch } } : s));
  const updateAvailability = (patch: Partial<CmsSettings['availability']>) =>
    setSettings((s) => (s ? { ...s, availability: { ...s.availability, ...patch } } : s));

  const save = async () => {
    setSaving(true);
    setMessage(null);
    try {
      const saved = await adminApi.saveSettings(settings);
      setSettings(saved);
      setMessage({ tone: 'success', text: 'Settings saved. Changes are live on the public site.' });
    } catch (err) {
      setMessage({ tone: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Site Settings</h1>
          <p className="text-sm text-gray-400 mt-1">
            Control SEO metadata, your public profile, and availability status.
          </p>
        </div>
        <AdminButton onClick={save} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
          Save Settings
        </AdminButton>
      </div>

      {message && <StatusBanner tone={message.tone}>{message.text}</StatusBanner>}

      <div className="flex flex-wrap gap-1.5">
        {TABS.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`px-3.5 py-2 rounded-xl text-xs font-medium transition-colors cursor-pointer ${
              tab === t.key
                ? 'bg-blue-600 text-white'
                : 'bg-white/5 text-gray-400 hover:text-white border border-white/8'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'seo' && (
        <AdminCard>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <FieldLabel>Site Name</FieldLabel>
              <input className={inputClass} value={settings.seo.siteName} onChange={(e) => updateSeo({ siteName: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Twitter / X Creator</FieldLabel>
              <input className={inputClass} value={settings.seo.twitterCreator} onChange={(e) => updateSeo({ twitterCreator: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel>Default Page Title</FieldLabel>
              <input className={inputClass} value={settings.seo.title} onChange={(e) => updateSeo({ title: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel help="Shown in search results and social previews.">Meta Description</FieldLabel>
              <textarea rows={3} className={`${inputClass} resize-y`} value={settings.seo.description} onChange={(e) => updateSeo({ description: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel help="Comma separated.">Keywords</FieldLabel>
              <input
                className={inputClass}
                value={settings.seo.keywords.join(', ')}
                onChange={(e) => updateSeo({ keywords: e.target.value.split(',').map((k) => k.trim()).filter(Boolean) })}
              />
            </div>
            <div>
              <FieldLabel>OG Image Path / URL</FieldLabel>
              <input className={inputClass} value={settings.seo.ogImage} onChange={(e) => updateSeo({ ogImage: e.target.value })} />
            </div>
            <div>
              <FieldLabel help="e.g. G-XXXXXXXXXX">Google Analytics ID</FieldLabel>
              <input className={inputClass} value={settings.seo.gaMeasurementId} onChange={(e) => updateSeo({ gaMeasurementId: e.target.value })} />
            </div>
            <div>
              <FieldLabel help="e.g. AW-1234567890">Google Ads ID</FieldLabel>
              <input className={inputClass} value={settings.seo.googleAdsId} onChange={(e) => updateSeo({ googleAdsId: e.target.value })} />
            </div>
            <div>
              <FieldLabel help="Conversion label for the inquiry-submitted event.">Ads Conversion Label</FieldLabel>
              <input className={inputClass} value={settings.seo.googleAdsConversionLabel} onChange={(e) => updateSeo({ googleAdsConversionLabel: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel help="Meta (Facebook / Instagram) Pixel ID — enables ad optimisation and retargeting.">Meta Pixel ID</FieldLabel>
              <input className={inputClass} value={settings.seo.metaPixelId} onChange={(e) => updateSeo({ metaPixelId: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel help="Content value from Google Search Console verification meta tag.">Search Console Verification</FieldLabel>
              <input className={inputClass} value={settings.seo.googleSiteVerification} onChange={(e) => updateSeo({ googleSiteVerification: e.target.value })} />
            </div>
          </div>
        </AdminCard>
      )}

      {tab === 'profile' && (
        <AdminCard>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <PhotoField
              value={settings.profile.photo}
              onChange={(photo) => updateProfile({ photo })}
            />
            <div>
              <FieldLabel>Full Name</FieldLabel>
              <input className={inputClass} value={settings.profile.name} onChange={(e) => updateProfile({ name: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Domain</FieldLabel>
              <input className={inputClass} value={settings.profile.domain} onChange={(e) => updateProfile({ domain: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel>Tagline</FieldLabel>
              <input className={inputClass} value={settings.profile.tagline} onChange={(e) => updateProfile({ tagline: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel>Supporting Text</FieldLabel>
              <textarea rows={3} className={`${inputClass} resize-y`} value={settings.profile.supportingText} onChange={(e) => updateProfile({ supportingText: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Role (single line)</FieldLabel>
              <input className={inputClass} value={settings.profile.role} onChange={(e) => updateProfile({ role: e.target.value })} />
            </div>
            <div>
              <FieldLabel help="Comma separated.">Roles List</FieldLabel>
              <input className={inputClass} value={settings.profile.rolesList.join(', ')} onChange={(e) => updateProfile({ rolesList: e.target.value.split(',').map((s) => s.trim()).filter(Boolean) })} />
            </div>
            <div>
              <FieldLabel>Founder Title</FieldLabel>
              <input className={inputClass} value={settings.profile.founderTitle} onChange={(e) => updateProfile({ founderTitle: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Company Name</FieldLabel>
              <input className={inputClass} value={settings.profile.companyName} onChange={(e) => updateProfile({ companyName: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Company Tagline</FieldLabel>
              <input className={inputClass} value={settings.profile.companyTagline} onChange={(e) => updateProfile({ companyTagline: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Company URL</FieldLabel>
              <input className={inputClass} value={settings.profile.companyUrl} onChange={(e) => updateProfile({ companyUrl: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Email</FieldLabel>
              <input className={inputClass} value={settings.profile.email} onChange={(e) => updateProfile({ email: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Location</FieldLabel>
              <input className={inputClass} value={settings.profile.location} onChange={(e) => updateProfile({ location: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel>Editorial Quote</FieldLabel>
              <input className={inputClass} value={settings.profile.editorialQuote} onChange={(e) => updateProfile({ editorialQuote: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel help="One paragraph per line.">Editorial Paragraphs</FieldLabel>
              <textarea
                rows={4}
                className={`${inputClass} resize-y`}
                value={settings.profile.editorialParagraphs.join('\n')}
                onChange={(e) => updateProfile({ editorialParagraphs: e.target.value.split('\n').map((s) => s.trim()).filter(Boolean) })}
              />
            </div>
            <JsonEditor
              label="Social Links (JSON)"
              help='Array of { name, url, handle, iconName } — iconName: github | linkedin | twitter | instagram | mail | external'
              value={settings.profile.socialLinks}
              onChange={(v) => updateProfile({ socialLinks: v as CmsSettings['profile']['socialLinks'] })}
            />
            <JsonEditor
              label="Stats (JSON)"
              help='Array of { value, label, helper }'
              value={settings.profile.stats}
              onChange={(v) => updateProfile({ stats: v as CmsSettings['profile']['stats'] })}
            />
          </div>
        </AdminCard>
      )}

      {tab === 'availability' && (
        <AdminCard>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div className="sm:col-span-2">
              <FieldLabel>Availability Status</FieldLabel>
              <button
                type="button"
                onClick={() => updateAvailability({ available: !settings.availability.available })}
                className={`inline-flex items-center gap-2 px-3.5 py-2 rounded-xl text-xs font-medium border transition-colors cursor-pointer ${
                  settings.availability.available
                    ? 'bg-emerald-500/15 border-emerald-500/40 text-emerald-300'
                    : 'bg-white/5 border-white/10 text-gray-400'
                }`}
              >
                <span className={`w-2 h-2 rounded-full ${settings.availability.available ? 'bg-emerald-400 animate-pulse' : 'bg-gray-500'}`} />
                {settings.availability.available ? 'Available for work' : 'Not available'}
              </button>
            </div>
            <div>
              <FieldLabel>Status Label</FieldLabel>
              <input className={inputClass} value={settings.availability.label} onChange={(e) => updateAvailability({ label: e.target.value })} />
            </div>
            <div>
              <FieldLabel>Response Time</FieldLabel>
              <input className={inputClass} value={settings.availability.responseTime} onChange={(e) => updateAvailability({ responseTime: e.target.value })} />
            </div>
            <div className="sm:col-span-2">
              <FieldLabel>Availability Note</FieldLabel>
              <textarea rows={2} className={`${inputClass} resize-y`} value={settings.availability.note} onChange={(e) => updateAvailability({ note: e.target.value })} />
            </div>
          </div>
        </AdminCard>
      )}

      <div className="flex justify-end">
        <AdminButton onClick={save} disabled={saving}>
          {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <SaveIcon className="w-4 h-4" />}
          Save Settings
        </AdminButton>
      </div>
    </div>
  );
}
