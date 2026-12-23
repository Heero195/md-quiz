"use client";

import React from "react";
import { Download, Play, Trash2, X } from "lucide-react";
import { QuizSet } from "@/types/quiz";
import { exportQuizToMarkdown } from "@/lib/md-parser";

interface HistoryDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  quizzes: QuizSet[];
  onSelectQuiz: (quiz: QuizSet) => void;
  onDeleteQuiz: (id: string) => void;
}

const MODE_LABELS: Record<QuizSet["mode"], string> = {
  structured: "Mẫu .md",
  "offline-notes": "Ghi chú Offline",
  ai: "AI Generated",
};

export function HistoryDrawer({
  isOpen,
  onClose,
  quizzes,
  onSelectQuiz,
  onDeleteQuiz,
}: HistoryDrawerProps) {
  if (!isOpen) return null;

  const handleDownloadMd = (quiz: QuizSet) => {
    const md = exportQuizToMarkdown(quiz.title, quiz.questions);
    const blob = new Blob([md], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${quiz.title
      .toLowerCase()
      .replace(/[^a-z0-9\u00C0-\u024F]+/gi, "-")
      .replace(/^-|-$/g, "") || "quiz"}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-sm">
      <div className="flex h-full w-full max-w-md flex-col border-l border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between border-b border-neutral-200 px-5 py-4 dark:border-neutral-800">
          <div>
            <h2 className="text-sm font-semibold">Bộ đề đã lưu</h2>
            <p className="text-xs text-neutral-500 dark:text-neutral-400">
              Lưu cục bộ trên trình duyệt của bạn
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1.5 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {quizzes.length === 0 ? (
            <div className="flex h-48 flex-col items-center justify-center rounded-xl border border-dashed border-neutral-200 text-center dark:border-neutral-800">
              <p className="text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Chưa có bộ đề nào được lưu
              </p>
              <p className="mt-1 text-[11px] text-neutral-400">
                Import file .md để tạo bộ đề đầu tiên
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {quizzes.map((quiz) => (
                <div
                  key={quiz.id}
                  className="rounded-xl border border-neutral-200 bg-neutral-50/50 p-3.5 transition-colors hover:border-neutral-300 dark:border-neutral-800 dark:bg-neutral-900/50 dark:hover:border-neutral-700"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="min-w-0">
                      <h3 className="truncate text-sm font-medium text-neutral-950 dark:text-white">
                        {quiz.title}
                      </h3>
                      <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-neutral-500 dark:text-neutral-400">
                        <span className="rounded border border-neutral-200 bg-white px-1.5 py-0.5 font-mono text-[10px] dark:border-neutral-700 dark:bg-neutral-950">
                          {MODE_LABELS[quiz.mode]}
                        </span>
                        <span>{quiz.questions.length} câu</span>
                        <span>•</span>
                        <span>
                          {new Date(quiz.createdAt).toLocaleDateString("vi-VN")}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-3 flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        onSelectQuiz(quiz);
                        onClose();
                      }}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-lg bg-neutral-950 px-3 py-1.5 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
                    >
                      <Play className="h-3 w-3 fill-current" />
                      Làm bài
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDownloadMd(quiz)}
                      title="Xuất ra file .md"
                      className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white p-1.5 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
                    >
                      <Download className="h-3.5 w-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onDeleteQuiz(quiz.id)}
                      title="Xoá bộ đề"
                      className="inline-flex items-center justify-center rounded-lg border border-neutral-200 bg-white p-1.5 text-neutral-500 hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-red-900/50 dark:hover:bg-red-950/40 dark:hover:text-red-400"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
