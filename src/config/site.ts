export interface RouteMeta {
  path: string;
  name: string;
  category: string;
  title: string;
  description: string;
  primaryKeyword: string;
  secondaryKeywords: string[];
  changeFrequency: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
}

export const siteConfig = {
  name: 'Pomodoro Focus',
  shortName: 'Pomodoro',
  url: 'https://pomodorofocus-three.vercel.app',
  ogImage: 'https://pomodorofocus-three.vercel.app/og-image.png',
  description:
    'Free online Pomodoro Timer to improve focus and productivity. Customize focus sessions, breaks, daily goals, tasks, sounds and notifications with 100% privacy.',
  author: {
    name: 'Shoaib Arif',
    url: 'https://github.com/shoaibmarif',
    github: 'https://github.com/shoaibmarif',
    linkedin: 'https://www.linkedin.com/in/shoaibmarif/',
    twitter: '@shoaibmarif',
  },
  themeColor: '#0F172A',
  locale: 'en_US',
};

export const routesRegistry: RouteMeta[] = [
  {
    path: '/',
    name: 'Pomodoro Timer',
    category: 'Productivity Application',
    title: 'Pomodoro Timer – Free Online Focus Timer & Productivity App',
    description:
      'Free online Pomodoro Timer to improve focus and productivity. Customize focus sessions, breaks, daily goals, tasks, sounds and notifications with 100% privacy.',
    primaryKeyword: 'pomodoro timer',
    secondaryKeywords: [
      'focus timer',
      'pomodoro technique',
      'online pomodoro timer',
      'study timer',
      'work timer',
      'productivity timer',
      'time management app',
    ],
    changeFrequency: 'daily',
    priority: 1.0,
  },
  {
    path: '/privacy',
    name: 'Privacy Policy',
    category: 'Legal & Privacy',
    title: 'Privacy Policy – Pomodoro Timer (100% Local & Private)',
    description:
      'Learn about Pomodoro Timer\'s zero-backend, 100% local-first privacy architecture. Zero cookies, zero tracking, and local-only device storage.',
    primaryKeyword: 'pomodoro timer privacy policy',
    secondaryKeywords: [
      'local-first privacy',
      'zero tracking focus timer',
      'private timer app',
      'browser localstorage audit',
    ],
    changeFrequency: 'monthly',
    priority: 0.8,
  },
  {
    path: '/sitemap',
    name: 'Application Sitemap',
    category: 'Navigation & Index',
    title: 'Application Sitemap – Pomodoro Timer Directory & Guides',
    description:
      'Comprehensive index of all tools, features, productivity modules, settings, keyboard shortcuts, and guides in Pomodoro Timer.',
    primaryKeyword: 'pomodoro timer sitemap',
    secondaryKeywords: [
      'pomodoro application directory',
      'focus timer features',
      'pomodoro guides index',
    ],
    changeFrequency: 'weekly',
    priority: 0.7,
  },
];
