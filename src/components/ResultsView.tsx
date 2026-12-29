"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  Download,
  FilePlus2,
  RotateCcw,
  Trophy,
  XCircle,
} from "lucide-react";
import { QuizAttempt, QuizQuestion, QuizSet } from "@/types/quiz";
import { exportQuizToMarkdown } from "@/lib/md-parser";
import {
  getCorrectIndices,
  getSelectedIndices,
  isMultiSelectQuestion,
  isQuestionAnswered,
  isQuestionCorrect,
} from "@/lib/quiz-utils";
import { MarkdownText } from "@/components/MarkdownText";

interface ResultsViewProps {
  quiz: QuizSet;
  questions: QuizQuestion[];
  attempt: QuizAttempt;
  onRetry: () => void;
  onNewImport: () => void;
}

export function ResultsView({
  quiz,
  questions,
  attempt,
  onRetry,
  onNewImport,
}: ResultsViewProps) {
  const [filter, setFilter] = useState<"all" | "wrong" | "correct">("all");

  const percent =
    attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;

  const mins = Math.floor(attempt.elapsedSeconds / 60);
  const secs = attempt.elapsedSeconds % 60;
  const timeText = mins > 0 ? `${mins}p ${secs}s` : `${secs}s`;

  const handleDownloadMd = () => {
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

  const filtered = questions
    .map((q, idx) => ({ q, idx }))
    .filter(({ q }) => {
      const userAns = attempt.answers[q.id];
      const isRight = isQuestionCorrect(q, userAns);
      if (filter === "wrong") return !isRight;
      if (filter === "correct") return isRight;
      return true;
    });

  return (
    <div className="space-y-6">
      {/* Score Summary Card */}
      <div className="rounded-xl border border-neutral-200 bg-white p-6 shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-center">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-neutral-200 bg-neutral-50 px-2.5 py-0.5 text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              <Trophy className="h-3.5 w-3.5 text-amber-500" />
              Hoàn thành bài kiểm tra
            </div>
            <h1 className="text-xl font-semibold text-neutral-950 sm:text-2xl dark:text-white">
              {quiz.title}
            </h1>
            <p className="text-sm text-neutral-500 dark:text-neutral-400">
              Thời gian làm bài: <span className="font-mono">{timeText}</span>{" "}
              • Đúng{" "}
              <span className="font-mono font-semibold text-neutral-950 dark:text-white">
                {attempt.score}/{attempt.total}
              </span>{" "}
              câu
            </p>
          </div>

          <div className="flex items-center gap-4">
            <div className="flex h-20 w-20 flex-col items-center justify-center rounded-2xl border border-neutral-200 bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900">
              <span className="font-mono text-2xl font-bold text-neutral-950 dark:text-white">
                {percent}%
              </span>
              <span className="text-[10px] uppercase tracking-wider text-neutral-500">
                Điểm số
              </span>
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-neutral-200 pt-4 dark:border-neutral-800">
          <button
            type="button"
            onClick={onRetry}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-neutral-950 px-4 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            Làm lại bộ đề này
          </button>
          <button
            type="button"
            onClick={handleDownloadMd}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất file .md
          </button>
          <button
            type="button"
            onClick={onNewImport}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <FilePlus2 className="h-3.5 w-3.5" />
            Import file .md mới
          </button>
        </div>
      </div>

      {/* Filter Bar */}
      <div className="flex items-center justify-between">
        <h2 className="text-sm font-semibold text-neutral-950 dark:text-white">
          Chi tiết từng câu
        </h2>
        <div className="inline-flex rounded-lg border border-neutral-200 bg-white p-0.5 dark:border-neutral-800 dark:bg-neutral-950">
          {(
            [
              { id: "all", label: `Tất cả (${questions.length})` },
              {
                id: "wrong",
                label: `Làm sai (${attempt.total - attempt.score})`,
              },
              { id: "correct", label: `Làm đúng (${attempt.score})` },
            ] as const
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setFilter(tab.id)}
              className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
                filter === tab.id
                  ? "bg-neutral-950 text-white dark:bg-white dark:text-black"
                  : "text-neutral-600 hover:text-neutral-950 dark:text-neutral-400 dark:hover:text-white"
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Review List */}
      <div className="space-y-4">
        {filtered.map(({ q, idx }) => {
          const userAns = attempt.answers[q.id];
          const answered = isQuestionAnswered(userAns);
          const isRight = isQuestionCorrect(q, userAns);
          const isMulti = isMultiSelectQuestion(q);
          const correctIndices = getCorrectIndices(q);
          const selectedIndices = getSelectedIndices(userAns);

          return (
            <div
              key={q.id}
              className="rounded-xl border border-neutral-200 bg-white p-5 dark:border-neutral-800 dark:bg-neutral-950"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-mono text-xs text-neutral-500">
                    Câu {idx + 1}
                  </span>
                  {isMulti && (
                    <span className="rounded border border-amber-300 bg-amber-50 px-1.5 py-0.5 font-mono text-[10px] font-medium text-amber-800 dark:border-amber-700/60 dark:bg-amber-950/40 dark:text-amber-300">
                      Chọn {correctIndices.length} đáp án
                    </span>
                  )}
                </div>
                {isRight ? (
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    Chính xác
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700 dark:bg-red-950/50 dark:text-red-300">
                    <XCircle className="h-3.5 w-3.5" />
                    {!answered ? "Chưa trả lời" : "Chưa đúng"}
                  </span>
                )}
              </div>

              <MarkdownText
                text={q.question}
                className="text-sm font-medium text-neutral-950 dark:text-white"
              />

              <div className="mt-4 space-y-2">
                {q.options.map((opt, optIdx) => {
                  const letter = String.fromCharCode(65 + optIdx);
                  const isCorrectOpt = correctIndices.includes(optIdx);
                  const isUserOpt = selectedIndices.includes(optIdx);

                  let cls =
                    "border-neutral-200 bg-neutral-50/40 text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900/30 dark:text-neutral-300";
                  if (isCorrectOpt) {
                    cls =
                      "border-emerald-500 bg-emerald-50/70 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-100";
                  } else if (isUserOpt && !isCorrectOpt) {
                    cls =
                      "border-red-500 bg-red-50/70 text-red-950 dark:border-red-600 dark:bg-red-950/30 dark:text-red-100";
                  }

                  return (
                    <div
                      key={optIdx}
                      className={`flex items-start gap-2.5 rounded-lg border p-2.5 text-xs ${cls}`}
                    >
                      <span className="font-mono font-semibold">{letter}.</span>
                      <div className="flex-1">
                        <MarkdownText text={opt} />
                      </div>
                      {isCorrectOpt && (
                        <span className="font-mono text-[10px] font-semibold uppercase text-emerald-700 dark:text-emerald-300">
                          {isMulti && !isUserOpt ? "Bỏ sót" : "Đáp án đúng"}
                        </span>
                      )}
                      {isUserOpt && !isCorrectOpt && (
                        <span className="font-mono text-[10px] font-semibold uppercase text-red-700 dark:text-red-300">
                          Bạn chọn
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>

              {q.explanation && (
                <div className="mt-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
                  <span className="font-semibold text-neutral-950 dark:text-white">
                    Giải thích:{" "}
                  </span>
                  {q.explanation}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
