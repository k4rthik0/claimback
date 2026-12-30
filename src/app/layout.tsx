import type { Metadata } from 'next';
import './globals.css';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HoverTiles from '@/components/HoverTiles';
import ServiceWorker from '@/components/ServiceWorker';

export const metadata: Metadata = {
  metadataBase: new URL('https://disputiq.in'),
  title: { default: 'Disputiq — Free Consumer Dispute Tools for India', template: '%s' },
  description: 'They have your money. Get it back yourself. Verified grievance emails, refund letter generator, scam checker and playbooks — free, no login, runs in your browser.',
  openGraph: { title: 'Disputiq — Free Consumer Dispute Tools for India', description: 'Verified grievance contacts, refund letters and a scam checker. Free, no login.', url: 'https://disputiq.in', siteName: 'Disputiq', type: 'website' },
  twitter: { card: 'summary', title: 'Disputiq — Free Consumer Dispute Tools for India', description: 'Verified grievance contacts, refund letters and a scam checker. Free, no login.' },
  robots: { index: true, follow: true },
  manifest: '/manifest.webmanifest',
  icons: { icon: '/icon.svg' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900" rel="stylesheet" />
      </head>
      <body className="min-h-screen flex flex-col text-dark-900 antialiased selection:bg-electric-limeGlow selection:text-dark-900">
        <ToastProvider>
          <HoverTiles />
          <ServiceWorker />
          <Navbar />
          {/* Sticky nav (top-3/top-5) is visually offset 12/20px but keeps its
              in-flow height, so content would sit 0/2px below the pill.
              This padding restores a 12px (mobile) / 20px (sm+) gap below
              the nav on every page, matching the nav-top and rail gutters. */}
          <main className="flex-1 pt-3 sm:pt-[18px] pb-28 lg:pb-0">{children}</main>
          <Footer />
        </ToastProvider>
      </body>
    </html>
  );
}
