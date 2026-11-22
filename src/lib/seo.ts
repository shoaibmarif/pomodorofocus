import { Metadata } from 'next';
import { siteConfig } from '../config/site';

interface ConstructMetadataParams {
  title?: string;
  description?: string;
  canonical?: string;
  keywords?: string[];
  image?: string;
  noIndex?: boolean;
  type?: 'website' | 'article';
}

export function constructMetadata({
  title,
  description = siteConfig.description,
  canonical = '/',
  keywords = [],
  image = siteConfig.ogImage,
  noIndex = false,
  type = 'website',
}: ConstructMetadataParams = {}): Metadata {
  const fullTitle = title
    ? `${title} | ${siteConfig.name}`
    : `${siteConfig.name} – Free Online Focus Timer & Productivity App`;

  const canonicalUrl = canonical.startsWith('http')
    ? canonical
    : `${siteConfig.url}${canonical === '/' ? '' : canonical}`;

  return {
    metadataBase: new URL(siteConfig.url),
    title: fullTitle,
    description,
    keywords: [
      'pomodoro timer',
      'focus timer',
      'productivity tool',
      'pomodoro technique',
      'time management',
      'study timer',
      'work timer',
      ...keywords,
    ],
    authors: [{ name: siteConfig.author.name, url: siteConfig.author.url }],
    creator: siteConfig.author.name,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: !noIndex,
      follow: !noIndex,
      googleBot: {
        index: !noIndex,
        follow: !noIndex,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    openGraph: {
      type,
      locale: siteConfig.locale,
      url: canonicalUrl,
      title: fullTitle,
      description,
      siteName: siteConfig.name,
      images: [
        {
          url: image,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} – Free Online Focus Timer & Productivity App`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: fullTitle,
      description,
      creator: siteConfig.author.twitter,
      images: [image],
    },
    manifest: '/manifest.webmanifest',
    icons: {
      icon: [
        { url: '/favicon.ico', sizes: '48x48' },
        { url: '/favicon-16x16.png', sizes: '16x16', type: 'image/png' },
        { url: '/favicon-32x32.png', sizes: '32x32', type: 'image/png' },
        { url: '/favicon-48x48.png', sizes: '48x48', type: 'image/png' },
        { url: '/favicon-96x96.png', sizes: '96x96', type: 'image/png' },
        { url: '/favicon.svg', type: 'image/svg+xml' },
      ],
      apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
    },
  };
}
