'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  LayoutDashboard,
  Home,
  FolderKanban,
  Wrench,
  Quote,
  Inbox,
  UserCircle,
  Bot,
  Mail,
  Settings,
  ShieldCheck,
  LogOut,
  ExternalLink,
  Menu,
  X,
} from 'lucide-react';
import { usePathname, useRouter } from 'next/navigation';
import { adminApi } from '@/lib/cms/adminClient';

const links = [
  { href: '/admin', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/admin/home', label: 'Home Page', icon: Home },
  { href: '/admin/projects', label: 'Projects', icon: FolderKanban },
  { href: '/admin/services', label: 'Services', icon: Wrench },
  { href: '/admin/testimonials', label: 'Testimonials', icon: Quote },
  { href: '/admin/inquiries', label: 'Inquiries', icon: Inbox },
  { href: '/admin/about', label: 'About Page', icon: UserCircle },
  { href: '/admin/nova', label: 'ADK NOVA', icon: Bot },
  { href: '/admin/contact', label: 'Contact Page', icon: Mail },
  { href: '/admin/settings', label: 'Settings', icon: Settings },
  { href: '/admin/security', label: 'Security', icon: ShieldCheck },
];

export function AdminSidebar() {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);

  const logout = async () => {
    await adminApi.logout();
    router.replace('/admin/login');
  };

  const Nav = (
    <nav className="space-y-1">
      {links.map((link) => {
        const Icon = link.icon;
        const active = pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            onClick={() => setOpen(false)}
            className={`flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
              active
                ? 'bg-blue-600/15 text-blue-300 border border-blue-500/30'
                : 'text-gray-400 hover:text-white hover:bg-white/5 border border-transparent'
            }`}
          >
            <Icon className="w-4 h-4" />
            {link.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <>
      {/* Mobile top bar */}
      <div className="lg:hidden flex items-center justify-between px-4 py-3 border-b border-white/8 bg-[#0A0D13] sticky top-0 z-30">
        <span className="inline-flex items-center gap-2 text-sm font-semibold text-white">
          <Image
            src="/logo.png"
            alt="Bipul Adhikari Logo"
            width={24}
            height={24}
            className="object-contain w-6 h-6 drop-shadow-[0_0_6px_rgba(234,179,8,0.35)]"
          />
          ADK CMS
        </span>
        <button
          onClick={() => setOpen(!open)}
          className="p-2 rounded-lg bg-white/5 border border-white/10 text-gray-300 cursor-pointer"
        >
          {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      <aside
        className={`${
          open ? 'block' : 'hidden'
        } lg:block lg:w-64 shrink-0 border-r border-white/8 bg-[#0A0D13] p-4 lg:sticky lg:top-0 lg:h-screen lg:overflow-y-auto`}
      >
        <div className="hidden lg:flex items-center gap-2.5 px-2 pb-5 mb-4 border-b border-white/8">
          <div className="w-9 h-9 flex items-center justify-center">
            <Image
              src="/logo.png"
              alt="Bipul Adhikari Logo"
              width={36}
              height={36}
              className="object-contain w-full h-full drop-shadow-[0_0_8px_rgba(234,179,8,0.4)]"
            />
          </div>
          <div>
            <p className="text-sm font-semibold text-white leading-tight">Admin CMS</p>
            <p className="text-[10px] text-amber-300/90 font-mono">adhikaribipul.com.np</p>
          </div>
        </div>

        {Nav}

        <div className="mt-5 pt-4 border-t border-white/8 space-y-1">
          <Link
            href="/"
            target="_blank"
            className="flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-gray-400 hover:text-white hover:bg-white/5 transition-colors"
          >
            <ExternalLink className="w-4 h-4" />
            View Live Site
          </Link>
          <button
            onClick={logout}
            className="w-full flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm text-red-300 hover:bg-red-500/10 transition-colors cursor-pointer"
          >
            <LogOut className="w-4 h-4" />
            Log Out
          </button>
        </div>
      </aside>
    </>
  );
}
