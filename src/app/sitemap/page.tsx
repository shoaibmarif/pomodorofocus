import type { Metadata } from 'next';
import Link from 'next/link';
import {
  ArrowLeft,
  Map,
  Clock,
  CheckSquare,
  BarChart3,
  Sliders,
  BookOpen,
  Shield,
  ExternalLink,
  ChevronRight,
} from 'lucide-react';
import { constructMetadata } from '../../lib/seo';
import { getBreadcrumbSchema } from '../../lib/schema';

export const metadata: Metadata = constructMetadata({
  title: 'Application Sitemap & Directory',
  description:
    'Comprehensive directory of features, tools, guides, and documentation available in the Pomodoro Timer application.',
  canonical: '/sitemap',
  keywords: [
    'pomodoro timer sitemap',
    'focus timer directory',
    'productivity tools list',
    'pomodoro features index',
  ],
});

const breadcrumbSchema = getBreadcrumbSchema([
  { name: 'Home', path: '/' },
  { name: 'Sitemap', path: '/sitemap' },
]);

export default function SitemapPage() {
  const sections = [
    {
      title: 'Core Focus Timer',
      icon: Clock,
      color: 'text-focus',
      bg: 'bg-focus/10',
      links: [
        { name: 'Focus Session (25 Minutes)', desc: 'Deep work interval to achieve uninterrupted flow', href: '/' },
        { name: 'Short Break (5 Minutes)', desc: 'Brief rest interval to reset mental energy', href: '/' },
        { name: 'Long Break (15 Minutes)', desc: 'Extended recovery after 4 completed focus cycles', href: '/' },
        { name: 'Synthesized Web Audio Alarms', desc: 'Native browser sounds: Chime, Bell, Digital, and Zen Bowl', href: '/' },
      ],
    },
    {
      title: 'Task Management',
      icon: CheckSquare,
      color: 'text-emerald-500',
      bg: 'bg-emerald-500/10',
      links: [
        { name: 'Task List & Prioritization', desc: 'Create, organize, and assign tasks for active sessions', href: '/' },
        { name: 'Estimated vs Actual Pomodoros', desc: 'Track estimated effort against actual completed blocks', href: '/' },
        { name: 'Task Filtering', desc: 'View All, Active, or Completed tasks with one click', href: '/' },
      ],
    },
    {
      title: 'Productivity Analytics',
      icon: BarChart3,
      color: 'text-cyan-500',
      bg: 'bg-cyan-500/10',
      links: [
        { name: "Today's Focus Overview", desc: 'Real-time calculation of completed sessions and total minutes', href: '/' },
        { name: 'Daily Streak Tracker', desc: 'Visual consecutive day tracking with best streak records', href: '/' },
        { name: 'Past 7 Days Activity Chart', desc: 'Interactive bar visualization of daily focus minutes', href: '/' },
        { name: 'Session History Log', desc: 'Detailed timestamped audit of past completed focus intervals', href: '/' },
        { name: 'Daily Goal Progress', desc: 'Configurable daily target with celebratory milestones', href: '/' },
      ],
    },
    {
      title: 'Settings & Preferences',
      icon: Sliders,
      color: 'text-amber-500',
      bg: 'bg-amber-500/10',
      links: [
        { name: 'Custom Timer Intervals', desc: 'Customize focus from 1–120 min and breaks from 1–60 min', href: '/' },
        { name: 'Audio & Ticking Controls', desc: 'Volume sliders, ticking audio, and sound theme selectors', href: '/' },
        { name: 'Desktop Notifications', desc: 'Native system alerts when intervals complete', href: '/' },
        { name: 'Theme Switcher', desc: 'Seamless toggle between Dark Mode, Light Mode, and System theme', href: '/' },
        { name: 'Keyboard Shortcuts', desc: 'Fast hotkeys (Space, R, S, M, ?) for effortless control', href: '/' },
      ],
    },
    {
      title: 'Guides & FAQ',
      icon: BookOpen,
      color: 'text-indigo-500',
      bg: 'bg-indigo-500/10',
      links: [
        { name: 'What is the Pomodoro Technique?', desc: 'Origin, methodology, and philosophy of Francesco Cirillo', href: '/' },
        { name: '5-Step Productivity Workflow', desc: 'Step-by-step framework to maximize daily output', href: '/' },
        { name: 'Cognitive Science of Timeboxing', desc: 'Why timed focus blocks mitigate burnout and context switching', href: '/' },
        { name: 'Frequently Asked Questions', desc: 'Detailed Q&A on drift prevention, break activities, and offline usage', href: '/' },
      ],
    },
    {
      title: 'Legal, Meta & Source',
      icon: Shield,
      color: 'text-purple-500',
      bg: 'bg-purple-500/10',
      links: [
        { name: 'Privacy Policy', desc: '100% local-first data architecture, zero cookies, zero tracking', href: '/privacy' },
        { name: 'XML Sitemap', desc: 'Machine-readable search engine index file (/sitemap.xml)', externalUrl: '/sitemap.xml' },
        { name: 'Creator Profile (LinkedIn)', desc: 'Connect with developer Shoaib Arif on LinkedIn', externalUrl: 'https://www.linkedin.com/in/shoaibmarif/' },
        { name: 'Source Repository (GitHub)', desc: 'Explore open-source codebase on GitHub', externalUrl: 'https://github.com/shoaibmarif' },
      ],
    },
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <main className="w-full max-w-4xl mx-auto px-4 py-8 animate-fadeIn text-slate-800 dark:text-slate-200">
        {/* Navigation & Header Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
            <Link
              href="/"
              className="hover:text-focus transition-colors flex items-center gap-1.5 font-medium py-1"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Home</span>
            </Link>
            <ChevronRight className="w-3 h-3 text-slate-400" />
            <span className="text-slate-800 dark:text-slate-200 font-semibold" aria-current="page">
              Sitemap
            </span>
          </nav>

          <a
            href="/sitemap.xml"
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono text-focus hover:underline flex items-center gap-1 py-1"
          >
            <span>View sitemap.xml</span>
            <ExternalLink className="w-3 h-3" />
          </a>
        </div>

        {/* Hero with Single Primary H1 */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-focus/10 text-focus mb-3 border border-focus/20">
            <Map className="w-4 h-4" />
            <span>Website Directory</span>
          </div>
          <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
            Application Sitemap
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Comprehensive overview of all tools, features, productivity modules, settings, and documentation available in the Pomodoro Timer application.
          </p>
        </div>

        {/* Section Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {sections.map((sec, idx) => {
            const Icon = sec.icon;
            return (
              <section
                key={idx}
                aria-label={sec.title}
                className="p-6 rounded-3xl bg-white dark:bg-surface-850 border border-slate-200/80 dark:border-surface-700/60 shadow-sm flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`p-2.5 rounded-2xl ${sec.bg} ${sec.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <h2 className="text-base font-bold text-slate-900 dark:text-white">
                      {sec.title}
                    </h2>
                  </div>

                  <div className="space-y-2">
                    {sec.links.map((link, lIdx) => (
                      <div key={lIdx} className="group">
                        {link.externalUrl ? (
                          <a
                            href={link.externalUrl}
                            target={link.externalUrl.startsWith('http') ? '_blank' : undefined}
                            rel={link.externalUrl.startsWith('http') ? 'noopener noreferrer' : undefined}
                            className="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-surface-900/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-focus min-h-[44px]"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-semibold text-xs text-slate-800 dark:text-slate-200 group-hover:text-focus transition-colors">
                                {link.name}
                              </span>
                              <ExternalLink className="w-3.5 h-3.5 text-slate-400 group-hover:text-focus" />
                            </div>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {link.desc}
                            </p>
                          </a>
                        ) : (
                          <Link
                            href={link.href!}
                            className="block p-3 rounded-xl hover:bg-slate-50 dark:hover:bg-surface-900/60 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-focus min-h-[44px]"
                          >
                            <span className="font-semibold text-xs text-slate-800 dark:text-slate-200 group-hover:text-focus transition-colors block">
                              {link.name}
                            </span>
                            <p className="text-[11px] text-slate-500 dark:text-slate-400 mt-0.5">
                              {link.desc}
                            </p>
                          </Link>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </section>
            );
          })}
        </div>

        {/* Return to App Button */}
        <div className="mt-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center px-8 py-3.5 min-h-[48px] rounded-2xl font-bold text-sm bg-focus text-white hover:bg-focus-dark shadow-lg shadow-focus/30 hover:shadow-focus/50 transition-all active:scale-95 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
          >
            Return to Pomodoro Timer
          </Link>
        </div>
      </main>
    </>
  );
}
