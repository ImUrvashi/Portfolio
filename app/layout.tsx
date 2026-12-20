import type { Metadata, Viewport } from 'next';
import localFont from 'next/font/local';
import { GeistSans } from 'geist/font/sans';
import { GeistMono } from 'geist/font/mono';
import Script from 'next/script';
import { SITE } from '@/lib/site';
import './globals.css';

// fonts are bundled with the site (no call to Google at load time)
const serif = localFont({
  src: [
    { path: './fonts/instrument-serif-latin-400-normal.woff2', style: 'normal', weight: '400' },
    { path: './fonts/instrument-serif-latin-400-italic.woff2', style: 'italic', weight: '400' },
  ],
  variable: '--font-serif', display: 'swap',
});
const deva = localFont({ src: './fonts/noto-sans-devanagari-devanagari-500-normal.woff2', weight: '500', variable: '--font-deva', display: 'swap' });

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url.includes('[') ? 'http://localhost:3000' : SITE.url),
  title: { default: `${SITE.name} · AI engineer`, template: `%s · ${SITE.name}` },
  description: SITE.description,
  openGraph: { title: SITE.name, description: SITE.description, type: 'website', images: ['/hero/desk.webp'] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0B0C0E' },
    { media: '(prefers-color-scheme: light)', color: '#F6F4EE' },
  ],
};

// Runs before the page paints, so a visitor who chose light mode never sees a dark flash.
const themeInit = `try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('th-light')}catch(e){}`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${GeistSans.variable} ${GeistMono.variable} ${serif.variable} ${deva.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInit }} />
      </head>
      <body>
        <a className="skip" href="#main">Skip to content</a>
        {children}
        <Script src="/scripts/headwarp.js" strategy="afterInteractive" />
        <Script src="/scripts/jigsaw.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
