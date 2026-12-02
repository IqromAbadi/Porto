import type { Metadata } from 'next';
import './globals.css';
import { LanguageProvider } from '@/i18n/LanguageProvider';

const TITLE = 'Iqrom Abadi — Mobile Engineer | Building Scalable Mobile Products';
const DESCRIPTION =
  'Mobile Engineer specializing in Flutter, Clean Architecture, Real-Time Systems, and Enterprise Mobile Applications. Building scalable mobile products for Android and iOS.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Mobile Engineer',
    'Flutter Developer',
    'Enterprise Mobile Applications',
    'Clean Architecture',
    'Real-Time Systems',
    'Android',
    'iOS',
    'Iqrom Abadi',
  ],
  authors: [{ name: 'Iqrom Abadi' }],
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    type: 'website',
    locale: 'en_US',
  },
  twitter: {
    card: 'summary',
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="min-h-screen text-ink antialiased">
        <LanguageProvider>{children}</LanguageProvider>
      </body>
    </html>
  );
}
