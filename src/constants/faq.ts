export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: 'What is the Pomodoro Technique and why is it traditionally 25 minutes?',
    answer:
      'The Pomodoro Technique was created by Francesco Cirillo using a tomato-shaped kitchen timer ("pomodoro" in Italian). Research in cognitive psychology shows that 25 minutes is optimal for human attention: short enough to stave off boredom and mental wandering, yet long enough to sink into deep creative immersion and flow.',
  },
  {
    question: 'How does this timer prevent drift when browser tabs are inactive?',
    answer:
      'Standard JavaScript timers rely on setInterval, which modern browsers intentionally throttle down to once per minute in background tabs to conserve battery. Our application avoids this by computing remaining time using high-resolution timestamp deltas (targetEndTime - Date.now()). Whenever you switch back to the tab, the countdown is automatically recalculated to the exact millisecond.',
  },
  {
    question: 'What are recommended activities during the 5-minute and 15-minute breaks?',
    answer:
      'Use breaks to completely disengage from digital screens. Ideal short break habits include standing up, drinking a glass of water, light stretching, looking at distant objects across the room, or taking slow diaphragmatic breaths. During long breaks, enjoy a healthy snack, take a walk outdoors, or meditate.',
  },
  {
    question: 'Can I customize my session durations and break intervals?',
    answer:
      'Yes! Through the Settings modal (the gear icon at the top right), you can freely customize Focus intervals (1 to 120 minutes), Short Breaks (1 to 60 minutes), Long Breaks (1 to 60 minutes), and adjust how many focus sessions are required before triggering a long break.',
  },
  {
    question: 'Is my task list, statistics, and history private?',
    answer:
      '100% private. All tasks, session logs, streaks, and settings are stored strictly in your browser\'s LocalStorage. There are no remote tracking servers, advertising cookies, or backend databases receiving your personal productivity data.',
  },
  {
    question: 'Can I install this timer as an app on my phone or computer?',
    answer:
      'Yes. This web application is built as a Progressive Web App (PWA). In Google Chrome, Microsoft Edge, or Safari, simply click "Install" or "Add to Home Screen" to run it in a standalone window with full offline capabilities.',
  },
];
