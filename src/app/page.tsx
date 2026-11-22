import type { Metadata } from 'next';
import { constructMetadata } from '../lib/seo';
import { getBreadcrumbSchema, getFaqSchema, getHowToSchema } from '../lib/schema';
import { FAQ_ITEMS } from '../constants/faq';
import { HomeDashboard } from '../components/home/HomeDashboard';
import { GuideSection } from '../components/seo/GuideSection';
import { FaqAccordion } from '../components/seo/FaqAccordion';

export const metadata: Metadata = constructMetadata({
  title: 'Pomodoro Timer – Free Online Focus Timer & Productivity App',
  description:
    'Free online Pomodoro Timer to improve focus and productivity. Customize focus sessions, breaks, daily goals, tasks, sounds and notifications with 100% privacy.',
  canonical: '/',
  keywords: [
    'pomodoro timer',
    'focus timer',
    'online pomodoro timer',
    'study timer',
    'work timer',
    'pomodoro technique',
    'interval timer',
    'productivity tracker',
  ],
});

const HOWTO_STEPS = [
  {
    name: 'Pick a Single Task',
    text: 'Select a clear, actionable goal from your task list. Avoid multitasking and set a realistic target for completion.',
  },
  {
    name: 'Set Timer to 25 Minutes',
    text: 'Commit to 25 minutes of deep, uninterrupted focus. Silence notifications, close distracting tabs, and enter the zone.',
  },
  {
    name: 'Work Until the Chime',
    text: 'Immerse yourself completely in the task. If a distracting thought arises, write it down quickly and immediately return to work.',
  },
  {
    name: 'Take a 5-Minute Short Break',
    text: 'Step away from your screen. Stretch your body, hydrate, take deep breaths, or rest your eyes. Allow your brain to consolidate information.',
  },
  {
    name: 'Repeat & Take a Long Break',
    text: 'After completing 4 consecutive focus intervals, reward yourself with an extended 15–30 minute rejuvenating break.',
  },
];

const pageSchemas = {
  '@context': 'https://schema.org',
  '@graph': [
    getBreadcrumbSchema([{ name: 'Home', path: '/' }]),
    getFaqSchema(FAQ_ITEMS),
    getHowToSchema(
      'How to Use the Pomodoro Technique for Peak Productivity',
      'A 5-step scientifically proven workflow to maximize deep focus and eliminate mental fatigue using timeboxed intervals.',
      HOWTO_STEPS
    ),
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(pageSchemas) }}
      />

      <main>
        {/* SEO-Optimized Hero Section with Primary H1 */}
        <section className="text-center pt-2 pb-6 max-w-2xl mx-auto px-4">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold bg-focus/10 text-focus mb-3 border border-focus/20">
            <span>⚡ 100% Free &amp; Private Focus Tool</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight text-slate-900 dark:text-white">
            Pomodoro Timer for Deep Focus &amp; Productivity
          </h1>
          <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
            Boost concentration, eliminate distractions, and manage daily tasks with scientifically structured focus blocks and restorative intervals.
          </p>
        </section>

        {/* Interactive Pomodoro Timer, Tasks, and Stats Dashboard */}
        <HomeDashboard />

        {/* Educational Guide Section with 5-Step Workflow */}
        <GuideSection />

        {/* Interactive FAQ Accordion */}
        <FaqAccordion />
      </main>
    </>
  );
}
