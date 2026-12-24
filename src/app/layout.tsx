import type { Metadata } from 'next';
import './globals.css';

const TITLE = 'Iqrom Abadi — Mobile Engineer';
const DESCRIPTION =
  'Mobile Engineer building Flutter apps end to end for Android, iOS, Android TV, and tablets — from architecture and UI/UX implementation to REST API and real-time integration, testing, and release to Google Play and the App Store. My apps run in real operations: 24/7 IoT monitoring at Soekarno-Hatta Airport, location-based attendance on 500+ monthly active devices, smart meeting rooms, and digital learning.';

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  keywords: [
    'Mobile Engineer',
    'Flutter',
    'Android TV',
    'Clean Architecture',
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
        {children}
      </body>
    </html>
  );
}
