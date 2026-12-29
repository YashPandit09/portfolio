import './globals.css';
import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Newsreader } from 'next/font/google';
import { Analytics } from '@vercel/analytics/next';
import { SITE, SITE_URL } from '@/lib/site';
import DiagramObserver from '@/components/DiagramObserver';
import ConsoleHello from '@/components/ConsoleHello';
import MotionProvider from '@/components/MotionProvider';
import { EasterEggProvider } from '@/components/EasterEggs';
import Noise from '@/components/reactbits/Noise';

const serif = Newsreader({ subsets: ['latin'], style: ['normal', 'italic'], variable: '--font-newsreader' });
const sans = Geist({ subsets: ['latin'], variable: '--font-geist-sans' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-geist-mono' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: SITE.title,
  description: SITE.description,
  keywords: ['Yash Pandit', 'AI Developer', 'Full-Stack', 'Portfolio', 'Machine Learning', 'React', 'Next.js'],
  authors: [{ name: SITE.name }],
  alternates: { canonical: '/' },
  openGraph: {
    title: SITE.title,
    description: 'AI/ML student building end-to-end products. View projects, skills, and experience.',
    url: SITE_URL,
    siteName: SITE.name,
    type: 'website',
    locale: 'en_US',
  },
  twitter: { card: 'summary_large_image', title: SITE.title },
  robots: { index: true, follow: true },
};

// Matches --bg in globals.css.
export const viewport: Viewport = {
  themeColor: '#faf9f5',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: SITE.name,
    url: SITE_URL,
    jobTitle: 'AI Engineer & Full-Stack Developer',
    affiliation: { '@type': 'CollegeOrUniversity', name: 'Universal AI University' },
    sameAs: [SITE.github, SITE.linkedin],
  };

  return (
    <html lang="en" data-scroll-behavior="smooth" className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body>
        <MotionProvider>
          <EasterEggProvider>
            <a href="#main" className="skip-link">Skip to content</a>
            {children}
            <DiagramObserver />
            <ConsoleHello />
          </EasterEggProvider>
        </MotionProvider>
        <Noise fixed opacity={0.032} size={1} fps={0} blendMode="multiply" contrast={0.45} zIndex={60} />
        {process.env.VERCEL === '1' && <Analytics />}
      </body>
    </html>
  );
}
