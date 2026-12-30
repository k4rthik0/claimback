import type { Metadata } from 'next';
import './globals.css';
import { AuthProvider } from '@/context/AuthContext';
import { ToastProvider } from '@/context/ToastContext';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import HoverTiles from '@/components/HoverTiles';

export const metadata: Metadata = {
  title: 'Disputiq — AI Consumer Dispute Management',
  description: 'They have your money. Let’s figure out what happened. Organize your evidence, understand your options, and know what to do next.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800;900"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen flex flex-col text-dark-900 antialiased selection:bg-electric-limeGlow selection:text-dark-900">
        <AuthProvider>
          <ToastProvider>
            <HoverTiles />
            <Navbar />
            <main className="flex-1">
              {children}
            </main>
            <Footer />
          </ToastProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
