"use client";

import React from "react";
import { History, Moon, Settings, Sun, Triangle } from "lucide-react";

interface NavbarProps {
  darkMode: boolean;
  onToggleDark: () => void;
  onOpenHistory: () => void;
  onOpenSettings: () => void;
  onGoHome: () => void;
  historyCount: number;
  hasAIConfigured: boolean;
  activeStepLabel?: string;
}

export function Navbar({
  darkMode,
  onToggleDark,
  onOpenHistory,
  onOpenSettings,
  onGoHome,
  historyCount,
  hasAIConfigured,
  activeStepLabel,
}: NavbarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-neutral-200/80 bg-white/80 backdrop-blur-md dark:border-neutral-800/80 dark:bg-black/80">
      <div className="mx-auto flex h-14 max-w-5xl items-center justify-between px-4 sm:px-6">
        <div className="flex items-center gap-2.5 text-sm">
          <button
            type="button"
            onClick={onGoHome}
            className="flex items-center gap-2 font-semibold tracking-tight text-neutral-950 transition-opacity hover:opacity-80 dark:text-white"
          >
            <span className="flex h-6 w-6 items-center justify-center rounded-md bg-neutral-950 text-white dark:bg-white dark:text-black">
              <Triangle className="h-3.5 w-3.5 fill-current" />
            </span>
            <span>MDQuiz</span>
          </button>

          <span className="text-neutral-300 dark:text-neutral-700">/</span>

          <span className="hidden font-mono text-xs text-neutral-500 sm:inline dark:text-neutral-400">
            {activeStepLabel || "import-markdown"}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenHistory}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <History className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Bộ đề đã lưu</span>
            {historyCount > 0 && (
              <span className="rounded-full bg-neutral-100 px-1.5 py-0.5 font-mono text-[10px] text-neutral-700 dark:bg-neutral-800 dark:text-neutral-300">
                {historyCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenSettings}
            className="inline-flex h-8 items-center gap-1.5 rounded-md border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <Settings className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">Cài đặt AI</span>
            <span
              className={`h-1.5 w-1.5 rounded-full ${
                hasAIConfigured ? "bg-emerald-500" : "bg-neutral-400"
              }`}
              title={
                hasAIConfigured ? "AI Key đã sẵn sàng" : "Chưa cấu hình AI Key"
              }
            />
          </button>

          <button
            type="button"
            onClick={onToggleDark}
            aria-label="Đổi giao diện Sáng/Tối"
            className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-neutral-200 bg-white text-neutral-700 transition-colors hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            {darkMode ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
