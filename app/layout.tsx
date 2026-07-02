import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import Header from '@/components/sylad/Header';
import Footer from '@/components/sylad/Footer';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  metadataBase: new URL('https://sylad-edu-nc.org'),
  title: {
    default: 'SYLAD-EDU-NC | Syndicat Libre des Administratifs de l\'Éducation Nationale',
    template: '%s | SYLAD-EDU-NC',
  },
  description:
    'Syndicat Libre des Administratifs de l\'Éducation Nationale et Nouvelle Citoyenneté. Défense, Progrès et Travail.',
  openGraph: {
    siteName: 'SYLAD-EDU-NC',
    locale: 'fr_CD',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" className={inter.variable}>
      <body className={inter.className}>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
