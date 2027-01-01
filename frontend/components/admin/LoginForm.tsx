'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { ArrowLeft, ArrowRight, Eye, EyeOff, Inbox, LayoutDashboard, Loader2, Lock, ShieldCheck, Wrench } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import { StatusBanner } from './AdminUI';

const CAPABILITIES = [
  { icon: LayoutDashboard, label: 'Dashboard & analytics at a glance' },
  { icon: Wrench, label: 'Publish projects and services' },
  { icon: Inbox, label: 'Read every contact inquiry' },
  { icon: ShieldCheck, label: 'Password and SEO controls' },
];

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState('');
  const [visible, setVisible] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading) return;
    setLoading(true);
    setError(null);
    try {
      await adminApi.login(password);
      const next = searchParams.get('next') || '/admin';
      router.push(next);
      router.refresh();
    } catch (err) {
      setError((err as Error).message);
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row">
      {/* Brand panel */}
      <aside className="relative hidden lg:flex lg:w-[46%] xl:w-[42%] flex-col justify-between overflow-hidden border-r border-white/8 bg-[#080A10] p-12">
        <div
          aria-hidden
          className="absolute -top-32 -left-24 w-[26rem] h-[26rem] rounded-full bg-blue-600/20 blur-[120px]"
        />
        <div
          aria-hidden
          className="absolute bottom-[-8rem] right-[-6rem] w-[22rem] h-[22rem] rounded-full bg-amber-500/12 blur-[120px]"
        />

        <div className="relative">
          <div className="flex items-center gap-3">
            <Image
              src="/logo.png"
              alt="Bipul Adhikari Logo"
              width={44}
              height={44}
              priority
              className="object-contain drop-shadow-[0_0_20px_rgba(234,179,8,0.4)]"
            />
            <div>
              <p className="text-sm font-semibold text-white leading-tight">ADK CMS</p>
              <p className="text-[11px] text-amber-300/90 font-mono">adhikaribipul.com.np</p>
            </div>
          </div>

          <h2 className="mt-16 text-4xl xl:text-[2.75rem] font-bold text-white leading-[1.1] tracking-tight">
            The studio behind
            <span className="block bg-gradient-to-r from-blue-400 via-blue-300 to-amber-300 bg-clip-text text-transparent">
              every page you ship.
            </span>
          </h2>
          <p className="mt-5 max-w-md text-sm text-gray-400 leading-relaxed">
            One private workspace for the portfolio, the services you offer, and the people who
            want to work with you.
          </p>

          <ul className="mt-12 space-y-4">
            {CAPABILITIES.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-3 text-sm text-gray-300">
                <span className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon className="w-4 h-4 text-blue-300" />
                </span>
                {label}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative flex items-center gap-2 text-[11px] text-gray-500">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-400/80" />
          Sessions are signed and expire automatically after 7 days.
        </div>
      </aside>

      {/* Form panel */}
      <main className="flex-1 flex items-center justify-center px-6 py-12 sm:py-16">
        <div className="w-full max-w-sm">
          <div className="lg:hidden flex items-center gap-3 mb-10">
            <Image
              src="/logo.png"
              alt="Bipul Adhikari Logo"
              width={38}
              height={38}
              priority
              className="object-contain drop-shadow-[0_0_16px_rgba(234,179,8,0.4)]"
            />
            <div>
              <p className="text-sm font-semibold text-white leading-tight">ADK CMS</p>
              <p className="text-[10px] text-amber-300/90 font-mono">adhikaribipul.com.np</p>
            </div>
          </div>

          <div className="inline-flex items-center gap-2 rounded-full bg-white/5 border border-white/10 px-3 py-1 text-[11px] text-gray-400 mb-5">
            <Lock className="w-3 h-3" />
            Restricted area
          </div>

          <h1 className="text-2xl font-bold text-white tracking-tight">Welcome back</h1>
          <p className="text-sm text-gray-400 mt-1.5">
            Enter your admin password to manage the site.
          </p>

          <form onSubmit={submit} className="mt-8 space-y-4">
            {error && <StatusBanner tone="error">{error}</StatusBanner>}

            <div>
              <label
                htmlFor="admin-password"
                className="text-xs font-medium text-gray-300 tracking-wide mb-1.5 block"
              >
                Admin password
              </label>
              <div className="relative">
                <input
                  id="admin-password"
                  name="password"
                  type={visible ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  autoFocus
                  autoComplete="current-password"
                  className="w-full rounded-xl bg-[#0B0E15] border border-white/10 pl-11 pr-11 py-3 text-sm text-white placeholder-gray-600 outline-none focus:border-blue-500/60 focus:ring-2 focus:ring-blue-500/20 transition-colors"
                />
                <Lock className="w-4 h-4 text-gray-600 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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

            <button
              type="submit"
              disabled={loading || password.length === 0}
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-40 disabled:pointer-events-none text-white text-sm font-medium py-3 transition-colors cursor-pointer"
            >
              {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
              {loading ? 'Signing in...' : 'Sign in'}
            </button>
          </form>

          <p className="mt-4 text-[11px] text-gray-500 leading-relaxed">
            The password is set when the site is deployed. If it was never changed, the default is
            still in use — sign in and update it under Security.
          </p>

          <Link
            href="/"
            className="mt-8 inline-flex items-center gap-2 text-xs text-gray-400 hover:text-white transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            Back to the website
          </Link>
        </div>
      </main>
    </div>
  );
}
