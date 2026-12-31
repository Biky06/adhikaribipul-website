'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { useRouter, useSearchParams } from 'next/navigation';
import { Loader2, ArrowRight } from 'lucide-react';
import { adminApi } from '@/lib/cms/adminClient';
import { StatusBanner, inputClass } from './AdminUI';

export function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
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
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-7">
          <div className="w-16 h-16 flex items-center justify-center mx-auto mb-4">
            <Image
              src="/logo.png"
              alt="Bipul Adhikari Logo"
              width={64}
              height={64}
              priority
              className="object-contain w-full h-full drop-shadow-[0_0_24px_rgba(234,179,8,0.35)]"
            />
          </div>
          <h1 className="text-2xl font-bold text-white tracking-tight">Admin CMS</h1>
          <p className="text-sm text-gray-400 mt-1">Sign in to manage adhikaribipul.com.np</p>
        </div>

        <form
          onSubmit={submit}
          className="rounded-2xl bg-[#0D1017] border border-white/8 p-6 space-y-4 shadow-2xl"
        >
          {error && <StatusBanner tone="error">{error}</StatusBanner>}
          <div>
            <label className="text-xs font-medium text-gray-300 tracking-wide mb-1.5 block">
              Admin Password
            </label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              autoFocus
              className={inputClass}
            />
          </div>
          <button
            type="submit"
            disabled={loading}
            className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 disabled:opacity-50 text-white text-sm font-medium py-2.5 transition-colors cursor-pointer"
          >
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
            Sign In
          </button>
          <p className="text-[11px] text-gray-500 text-center">
            Protected area. Sessions expire after 7 days.
          </p>
        </form>
      </div>
    </div>
  );
}
