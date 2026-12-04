import type { Metadata } from 'next';
import './globals.css';
import { ThemeProvider } from '@/components/ThemeProvider';
import Footer from '@/components/Footer';

export const metadata: Metadata = {
  // ── 1. Basic SEO ──
  title: 'Dimie Egberipou — Full-Stack Software Developer',
  description: 'Full-stack developer in Ireland building practical web apps with Django, Next.js, React, and PostgreSQL. View my production portfolio.',
  keywords: [
    'Dimie Egberipou',
    'Full-Stack Developer',
    'Software Developer',
    'Django Developer',
    'Next.js Developer',
    'React Developer',
    'Ireland Software Engineer',
    'Portfolio',
  ],
  authors: [{ name: 'Dimie Egberipou' }],
  creator: 'Dimie Egberipou',

  // ── 2. Canonical URL (prevents duplicate content issues) ──
  metadataBase: new URL('https://dwe-portfolio-self.vercel.app'),
  verification: {
    google: '<meta name="google-site-verification" content="IxdR6qIJ5DvvRNNtiIJdYn5kiJmn__KG0Ei1dmbE3kE" />'
  },

  // ── 3. OpenGraph (LinkedIn, Facebook, WhatsApp, Slack) ──
  openGraph: {
    type: 'website',
    locale: 'en_IE',
    url: 'https://dwe-portfolio-self.vercel.app',
    siteName: 'Dimie Egberipou',
    title: 'Dimie Egberipou — Full-Stack Software Developer',
    description: 'Full-stack developer in Ireland building practical web apps with Django, Next.js, React, and PostgreSQL.',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Dimie Egberipou — Full-Stack Software Developer',
      },
    ],
  },

  // ── 4. Twitter Card ──
  twitter: {
    card: 'summary_large_image',
    title: 'Dimie Egberipou — Full-Stack Software Developer',
    description: 'Full-stack developer in Ireland building practical web apps with Django, Next.js, React, and PostgreSQL.',
    images: ['/og-image.png'],
  },

  // ── 5. Icons (browser tab) ──
  icons: {
    icon: '/favicon.ico',
    //apple: '/apple-touch-icon.png',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}