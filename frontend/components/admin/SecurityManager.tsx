'use client';

import React, { useEffect, useState } from 'react';
import { Eye, EyeOff, KeyRound, Loader2, RefreshCw, ShieldCheck } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import { AdminButton, AdminCard, FieldLabel, StatusBanner, inputClass } from './AdminUI';

const MIN_LENGTH = 8;

function passwordStrength(value: string) {
  if (!value) return { level: 0, label: 'Enter a password', bar: 'bg-white/10', text: 'text-gray-500' };

  let score = 0;
  if (value.length >= MIN_LENGTH) score += 1;
  if (value.length >= 12) score += 1;
  if (/[a-z]/.test(value) && /[A-Z]/.test(value)) score += 1;
  if (/\d/.test(value)) score += 1;
  if (/[^A-Za-z0-9]/.test(value)) score += 1;

  const level = Math.min(score, 5);
  const labels = ['Very weak', 'Weak', 'Fair', 'Good', 'Strong'];
  const bars = [
    'bg-red-500/70',
    'bg-orange-500/70',
    'bg-amber-400/80',
    'bg-emerald-500/70',
    'bg-emerald-400',
  ];
  const texts = ['text-red-300', 'text-orange-300', 'text-amber-300', 'text-emerald-300', 'text-emerald-300'];
  const index = Math.max(level - 1, 0);
  return { level, label: labels[index], bar: bars[index], text: texts[index] };
}

function PasswordField({
  label,
  value,
  onChange,
  placeholder,
  autoFocus,
}: {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoFocus?: boolean;
}) {
  const [visible, setVisible] = useState(false);
  return (
    <div>
      <FieldLabel>{label}</FieldLabel>
      <div className="relative">
        <input
          type={visible ? 'text' : 'password'}
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          autoFocus={autoFocus}
          autoComplete="new-password"
          className={`${inputClass} pr-11`}
        />
        <button
          type="button"
          onClick={() => setVisible(!visible)}
          aria-label={visible ? 'Hide password' : 'Show password'}
          className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-lg text-gray-500 hover:text-gray-300 hover:bg-white/5 transition-colors cursor-pointer"
        >
          {visible ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
        </button>
      </div>
    </div>
  );
}

export function SecurityManager() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [status, setStatus] = useState<{ tone: 'error' | 'success' | 'info'; text: string } | null>(null);
  const [usingDefault, setUsingDefault] = useState<boolean | null>(null);
  const [updatedAt, setUpdatedAt] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const loadStatus = React.useCallback(() => {
    adminApi
      .passwordStatus()
      .then((r) => {
        setUsingDefault(r.usingDefault);
        setUpdatedAt(r.updatedAt);
      })
      .catch((err) => setStatus({ tone: 'error', text: (err as Error).message }));
  }, []);

  useEffect(() => {
    loadStatus();
  }, [loadStatus]);

  const strength = passwordStrength(newPassword);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus(null);
    setSaving(true);
    try {
      const result = await adminApi.changePassword(currentPassword, newPassword, confirmPassword);
      setStatus({ tone: 'success', text: result.message });
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
      setUsingDefault(false);
      setUpdatedAt(result.updatedAt);
    } catch (err) {
      setStatus({ tone: 'error', text: (err as Error).message });
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <header>
        <h1 className="text-2xl font-bold text-white tracking-tight">Security</h1>
        <p className="text-sm text-gray-400 mt-1">
          Manage the password that protects the admin CMS.
        </p>
      </header>

      {usingDefault && (
        <StatusBanner tone="error">
          You are still signing in with the default password. Set your own password below — anyone
          who knows the default can reach this panel.
        </StatusBanner>
      )}

      <AdminCard>
        <div className="flex items-start gap-3 mb-5">
          <div className="w-9 h-9 rounded-xl bg-blue-500/10 border border-blue-500/25 flex items-center justify-center shrink-0">
            <KeyRound className="w-4 h-4 text-blue-300" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-white">Change admin password</h2>
            <p className="text-xs text-gray-400 mt-0.5">
              {updatedAt
                ? `Last changed ${new Date(updatedAt).toLocaleString()}.`
                : 'Never changed since the site was set up.'}
            </p>
          </div>
        </div>

        <form onSubmit={submit} className="space-y-4 max-w-md">
          {status && <StatusBanner tone={status.tone}>{status.text}</StatusBanner>}

          <PasswordField
            label="Current password"
            value={currentPassword}
            onChange={setCurrentPassword}
            placeholder="The password you signed in with"
            autoFocus
          />

          <div>
            <PasswordField
              label="New password"
              value={newPassword}
              onChange={setNewPassword}
              placeholder={`At least ${MIN_LENGTH} characters`}
            />
            {newPassword && (
              <div className="mt-2">
                <div className="h-1 rounded-full bg-white/8 overflow-hidden">
                  <div
                    className={`h-full transition-all ${strength.bar}`}
                    style={{ width: `${(strength.level / 5) * 100}%` }}
                  />
                </div>
                <p className={`text-[11px] mt-1 ${strength.text}`}>{strength.label}</p>
              </div>
            )}
          </div>

          <PasswordField
            label="Confirm new password"
            value={confirmPassword}
            onChange={setConfirmPassword}
            placeholder="Repeat the new password"
          />

          <div className="flex items-center gap-3 pt-1">
            <AdminButton type="submit" disabled={saving}>
              {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : <ShieldCheck className="w-4 h-4" />}
              Update password
            </AdminButton>
            <AdminButton
              type="button"
              variant="secondary"
              onClick={() => {
                setCurrentPassword('');
                setNewPassword('');
                setConfirmPassword('');
                setStatus(null);
              }}
            >
              Clear
            </AdminButton>
          </div>
        </form>
      </AdminCard>

      <AdminCard>
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 className="text-sm font-semibold text-white">Session</h2>
            <p className="text-xs text-gray-400 mt-1 max-w-lg">
              Signing in lasts 7 days. Changing the password refreshes this browser only — other
              browsers keep their existing session until it expires.
            </p>
          </div>
          <AdminButton type="button" variant="secondary" size="sm" onClick={loadStatus}>
            <RefreshCw className="w-3.5 h-3.5" />
            Refresh
          </AdminButton>
        </div>
      </AdminCard>
    </div>
  );
}
