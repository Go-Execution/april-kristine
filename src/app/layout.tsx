import type { Metadata } from 'next';
import { Cinzel, Cormorant_Garamond, Plus_Jakarta_Sans } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';
import SiteHeader from '@/components/SiteHeader';
import SiteFooter from '@/components/SiteFooter';
import GlobalOverlays from '@/components/GlobalOverlays';

const cinzel = Cinzel({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-cinzel'
});

const cormorant = Cormorant_Garamond({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  style: ['normal', 'italic'],
  variable: '--font-cormorant'
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ['latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-jakarta'
});

export const metadata: Metadata = {
  title: {
    default: 'April Kristine Nona Tsosie | Original Navajo Fine Art & Studio',
    template: '%s | April Kristine Nona Tsosie'
  },
  description:
    'One-of-a-kind, non-duplicated original paintings, bespoke painting commissions, and ceramic sculptures by Diné (Navajo) artist April Kristine Nona Tsosie.'
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${cinzel.variable} ${cormorant.variable} ${jakarta.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to main content
        </a>
        <StoreProvider>
          <SiteHeader />
          <main id="main-content">{children}</main>
          <SiteFooter />
          <GlobalOverlays />
        </StoreProvider>
      </body>
    </html>
  );
}
