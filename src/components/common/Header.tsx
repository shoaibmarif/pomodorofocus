'use client';

import React from 'react';
import Link from 'next/link';
import { Volume2, VolumeX, Settings, HelpCircle } from 'lucide-react';
import { ThemeToggle } from './ThemeToggle';
import { usePomodoroContext } from '../../context/PomodoroContext';

export const Header: React.FC = () => {
  const {
    soundSettings,
    theme,
    handleToggleSound,
    setTheme,
    setIsSettingsOpen,
    setIsShortcutsOpen,
  } = usePomodoroContext();

  return (
    <header className="w-full max-w-4xl mx-auto px-4 py-4 sm:py-6 flex items-center justify-between">
      {/* Brand logo & title */}
      <Link
        href="/"
        className="flex items-center gap-2.5 cursor-pointer select-none focus:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-2xl p-1 transition-transform active:scale-95"
        title="Return to Pomodoro Timer"
        aria-label="Pomodoro Focus Homepage"
      >
        <div className="w-9 h-9 rounded-2xl bg-gradient-to-tr from-rose-600 to-amber-500 flex items-center justify-center shadow-md shadow-rose-500/20 flex-shrink-0">
          <span className="text-lg" aria-hidden="true">🍅</span>
        </div>
        <div>
          <span className="text-lg sm:text-xl font-black tracking-tight text-slate-900 dark:text-white flex items-center gap-1.5">
            Pomodoro
            <span className="text-[10px] font-bold uppercase tracking-wider px-1.5 py-0.5 rounded-md bg-focus/10 text-focus border border-focus/20">
              Focus
            </span>
          </span>
        </div>
      </Link>

      {/* Header controls & actions with 44x44px touch targets */}
      <div className="flex items-center gap-1 sm:gap-2">
        {/* Sound Toggle */}
        <button
          type="button"
          onClick={handleToggleSound}
          title={soundSettings.soundEnabled ? 'Mute sound (M)' : 'Unmute sound (M)'}
          aria-label={soundSettings.soundEnabled ? 'Mute sound' : 'Unmute sound'}
          className="min-h-[44px] min-w-[44px] p-2.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-surface-800 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          {soundSettings.soundEnabled ? <Volume2 className="w-5 h-5 text-focus" /> : <VolumeX className="w-5 h-5 text-slate-400" />}
        </button>

        {/* Shortcuts button */}
        <button
          type="button"
          onClick={() => setIsShortcutsOpen(true)}
          title="Keyboard shortcuts (?)"
          aria-label="Keyboard shortcuts"
          className="min-h-[44px] min-w-[44px] p-2.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-surface-800 transition-colors hidden sm:inline-flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <HelpCircle className="w-5 h-5" />
        </button>

        {/* Settings button */}
        <button
          type="button"
          onClick={() => setIsSettingsOpen(true)}
          title="Timer settings"
          aria-label="Timer settings"
          className="min-h-[44px] min-w-[44px] p-2.5 sm:p-2 rounded-xl text-slate-600 dark:text-slate-300 hover:bg-slate-200/60 dark:hover:bg-surface-800 transition-colors flex items-center justify-center focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
        >
          <Settings className="w-5 h-5" />
        </button>

        {/* Theme Segmented Toggle */}
        <ThemeToggle theme={theme} onSetTheme={setTheme} />
      </div>
    </header>
  );
};
