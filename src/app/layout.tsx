import type { Metadata, Viewport } from 'next';
import { Inter, JetBrains_Mono } from 'next/font/google';
import Script from 'next/script';
import { AppShell } from '../components/common/AppShell';
import { constructMetadata } from '../lib/seo';
import { getWebSiteSchema, getWebApplicationSchema } from '../lib/schema';
import { siteConfig } from '../config/site';
import './globals.css';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains-mono',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: siteConfig.themeColor,
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export const metadata: Metadata = constructMetadata();

const globalSchemas = {
  '@context': 'https://schema.org',
  '@graph': [getWebSiteSchema(), getWebApplicationSchema()],
};

const themeInitScript = `
  (function () {
    try {
      var stored = localStorage.getItem('pomodoro_theme');
      var isDark = stored === 'dark' || (!stored && window.matchMedia('(prefers-color-scheme: dark)').matches) || (stored === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      if (isDark) {
        document.documentElement.classList.add('dark');
      } else {
        document.documentElement.classList.remove('dark');
      }
    } catch (e) {}
  })();
`;

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta name="theme-color" content={siteConfig.themeColor} id="theme-color-meta" />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(globalSchemas) }}
        />
      </head>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} bg-surface-50 text-slate-900 dark:bg-surface-950 dark:text-slate-100 min-h-screen font-sans antialiased selection:bg-rose-500/20 selection:text-rose-500`}
        suppressHydrationWarning
      >
        <AppShell>{children}</AppShell>

        {/* Google Analytics (loaded after page interactive for zero Core Web Vitals penalty) */}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XGG64EFV1S"
          strategy="afterInteractive"
        />
        <Script id="google-analytics" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XGG64EFV1S');
          `}
        </Script>
      </body>
    </html>
  );
}
