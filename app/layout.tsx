import type { Metadata } from 'next';
import { Anton, JetBrains_Mono, Plus_Jakarta_Sans } from 'next/font/google';
import MotionProvider from '@/components/MotionProvider';
import './globals.css';

const anton = Anton({
  weight: '400',
  subsets: ['latin'],
  variable: '--font-anton',
  display: 'swap',
});

const plusJakartaSans = Plus_Jakarta_Sans({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jakarta',
  display: 'swap',
});

const jetBrainsMono = JetBrains_Mono({
  weight: ['400', '500', '600', '700'],
  subsets: ['latin'],
  variable: '--font-jetbrains',
  display: 'swap',
});

const SITE_TITLE = 'Anand KC — Full-Stack Web & AI Engineer';
const SITE_DESCRIPTION =
  'Portfolio of Anand KC, Full-Stack Web & AI Engineer crafting React, TypeScript, FastAPI, LangGraph, Gemini Live voice agents, and production RAG systems.';
const APP_URL = process.env.APP_URL || 'https://portfolio-website-anandkc.vercel.app';

export const metadata: Metadata = {
  metadataBase: new URL(APP_URL),
  title: SITE_TITLE,
  description: SITE_DESCRIPTION,
  keywords: [
    'Anand KC',
    'Full-Stack Web Engineer',
    'AI Engineer',
    'React',
    'TypeScript',
    'FastAPI',
    'LangGraph',
    'Gemini Live',
    'RAG',
    'Azure OpenAI',
    'GCP',
  ],
  authors: [{ name: 'Anand KC', url: APP_URL }],
  creator: 'Anand KC',
  alternates: {
    canonical: '/',
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    siteName: 'Anand KC Portfolio',
    url: '/',
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

const PERSON_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: 'Anand KC',
  jobTitle: 'Full-Stack Web & AI Engineer',
  url: APP_URL,
  email: 'mailto:kcanand555@gmail.com',
  telephone: '+91-8129975669',
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Kochi',
    addressRegion: 'Kerala',
    addressCountry: 'IN',
  },
  worksFor: {
    '@type': 'Organization',
    name: 'Tata Consultancy Services',
  },
  alumniOf: {
    '@type': 'CollegeOrUniversity',
    name: "St. Albert's College (Autonomous), Ernakulam",
  },
  sameAs: [
    'https://github.com/anandkc22',
    'https://linkedin.com/in/anandkc22',
  ],
  knowsAbout: [
    'React',
    'TypeScript',
    'FastAPI',
    'LangGraph',
    'Gemini Live',
    'Retrieval-Augmented Generation',
    'Microsoft Azure',
    'Google Cloud Platform',
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="en"
      className={`${anton.variable} ${plusJakartaSans.variable} ${jetBrainsMono.variable}`}
    >
      <body
        suppressHydrationWarning
        className="bg-[#F3EFEA] text-[#121212] font-sans antialiased selection:bg-[#FF551A] selection:text-[#F3EFEA] overflow-x-clip"
      >
        <MotionProvider />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(PERSON_JSON_LD) }}
        />
        {children}
      </body>
    </html>
  );
}
