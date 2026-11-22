'use client';

import React from 'react';
import { usePomodoroContext } from '../../context/PomodoroContext';
import { Navigation } from '../common/Navigation';
import { TimerDisplay } from '../timer/TimerDisplay';
import { TaskList } from '../tasks/TaskList';
import { Statistics } from '../stats/Statistics';

export const HomeDashboard: React.FC = () => {
  const {
    currentTab,
    setCurrentTab,
    activeTaskCount,
    status,
    mode,
    timeLeft,
    progress,
    completedInCycle,
    sessionsBeforeLongBreak,
    activeTask,
    soundSettings,
    switchMode,
    toggleStartPause,
    resetTimer,
    skipSession,
    handleToggleCompleteTask,
    tasks,
    activeTaskId,
    handleAddTask,
    handleSetActiveTask,
    handleDeleteTask,
    handleUpdateTaskTitle,
    handleClearCompletedTasks,
    stats,
    dailyGoalSettings,
    handleClearHistory,
  } = usePomodoroContext();

  return (
    <section className="w-full max-w-4xl mx-auto px-4 py-2" aria-label="Interactive Pomodoro Dashboard">
      {/* Main Navigation Tabs */}
      <Navigation
        currentTab={currentTab}
        onSelectTab={setCurrentTab}
        activeTaskCount={activeTaskCount}
        isTimerRunning={status === 'running'}
      />

      {/* Tab Panels */}
      <div className="transition-all duration-300">
        <div
          id="tabpanel-timer"
          role="tabpanel"
          aria-labelledby="tab-timer"
          hidden={currentTab !== 'timer'}
        >
          {currentTab === 'timer' && (
            <TimerDisplay
              mode={mode}
              status={status}
              timeLeft={timeLeft}
              progress={progress}
              completedInCycle={completedInCycle}
              sessionsBeforeLongBreak={sessionsBeforeLongBreak}
              activeTask={activeTask}
              soundEnabled={soundSettings.soundEnabled}
              onSwitchMode={switchMode}
              onToggleStartPause={toggleStartPause}
              onReset={resetTimer}
              onSkip={skipSession}
              onSelectTasksTab={() => setCurrentTab('tasks')}
              onToggleTaskComplete={handleToggleCompleteTask}
            />
          )}
        </div>

        <div
          id="tabpanel-tasks"
          role="tabpanel"
          aria-labelledby="tab-tasks"
          hidden={currentTab !== 'tasks'}
        >
          {currentTab === 'tasks' && (
            <TaskList
              tasks={tasks}
              activeTaskId={activeTaskId}
              onAddTask={handleAddTask}
              onSetActiveTask={handleSetActiveTask}
              onToggleCompleteTask={handleToggleCompleteTask}
              onDeleteTask={handleDeleteTask}
              onUpdateTaskTitle={handleUpdateTaskTitle}
              onClearCompletedTasks={handleClearCompletedTasks}
            />
          )}
        </div>

        <div
          id="tabpanel-stats"
          role="tabpanel"
          aria-labelledby="tab-stats"
          hidden={currentTab !== 'stats'}
        >
          {currentTab === 'stats' && (
            <Statistics
              stats={stats}
              dailyGoalSettings={dailyGoalSettings}
              onClearHistory={handleClearHistory}
            />
          )}
        </div>
      </div>
    </section>
  );
};
