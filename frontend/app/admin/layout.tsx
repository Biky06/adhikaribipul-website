import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Admin CMS',
  robots: { index: false, follow: false, nocache: true },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return <div className="min-h-screen bg-[#06070A]">{children}</div>;
}
