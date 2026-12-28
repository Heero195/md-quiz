"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpDown,
  CheckCircle2,
  Clock,
  Download,
  Flag,
  Shuffle,
  XCircle,
  Zap,
} from "lucide-react";
import { QuizAttempt, QuizQuestion, QuizSet } from "@/types/quiz";
import { exportQuizToMarkdown } from "@/lib/md-parser";
import { MarkdownText } from "@/components/MarkdownText";

interface QuizPlayerProps {
  quiz: QuizSet;
  onBack: () => void;
  onComplete: (attempt: QuizAttempt, activeQuestions: QuizQuestion[]) => void;
}

function formatTimer(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function hashString(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

function fisherYates<T>(items: T[], rand: () => number): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function applyShuffle(
  questions: QuizQuestion[],
  questionSeed: number | null,
  optionSeed: number | null
): QuizQuestion[] {
  const ordered =
    questionSeed !== null
      ? fisherYates(questions, mulberry32(questionSeed))
      : questions;

  if (optionSeed === null) {
    return ordered;
  }

  return ordered.map((q) => {
    const rand = mulberry32((optionSeed ^ hashString(q.id)) >>> 0);
    const indexed = q.options.map((text, idx) => ({
      text,
      isCorrect: idx === q.correctIndex,
    }));
    const shuffledOpts = fisherYates(indexed, rand);
    return {
      ...q,
      options: shuffledOpts.map((o) => o.text),
      correctIndex: shuffledOpts.findIndex((o) => o.isCorrect),
    };
  });
}

export function QuizPlayer({ quiz, onBack, onComplete }: QuizPlayerProps) {
  const [questionSeed, setQuestionSeed] = useState<number | null>(null);
  const [optionSeed, setOptionSeed] = useState<number | null>(null);
  const [instantFeedback, setInstantFeedback] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [elapsedSeconds, setElapsedSeconds] = useState(0);

  const shuffleQuestions = questionSeed !== null;
  const shuffleOptions = optionSeed !== null;

  const activeQuestions = useMemo(() => {
    return applyShuffle(quiz.questions, questionSeed, optionSeed);
  }, [quiz.questions, questionSeed, optionSeed]);

  useEffect(() => {
    const timer = setInterval(() => {
      setElapsedSeconds((s) => s + 1);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const currentQuestion = activeQuestions[currentIndex];
  const answeredCount = Object.keys(answers).length;
  const total = activeQuestions.length;
  const progress = Math.round(((currentIndex + 1) / total) * 100);

  const selectedOption = currentQuestion
    ? answers[currentQuestion.id]
    : undefined;
  const hasAnsweredCurrent = selectedOption !== undefined;

  const handleSelectOption = (optIndex: number) => {
    if (!currentQuestion) return;
    if (instantFeedback && hasAnsweredCurrent) return;
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: optIndex }));
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return;
      }
      if (e.key === "ArrowRight") {
        setCurrentIndex((i) => Math.min(i + 1, total - 1));
      } else if (e.key === "ArrowLeft") {
        setCurrentIndex((i) => Math.max(i - 1, 0));
      } else if (/^[1-6]$/.test(e.key)) {
        const idx = Number(e.key) - 1;
        if (currentQuestion && idx < currentQuestion.options.length) {
          if (!(instantFeedback && answers[currentQuestion.id] !== undefined)) {
            setAnswers((prev) => ({ ...prev, [currentQuestion.id]: idx }));
          }
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [answers, currentQuestion, instantFeedback, total]);

  const handleFinish = () => {
    const score = activeQuestions.reduce((acc, q) => {
      return acc + (answers[q.id] === q.correctIndex ? 1 : 0);
    }, 0);

    onComplete(
      {
        quizId: quiz.id,
        answers,
        elapsedSeconds,
        completedAt: new Date().toISOString(),
        score,
        total,
      },
      activeQuestions
    );
  };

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

  if (!currentQuestion) return null;

  return (
    <div className="space-y-5">
      {/* Top Bar */}
      <div className="flex flex-col justify-between gap-3 rounded-xl border border-neutral-200 bg-white p-4 sm:flex-row sm:items-center dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onBack}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-neutral-200 text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
            title="Quay lại Import"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <div>
            <h1 className="text-sm font-semibold text-neutral-950 sm:text-base dark:text-white">
              {quiz.title}
            </h1>
            <p className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              Đã trả lời {answeredCount}/{total} câu
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-neutral-50 px-2.5 font-mono text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            <Clock className="h-3.5 w-3.5" />
            {formatTimer(elapsedSeconds)}
          </div>

          <button
            type="button"
            onClick={() => setInstantFeedback((v) => !v)}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              instantFeedback
                ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
            title="Bật để xem đúng/sai ngay sau khi chọn"
          >
            <Zap className="h-3.5 w-3.5" />
            Chấm ngay
          </button>

          <button
            type="button"
            onClick={() => {
              setQuestionSeed((prev) => (prev === null ? Date.now() : null));
              setAnswers({});
              setCurrentIndex(0);
            }}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              shuffleQuestions
                ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
            title="Đảo thứ tự câu hỏi (sẽ reset lượt làm hiện tại)"
          >
            <ArrowUpDown className="h-3.5 w-3.5" />
            Trộn câu hỏi
          </button>

          <button
            type="button"
            onClick={() => {
              setOptionSeed((prev) => (prev === null ? Date.now() : null));
              setAnswers({});
              setCurrentIndex(0);
            }}
            className={`inline-flex h-8 items-center gap-1.5 rounded-lg border px-2.5 text-xs font-medium transition-colors ${
              shuffleOptions
                ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300"
            }`}
            title="Đảo thứ tự đáp án A/B/C/D của từng câu (sẽ reset lượt làm hiện tại)"
          >
            <Shuffle className="h-3.5 w-3.5" />
            Trộn đáp án
          </button>

          <button
            type="button"
            onClick={handleDownloadMd}
            className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
            title="Tải xuống bộ câu hỏi dạng .md"
          >
            <Download className="h-3.5 w-3.5" />
            Xuất .md
          </button>
        </div>
      </div>

      {/* Progress & Question Pills */}
      <div className="space-y-3">
        <div className="h-1.5 w-full overflow-hidden rounded-full bg-neutral-200 dark:bg-neutral-800">
          <div
            className="h-full rounded-full bg-neutral-950 transition-all duration-300 dark:bg-white"
            style={{ width: `${progress}%` }}
          />
        </div>

        <div className="flex flex-wrap gap-1.5">
          {activeQuestions.map((q, idx) => {
            const ans = answers[q.id];
            const isCurrent = idx === currentIndex;
            let pillStyle =
              "border-neutral-200 bg-white text-neutral-600 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400";

            if (ans !== undefined) {
              if (instantFeedback) {
                pillStyle =
                  ans === q.correctIndex
                    ? "border-emerald-500/50 bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
                    : "border-red-500/50 bg-red-50 text-red-700 dark:bg-red-950/50 dark:text-red-300";
              } else {
                pillStyle =
                  "border-neutral-950 bg-neutral-900 text-white dark:border-neutral-200 dark:bg-neutral-200 dark:text-black";
              }
            }

            return (
              <button
                key={q.id}
                type="button"
                onClick={() => setCurrentIndex(idx)}
                className={`h-7 min-w-[28px] rounded-md border px-2 font-mono text-xs transition-all ${pillStyle} ${
                  isCurrent
                    ? "ring-2 ring-neutral-950 ring-offset-1 dark:ring-white dark:ring-offset-black"
                    : ""
                }`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Question Card */}
      <div className="rounded-xl border border-neutral-200 bg-white p-5 shadow-sm sm:p-6 dark:border-neutral-800 dark:bg-neutral-950">
        <div className="mb-4 flex items-center justify-between">
          <span className="rounded-md border border-neutral-200 bg-neutral-50 px-2 py-0.5 font-mono text-xs font-medium text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
            Câu {currentIndex + 1} / {total}
          </span>
          <span className="hidden font-mono text-[11px] text-neutral-400 sm:inline">
            Phím tắt: 1-{currentQuestion.options.length} để chọn • ←/→ để chuyển
          </span>
        </div>

        <MarkdownText
          text={currentQuestion.question}
          className="text-base font-medium text-neutral-950 sm:text-lg dark:text-white"
        />

        <div className="mt-6 space-y-2.5">
          {currentQuestion.options.map((opt, idx) => {
            const letter = String.fromCharCode(65 + idx);
            const isSelected = selectedOption === idx;
            const isCorrect = idx === currentQuestion.correctIndex;
            const showResult = instantFeedback && hasAnsweredCurrent;

            let optionClasses =
              "border-neutral-200 bg-white hover:border-neutral-400 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-950 dark:hover:border-neutral-600 dark:hover:bg-neutral-900";

            if (showResult) {
              if (isCorrect) {
                optionClasses =
                  "border-emerald-500 bg-emerald-50/70 text-emerald-950 dark:border-emerald-600 dark:bg-emerald-950/30 dark:text-emerald-100";
              } else if (isSelected && !isCorrect) {
                optionClasses =
                  "border-red-500 bg-red-50/70 text-red-950 dark:border-red-600 dark:bg-red-950/30 dark:text-red-100";
              } else {
                optionClasses =
                  "border-neutral-200 bg-white opacity-60 dark:border-neutral-800 dark:bg-neutral-950";
              }
            } else if (isSelected) {
              optionClasses =
                "border-neutral-950 bg-neutral-50 ring-1 ring-neutral-950 dark:border-white dark:bg-neutral-900 dark:ring-white";
            }

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleSelectOption(idx)}
                className={`flex w-full items-start gap-3 rounded-xl border p-3.5 text-left transition-all ${optionClasses}`}
              >
                <span
                  className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border font-mono text-xs font-medium ${
                    showResult && isCorrect
                      ? "border-emerald-600 bg-emerald-600 text-white"
                      : showResult && isSelected && !isCorrect
                        ? "border-red-600 bg-red-600 text-white"
                        : isSelected
                          ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                          : "border-neutral-200 bg-neutral-50 text-neutral-700 dark:border-neutral-700 dark:bg-neutral-900 dark:text-neutral-300"
                  }`}
                >
                  {letter}
                </span>
                <div className="flex-1 text-sm leading-relaxed">
                  <MarkdownText text={opt} />
                </div>
                {showResult && isCorrect && (
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
                )}
                {showResult && isSelected && !isCorrect && (
                  <XCircle className="mt-0.5 h-4 w-4 shrink-0 text-red-600 dark:text-red-400" />
                )}
              </button>
            );
          })}
        </div>

        {/* Instant Explanation */}
        {instantFeedback &&
          hasAnsweredCurrent &&
          currentQuestion.explanation && (
            <div className="mt-4 rounded-xl border border-neutral-200 bg-neutral-50 p-3.5 text-xs leading-relaxed text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              <span className="font-semibold text-neutral-950 dark:text-white">
                Giải thích:{" "}
              </span>
              {currentQuestion.explanation}
            </div>
          )}

        {/* Footer Controls */}
        <div className="mt-6 flex items-center justify-between border-t border-neutral-200 pt-4 dark:border-neutral-800">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => setCurrentIndex((i) => Math.max(i - 1, 0))}
            className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 hover:bg-neutral-100 disabled:opacity-40 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Câu trước
          </button>

          <div className="flex items-center gap-2">
            {currentIndex < total - 1 ? (
              <button
                type="button"
                onClick={() =>
                  setCurrentIndex((i) => Math.min(i + 1, total - 1))
                }
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-neutral-950 px-4 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
              >
                Câu tiếp theo
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            ) : (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-emerald-600 px-4 text-xs font-medium text-white hover:bg-emerald-700"
              >
                <Flag className="h-3.5 w-3.5" />
                Nộp bài &amp; Xem điểm
              </button>
            )}

            {currentIndex < total - 1 && (
              <button
                type="button"
                onClick={handleFinish}
                className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-3 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                Nộp bài
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
