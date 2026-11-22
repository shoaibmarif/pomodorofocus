'use client';

import React from 'react';
import { Target, CheckCircle2 } from 'lucide-react';
import { Task } from '../../types';

interface ActiveTaskBadgeProps {
  activeTask: Task | null;
  onSelectTasksTab: () => void;
  onToggleTaskComplete?: (taskId: string) => void;
}

export const ActiveTaskBadge: React.FC<ActiveTaskBadgeProps> = ({
  activeTask,
  onSelectTasksTab,
  onToggleTaskComplete,
}) => {
  if (!activeTask) {
    return (
      <button
        type="button"
        onClick={onSelectTasksTab}
        aria-label="Select or add a task to focus on"
        className="mt-6 inline-flex items-center gap-2 px-4 py-2.5 min-h-[44px] rounded-xl text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400 bg-slate-100/80 dark:bg-surface-850/60 hover:bg-slate-200/80 dark:hover:bg-surface-800 border border-slate-200/60 dark:border-surface-700/50 transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus"
      >
        <Target className="w-4 h-4 text-slate-400" />
        <span>Select or add a task to focus on</span>
      </button>
    );
  }

  return (
    <div className="mt-6 flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-white/90 dark:bg-surface-850/90 border border-slate-200/80 dark:border-surface-700/80 shadow-sm max-w-sm w-full transition-all">
      <div className="flex items-center gap-2.5 min-w-0 flex-1">
        <button
          type="button"
          onClick={() => onToggleTaskComplete?.(activeTask.id)}
          title="Mark task completed"
          aria-label={activeTask.completed ? 'Mark task as incomplete' : 'Mark task completed'}
          className="min-h-[36px] min-w-[36px] flex items-center justify-center text-slate-400 hover:text-emerald-500 transition-colors flex-shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-lg"
        >
          {activeTask.completed ? (
            <CheckCircle2 className="w-5 h-5 text-emerald-500 fill-emerald-500/20" />
          ) : (
            <div className="w-4 h-4 rounded-full border-2 border-slate-400 hover:border-emerald-500 transition-colors" />
          )}
        </button>

        <div className="min-w-0 flex-1">
          <p
            className={`text-xs sm:text-sm font-semibold truncate ${
              activeTask.completed
                ? 'line-through text-slate-400 dark:text-slate-500'
                : 'text-slate-800 dark:text-slate-100'
            }`}
          >
            {activeTask.title}
          </p>
          <p className="text-[10px] text-slate-500 dark:text-slate-400">
            {activeTask.actPomodoros} / {activeTask.estPomodoros} completed
          </p>
        </div>
      </div>

      <button
        type="button"
        onClick={onSelectTasksTab}
        aria-label="Switch active task in tasks tab"
        className="text-[11px] font-semibold text-focus hover:underline flex-shrink-0 px-2 py-1 min-h-[36px] flex items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-focus rounded-lg"
      >
        Switch
      </button>
    </div>
  );
};
