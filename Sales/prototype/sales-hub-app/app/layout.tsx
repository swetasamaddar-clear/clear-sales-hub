import type { Metadata } from 'next';
import { IBM_Plex_Serif, Manrope } from 'next/font/google';
import './globals.css';
import { Providers } from './providers';

const ibmPlexSerif = IBM_Plex_Serif({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-serif',
});

const manrope = Manrope({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'Sales Hub - AI-Powered Revenue Intelligence',
  description: 'Editorial-grade sales intelligence platform combining meeting intelligence, account health, and conversational AI',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className={`${manrope.variable} ${ibmPlexSerif.variable} font-sans`}>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
