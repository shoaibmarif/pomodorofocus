'use client';

import React from 'react';
import dynamic from 'next/dynamic';
import { PomodoroProvider, usePomodoroContext } from '../../context/PomodoroContext';
import { Header } from './Header';
import { Footer } from './Footer';

// Dynamically load modals so they do not block initial page bundle execution
const SettingsModal = dynamic(
  () => import('../settings/SettingsModal').then((mod) => mod.SettingsModal),
  { ssr: false }
);

const ShortcutsModal = dynamic(
  () => import('./ShortcutsModal').then((mod) => mod.ShortcutsModal),
  { ssr: false }
);

function AppShellContent({ children }: { children: React.ReactNode }) {
  const {
    isSettingsOpen,
    setIsSettingsOpen,
    isShortcutsOpen,
    setIsShortcutsOpen,
    timerSettings,
    soundSettings,
    notificationSettings,
    dailyGoalSettings,
    setTimerSettings,
    setSoundSettings,
    setNotificationSettings,
    setDailyGoalSettings,
    handleResetDefaults,
  } = usePomodoroContext();

  return (
    <div className="min-h-screen flex flex-col justify-between selection:bg-focus/20 selection:text-focus transition-colors duration-200">
      <div>
        <Header />
        {children}
      </div>

      <Footer />

      {isSettingsOpen && (
        <SettingsModal
          isOpen={isSettingsOpen}
          onClose={() => setIsSettingsOpen(false)}
          timerSettings={timerSettings}
          soundSettings={soundSettings}
          notificationSettings={notificationSettings}
          dailyGoalSettings={dailyGoalSettings}
          onUpdateTimerSettings={setTimerSettings}
          onUpdateSoundSettings={setSoundSettings}
          onUpdateNotificationSettings={setNotificationSettings}
          onUpdateDailyGoalSettings={setDailyGoalSettings}
          onResetDefaults={handleResetDefaults}
        />
      )}

      {isShortcutsOpen && (
        <ShortcutsModal
          isOpen={isShortcutsOpen}
          onClose={() => setIsShortcutsOpen(false)}
        />
      )}
    </div>
  );
}

export function AppShell({ children }: { children: React.ReactNode }) {
  return (
    <PomodoroProvider>
      <AppShellContent>{children}</AppShellContent>
    </PomodoroProvider>
  );
}
