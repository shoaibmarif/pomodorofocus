import { siteConfig } from '../config/site';

export function getWebSiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${siteConfig.url}/#website`,
    url: siteConfig.url,
    name: siteConfig.name,
    description: siteConfig.description,
    inLanguage: 'en-US',
    publisher: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.author.url,
      sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    },
  };
}

export function getWebApplicationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    '@id': `${siteConfig.url}/#webapp`,
    name: siteConfig.name,
    url: siteConfig.url,
    applicationCategory: 'ProductivityApplication',
    operatingSystem: 'All',
    browserRequirements: 'Requires JavaScript. Requires HTML5 Audio.',
    description: siteConfig.description,
    author: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.author.url,
      sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    },
    creator: {
      '@type': 'Person',
      name: siteConfig.author.name,
      url: siteConfig.author.url,
      sameAs: [siteConfig.author.github, siteConfig.author.linkedin],
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Customizable 25-minute Pomodoro focus intervals',
      'Short (5 min) and long (15 min) restorative break sessions',
      'Drift-free timestamp delta timer synchronization',
      'Native Web Audio API sound synthesizer with chime, bell, and zen bowl',
      'Local-first task management with estimated vs actual tracking',
      '7-day focus analytics, streak tracker, and session history',
      'Daily goal milestones with celebration animation',
      '100% private with zero remote tracking and device-only storage',
    ],
  };
}

export function getBreadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: `${siteConfig.url}${item.path === '/' ? '' : item.path}`,
    })),
  };
}

export interface FaqEntry {
  question: string;
  answer: string;
}

export function getFaqSchema(faqs: FaqEntry[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${siteConfig.url}/#faq`,
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export interface HowToStep {
  name: string;
  text: string;
}

export function getHowToSchema(title: string, description: string, steps: HowToStep[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    '@id': `${siteConfig.url}/#howto`,
    name: title,
    description,
    step: steps.map((s, idx) => ({
      '@type': 'HowToStep',
      position: idx + 1,
      name: s.name,
      text: s.text,
    })),
  };
}
