'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';
import { useTheme } from '../hooks/useTheme';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { usePomodoroTimer } from '../hooks/usePomodoroTimer';
import { useKeyboardShortcuts } from '../hooks/useKeyboardShortcuts';
import { MainTabType } from '../components/common/Navigation';
import {
  TimerSettings,
  SoundSettings,
  NotificationSettings,
  DailyGoalSettings,
  UserStats,
  Task,
  SessionRecord,
  ThemeMode,
  TimerMode,
  TimerStatus,
} from '../types';
import {
  DEFAULT_TIMER_SETTINGS,
  DEFAULT_SOUND_SETTINGS,
  DEFAULT_NOTIFICATION_SETTINGS,
  DEFAULT_DAILY_GOAL_SETTINGS,
  DEFAULT_STATS,
  STORAGE_KEYS,
} from '../constants/defaults';
import { getLocalDateString } from '../utils/time';

interface PomodoroContextType {
  // Theme
  theme: ThemeMode;
  setTheme: (mode: ThemeMode) => void;
  isDark: boolean;

  // Settings
  timerSettings: TimerSettings;
  setTimerSettings: (settings: TimerSettings | ((prev: TimerSettings) => TimerSettings)) => void;
  soundSettings: SoundSettings;
  setSoundSettings: (settings: SoundSettings | ((prev: SoundSettings) => SoundSettings)) => void;
  notificationSettings: NotificationSettings;
  setNotificationSettings: (settings: NotificationSettings | ((prev: NotificationSettings) => NotificationSettings)) => void;
  dailyGoalSettings: DailyGoalSettings;
  setDailyGoalSettings: (settings: DailyGoalSettings | ((prev: DailyGoalSettings) => DailyGoalSettings)) => void;

  // Tasks
  tasks: Task[];
  activeTaskId: string | null;
  activeTask: Task | null;
  activeTaskCount: number;
  handleAddTask: (title: string, estPomodoros: number) => void;
  handleSetActiveTask: (taskId: string) => void;
  handleToggleCompleteTask: (taskId: string) => void;
  handleDeleteTask: (taskId: string) => void;
  handleUpdateTaskTitle: (taskId: string, newTitle: string) => void;
  handleClearCompletedTasks: () => void;

  // Stats
  stats: UserStats;
  handleClearHistory: () => void;

  // Timer State & Controls
  mode: TimerMode;
  status: TimerStatus;
  timeLeft: number;
  progress: number;
  completedInCycle: number;
  sessionsBeforeLongBreak: number;
  resetTimer: () => void;
  skipSession: () => void;
  switchMode: (newMode: TimerMode) => void;
  toggleStartPause: () => void;

  // Navigation & Modals
  currentTab: MainTabType;
  setCurrentTab: (tab: MainTabType) => void;
  isSettingsOpen: boolean;
  setIsSettingsOpen: (isOpen: boolean) => void;
  isShortcutsOpen: boolean;
  setIsShortcutsOpen: (isOpen: boolean) => void;

  // Helpers
  handleToggleSound: () => void;
  handleResetDefaults: () => void;
}

const PomodoroContext = createContext<PomodoroContextType | null>(null);

