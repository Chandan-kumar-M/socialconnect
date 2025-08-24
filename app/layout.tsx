import './globals.css';
import Link from 'next/link';
import { NotificationsBell } from '@/components/notifications-bell';

export const metadata = {
  title: process.env.NEXT_PUBLIC_APP_NAME || 'SocialConnect',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>
        <header className="border-b bg-white">
          <div className="container-app h-16 flex items-center justify-between">
            <Link href="/posts" className="font-bold text-xl text-brand-700">{process.env.NEXT_PUBLIC_APP_NAME || 'SocialConnect'}</Link>
            <nav className="flex items-center gap-4">
              <Link href="/explore" className="hover:underline">Explore</Link>
              <Link href="/profile" className="hover:underline">Profile</Link>
              <Link href="/admin" className="hover:underline">Admin</Link>
              <NotificationsBell />
            </nav>
          </div>
        </header>
        <main className="container-app py-6">{children}</main>
      </body>
    </html>
  );
}