export function PomodoroProvider({ children }: { children: React.ReactNode }) {
  const [theme, setTheme, isDark] = useTheme();

  // Settings
  const [timerSettings, setTimerSettings] = useLocalStorage<TimerSettings>(
    STORAGE_KEYS.TIMER_SETTINGS,
    DEFAULT_TIMER_SETTINGS
  );
  const [soundSettings, setSoundSettings] = useLocalStorage<SoundSettings>(
    STORAGE_KEYS.SOUND_SETTINGS,
    DEFAULT_SOUND_SETTINGS
  );
  const [notificationSettings, setNotificationSettings] = useLocalStorage<NotificationSettings>(
    STORAGE_KEYS.NOTIFICATION_SETTINGS,
    DEFAULT_NOTIFICATION_SETTINGS
  );
  const [dailyGoalSettings, setDailyGoalSettings] = useLocalStorage<DailyGoalSettings>(
    STORAGE_KEYS.DAILY_GOAL_SETTINGS,
    DEFAULT_DAILY_GOAL_SETTINGS
  );

  // Tasks & Active Task
  const [tasks, setTasks] = useLocalStorage<Task[]>(STORAGE_KEYS.TASKS, []);
  const [activeTaskId, setActiveTaskId] = useLocalStorage<string | null>(
    STORAGE_KEYS.ACTIVE_TASK_ID,
    null
  );

  // Stats
  const [stats, setStats] = useLocalStorage<UserStats>(STORAGE_KEYS.STATS, DEFAULT_STATS);

  // Navigation & Modal States
  const [currentTab, setCurrentTab] = useState<MainTabType>('timer');
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isShortcutsOpen, setIsShortcutsOpen] = useState(false);

  const activeTask = tasks.find((t) => t.id === activeTaskId) || null;

  // Handler when a Focus Session finishes
  const handleFocusComplete = useCallback(
    (durationMinutes: number) => {
      const now = Date.now();
      const todayStr = getLocalDateString(new Date(now));

      setStats((prevStats) => {
        let newStreak = prevStats.currentStreak;
        if (!prevStats.lastActiveDate) {
          newStreak = 1;
        } else if (prevStats.lastActiveDate === todayStr) {
          // Already recorded for today
        } else {
          const yesterday = new Date();
          yesterday.setDate(yesterday.getDate() - 1);
          const yesterdayStr = getLocalDateString(yesterday);
          if (prevStats.lastActiveDate === yesterdayStr) {
            newStreak = prevStats.currentStreak + 1;
          } else {
            newStreak = 1;
          }
        }

        const newBestStreak = Math.max(prevStats.bestStreak, newStreak);

        const newRecord: SessionRecord = {
          id: `session-${now}-${Math.random().toString(36).substring(2, 7)}`,
          mode: 'focus',
          durationMinutes,
          completedAt: now,
          taskId: activeTask?.id,
          taskTitle: activeTask?.title,
        };

        return {
          totalCompletedPomodoros: prevStats.totalCompletedPomodoros + 1,
          totalFocusMinutes: prevStats.totalFocusMinutes + durationMinutes,
          history: [newRecord, ...prevStats.history].slice(0, 100),
          currentStreak: newStreak,
          bestStreak: newBestStreak,
          lastActiveDate: todayStr,
        };
      });

      // Increment task pomodoro count
      if (activeTaskId) {
        setTasks((prevTasks) =>
          prevTasks.map((t) =>
            t.id === activeTaskId ? { ...t, actPomodoros: t.actPomodoros + 1 } : t
          )
        );
      }
    },
    [activeTask, activeTaskId, setStats, setTasks]
  );

  // Handler when a Break Session finishes
  const handleBreakComplete = useCallback(
    (mode: 'shortBreak' | 'longBreak', durationMinutes: number) => {
      const now = Date.now();
      const newRecord: SessionRecord = {
        id: `session-${now}-${Math.random().toString(36).substring(2, 7)}`,
        mode,
        durationMinutes,
        completedAt: now,
      };

      setStats((prevStats) => ({
        ...prevStats,
        history: [newRecord, ...prevStats.history].slice(0, 100),
      }));
    },
    [setStats]
  );

  // Initialize Pomodoro Timer Engine
  const {
    mode,
    status,
    timeLeft,
    progress,
    completedInCycle,
    sessionsBeforeLongBreak,
    resetTimer,
    skipSession,
    switchMode,
    toggleStartPause,
  } = usePomodoroTimer({
    timerSettings,
    soundSettings,
    notificationSettings,
    onFocusComplete: handleFocusComplete,
    onBreakComplete: handleBreakComplete,
  });

  // Sound toggle helper
  const handleToggleSound = useCallback(() => {
    setSoundSettings((prev) => ({ ...prev, soundEnabled: !prev.soundEnabled }));
  }, [setSoundSettings]);

  // Global Keyboard Shortcuts
  useKeyboardShortcuts({
    onToggleStartPause: toggleStartPause,
    onReset: resetTimer,
    onSkip: skipSession,
    onToggleMute: handleToggleSound,
    onOpenShortcuts: () => setIsShortcutsOpen((prev) => !prev),
  });

  // Task Actions
  const handleAddTask = (title: string, estPomodoros: number) => {
    const newTask: Task = {
      id: `task-${Date.now()}-${Math.random().toString(36).substring(2, 7)}`,
      title,
      actPomodoros: 0,
      estPomodoros,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
    if (!activeTaskId) {
      setActiveTaskId(newTask.id);
    }
  };

  const handleSetActiveTask = (taskId: string) => {
    setActiveTaskId((prev) => (prev === taskId ? null : taskId));
  };

  const handleToggleCompleteTask = (taskId: string) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id === taskId) {
          const nextCompleted = !t.completed;
          return {
            ...t,
            completed: nextCompleted,
            completedAt: nextCompleted ? Date.now() : undefined,
          };
        }
        return t;
      })
    );
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prev) => prev.filter((t) => t.id !== taskId));
    if (activeTaskId === taskId) {
      setActiveTaskId(null);
    }
  };

  const handleUpdateTaskTitle = (taskId: string, newTitle: string) => {
    setTasks((prev) =>
      prev.map((t) => (t.id === taskId ? { ...t, title: newTitle } : t))
    );
  };

  const handleClearCompletedTasks = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const handleClearHistory = () => {
    if (typeof window !== 'undefined' && window.confirm('Are you sure you want to clear your session history?')) {
      setStats((prev) => ({
        ...prev,
        history: [],
      }));
    }
  };

  const handleResetDefaults = () => {
    if (typeof window !== 'undefined' && window.confirm('Reset all settings to default values?')) {
      setTimerSettings(DEFAULT_TIMER_SETTINGS);
      setSoundSettings(DEFAULT_SOUND_SETTINGS);
      setNotificationSettings(DEFAULT_NOTIFICATION_SETTINGS);
      setDailyGoalSettings(DEFAULT_DAILY_GOAL_SETTINGS);
    }
  };

  const activeTaskCount = tasks.filter((t) => !t.completed).length;

  return (
    <PomodoroContext.Provider
      value={{
        theme,
        setTheme,
        isDark,
        timerSettings,
        setTimerSettings,
        soundSettings,
        setSoundSettings,
        notificationSettings,
        setNotificationSettings,
        dailyGoalSettings,
        setDailyGoalSettings,
        tasks,
        activeTaskId,
        activeTask,
        activeTaskCount,
        handleAddTask,
        handleSetActiveTask,
        handleToggleCompleteTask,
        handleDeleteTask,
        handleUpdateTaskTitle,
        handleClearCompletedTasks,
        stats,
        handleClearHistory,
        mode,
        status,
        timeLeft,
        progress,
        completedInCycle,
        sessionsBeforeLongBreak,
        resetTimer,
        skipSession,
        switchMode,
        toggleStartPause,
        currentTab,
        setCurrentTab,
        isSettingsOpen,
        setIsSettingsOpen,
        isShortcutsOpen,
        setIsShortcutsOpen,
        handleToggleSound,
        handleResetDefaults,
      }}
    >
      {children}
    </PomodoroContext.Provider>
  );
}

export function usePomodoroContext(): PomodoroContextType {
  const context = useContext(PomodoroContext);
  if (!context) {
    throw new Error('usePomodoroContext must be used within a PomodoroProvider');
  }
  return context;
}
