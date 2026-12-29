"use client";

import React, { useRef, useState } from "react";
import {
  AlertCircle,
  BookOpen,
  FileCode2,
  FileText,
  HelpCircle,
  Loader2,
  Sparkles,
  Upload,
  Wand2,
} from "lucide-react";
import { GenerationMode, QuizDifficulty } from "@/types/quiz";
import { SAMPLE_NOTES_MD, SAMPLE_QUIZ_MD } from "@/lib/samples";

interface ImportViewProps {
  markdown: string;
  fileName: string;
  mode: GenerationMode;
  aiCount: number;
  aiDifficulty: QuizDifficulty;
  aiLanguage: "auto" | "vi" | "en";
  isGenerating: boolean;
  error: string | null;
  warnings: string[];
  hasAIConfigured: boolean;
  onMarkdownChange: (content: string, fileName?: string) => void;
  onModeChange: (mode: GenerationMode) => void;
  onAiCountChange: (count: number) => void;
  onAiDifficultyChange: (diff: QuizDifficulty) => void;
  onAiLanguageChange: (lang: "auto" | "vi" | "en") => void;
  onGenerate: () => void;
  onOpenSettings: () => void;
}

const MODES: Array<{
  id: GenerationMode;
  title: string;
  subtitle: string;
  badge: string;
  icon: React.ComponentType<{ className?: string }>;
}> = [
  {
    id: "structured",
    title: "Theo mẫu Markdown",
    subtitle: "Parse file .md có sẵn câu hỏi (- [x] hoặc A. B. C. D.)",
    badge: "Offline • Miễn phí",
    icon: FileCode2,
  },
  {
    id: "ai",
    title: "AI Tạo câu hỏi",
    subtitle: "Import tài liệu .md bất kỳ để AI tự sinh trắc nghiệm",
    badge: "Gemini / OpenAI",
    icon: Sparkles,
  },
  {
    id: "offline-notes",
    title: "Tách nhanh từ ghi chú",
    subtitle: "Tự tạo câu hỏi từ ghi chú dạng **Khái niệm**: Định nghĩa",
    badge: "Offline • Miễn phí",
    icon: Wand2,
  },
];

export function ImportView({
  markdown,
  fileName,
  mode,
  aiCount,
  aiDifficulty,
  aiLanguage,
  isGenerating,
  error,
  warnings,
  hasAIConfigured,
  onMarkdownChange,
  onModeChange,
  onAiCountChange,
  onAiDifficultyChange,
  onAiLanguageChange,
  onGenerate,
  onOpenSettings,
}: ImportViewProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [showSyntaxHelp, setShowSyntaxHelp] = useState(false);

  const handleFile = async (file: File) => {
    const text = await file.text();
    onMarkdownChange(text, file.name);
  };

  const handleDrop = async (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) {
      await handleFile(file);
    }
  };

  const lineCount = markdown ? markdown.split(/\r?\n/).length : 0;
  const charCount = markdown.length;

  return (
    <div className="space-y-6">
      {/* Hero */}
      <div className="space-y-2">
        <div className="inline-flex items-center gap-2 rounded-full border border-neutral-200 bg-white px-3 py-1 text-xs font-medium text-neutral-600 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-400">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Sẵn sàng trên Next.js &amp; Vercel
        </div>
        <h1 className="text-2xl font-semibold tracking-tight text-neutral-950 sm:text-3xl dark:text-white">
          Import file Markdown, tạo bài thi trắc nghiệm
        </h1>
        <p className="max-w-2xl text-sm text-neutral-600 dark:text-neutral-400">
          Kéo thả file <code className="font-mono text-xs">.md</code> của bạn vào
          đây để chuyển thành giao diện làm bài trắc nghiệm tương tác, chấm điểm
          tức thì và xuất ngược ra Markdown.
        </p>
      </div>

      {/* Mode selector */}
      <div className="grid gap-3 sm:grid-cols-3">
        {MODES.map((item) => {
          const Icon = item.icon;
          const active = mode === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onModeChange(item.id)}
              className={`group flex flex-col justify-between rounded-xl border p-4 text-left transition-all ${
                active
                  ? "border-neutral-950 bg-white shadow-sm ring-1 ring-neutral-950 dark:border-white dark:bg-neutral-950 dark:ring-white"
                  : "border-neutral-200 bg-white/70 hover:border-neutral-300 hover:bg-white dark:border-neutral-800 dark:bg-neutral-950/60 dark:hover:border-neutral-700"
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <Icon
                    className={`h-4 w-4 ${
                      active
                        ? "text-neutral-950 dark:text-white"
                        : "text-neutral-500 dark:text-neutral-400"
                    }`}
                  />
                  <span className="rounded-md border border-neutral-200 bg-neutral-50 px-1.5 py-0.5 font-mono text-[10px] text-neutral-600 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-400">
                    {item.badge}
                  </span>
                </div>
                <div className="mt-3 text-sm font-medium text-neutral-950 dark:text-white">
                  {item.title}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-neutral-500 dark:text-neutral-400">
                  {item.subtitle}
                </p>
              </div>
            </button>
          );
        })}
      </div>

      {/* Upload + Editor Card */}
      <div className="overflow-hidden rounded-xl border border-neutral-200 bg-white shadow-sm dark:border-neutral-800 dark:bg-neutral-950">
        {/* Dropzone */}
        <div
          onDragOver={(e) => {
            e.preventDefault();
            setIsDragging(true);
          }}
          onDragLeave={() => setIsDragging(false)}
          onDrop={handleDrop}
          className={`border-b border-neutral-200 p-5 transition-colors dark:border-neutral-800 ${
            isDragging
              ? "bg-neutral-100 dark:bg-neutral-900"
              : "bg-neutral-50/60 dark:bg-neutral-900/30"
          }`}
        >
          <input
            ref={fileInputRef}
            type="file"
            accept=".md,.markdown,.txt"
            className="hidden"
            onChange={async (e) => {
              const f = e.target.files?.[0];
              if (f) await handleFile(f);
              e.target.value = "";
            }}
          />

          <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div className="flex items-center gap-3.5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-neutral-200 bg-white text-neutral-700 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300">
                <Upload className="h-4 w-4" />
              </div>
              <div>
                <p className="text-sm font-medium text-neutral-950 dark:text-white">
                  {fileName ? (
                    <span className="font-mono text-xs">{fileName}</span>
                  ) : (
                    "Kéo thả file .md vào đây hoặc chọn từ máy"
                  )}
                </p>
                <p className="text-xs text-neutral-500 dark:text-neutral-400">
                  Hỗ trợ <code className="font-mono">.md</code>,{" "}
                  <code className="font-mono">.markdown</code>,{" "}
                  <code className="font-mono">.txt</code> hoặc dán trực tiếp bên
                  dưới
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  onModeChange("structured");
                  onMarkdownChange(SAMPLE_QUIZ_MD, "sample-quiz.md");
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                <BookOpen className="h-3.5 w-3.5" />
                Nạp đề mẫu
              </button>
              <button
                type="button"
                onClick={() => {
                  onModeChange("offline-notes");
                  onMarkdownChange(SAMPLE_NOTES_MD, "sample-notes.md");
                }}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg border border-neutral-200 bg-white px-2.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:bg-neutral-950 dark:text-neutral-300 dark:hover:bg-neutral-900"
              >
                <FileText className="h-3.5 w-3.5" />
                Nạp ghi chú mẫu
              </button>
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex h-8 items-center gap-1.5 rounded-lg bg-neutral-950 px-3 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
              >
                <Upload className="h-3.5 w-3.5" />
                Chọn file .md
              </button>
            </div>
          </div>
        </div>

        {/* Markdown Textarea */}
        <div className="p-4">
          <div className="mb-2 flex items-center justify-between">
            <span className="font-mono text-[11px] text-neutral-500 dark:text-neutral-400">
              MARKDOWN INPUT • {lineCount} dòng • {charCount.toLocaleString()}{" "}
              ký tự
            </span>
            <button
              type="button"
              onClick={() => setShowSyntaxHelp((s) => !s)}
              className="inline-flex items-center gap-1 text-xs text-neutral-500 hover:text-neutral-900 dark:text-neutral-400 dark:hover:text-white"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {showSyntaxHelp ? "Ẩn hướng dẫn cú pháp" : "Xem cú pháp hỗ trợ"}
            </button>
          </div>

          {showSyntaxHelp && (
            <div className="mb-3 rounded-lg border border-neutral-200 bg-neutral-50 p-3 text-xs text-neutral-700 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300">
              <p className="font-medium text-neutral-950 dark:text-white">
                Cú pháp hỗ trợ cho chế độ &ldquo;Theo mẫu Markdown&rdquo;:
              </p>
              <pre className="mt-2 overflow-x-auto rounded bg-neutral-950 p-2.5 font-mono text-[11px] text-neutral-100">
{`## Câu 1: Thủ đô của Việt Nam là gì? (1 đáp án)
- [ ] TP. Hồ Chí Minh
- [x] Hà Nội
- [ ] Đà Nẵng
> Giải thích: Hà Nội là thủ đô của Việt Nam.

## Câu 2: Chọn các số nguyên tố (nhiều đáp án)
- A. 2
- B. 4
- C. 5
Đáp án: A, C`}
              </pre>
            </div>
          )}

          <textarea
            value={markdown}
            onChange={(e) => onMarkdownChange(e.target.value)}
            rows={11}
            placeholder="Dán nội dung file .md vào đây hoặc chọn file ở trên..."
            className="w-full resize-y rounded-lg border border-neutral-200 bg-neutral-50/50 p-3 font-mono text-xs leading-relaxed text-neutral-900 outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-neutral-900/50 dark:text-neutral-100 dark:focus:border-neutral-400"
          />
        </div>

        {/* AI Options Bar */}
        {mode === "ai" && (
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-neutral-200 bg-neutral-50/60 px-4 py-3 dark:border-neutral-800 dark:bg-neutral-900/30">
            <div className="flex flex-wrap items-center gap-3">
              <label className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <span>Số câu:</span>
                <select
                  value={aiCount}
                  onChange={(e) => onAiCountChange(Number(e.target.value))}
                  className="rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs font-medium text-neutral-900 outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                >
                  {[5, 10, 15, 20].map((n) => (
                    <option key={n} value={n}>
                      {n} câu
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <span>Độ khó:</span>
                <select
                  value={aiDifficulty}
                  onChange={(e) =>
                    onAiDifficultyChange(e.target.value as QuizDifficulty)
                  }
                  className="rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs font-medium text-neutral-900 outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                >
                  <option value="easy">Dễ</option>
                  <option value="medium">Trung bình</option>
                  <option value="hard">Khó</option>
                </select>
              </label>

              <label className="flex items-center gap-2 text-xs text-neutral-600 dark:text-neutral-400">
                <span>Ngôn ngữ:</span>
                <select
                  value={aiLanguage}
                  onChange={(e) =>
                    onAiLanguageChange(
                      e.target.value as "auto" | "vi" | "en"
                    )
                  }
                  className="rounded-md border border-neutral-200 bg-white px-2 py-1 text-xs font-medium text-neutral-900 outline-none dark:border-neutral-700 dark:bg-neutral-950 dark:text-white"
                >
                  <option value="auto">Tự động theo file</option>
                  <option value="vi">Tiếng Việt</option>
                  <option value="en">English</option>
                </select>
              </label>
            </div>

            {!hasAIConfigured && (
              <button
                type="button"
                onClick={onOpenSettings}
                className="text-xs font-medium text-amber-600 underline underline-offset-4 hover:text-amber-700 dark:text-amber-400"
              >
                Chưa có API Key → Nhập key ngay
              </button>
            )}
          </div>
        )}

        {/* Footer Action */}
        <div className="flex flex-col justify-between gap-3 border-t border-neutral-200 px-4 py-3.5 sm:flex-row sm:items-center dark:border-neutral-800">
          <div className="text-xs text-neutral-500 dark:text-neutral-400">
            {mode === "ai"
              ? "AI sẽ phân tích nội dung và trả về bộ câu hỏi kèm giải thích."
              : mode === "offline-notes"
                ? "Tự động ghép cặp khái niệm và tạo đáp án nhiễu ngay trên trình duyệt."
                : "Tách câu hỏi trực tiếp từ cú pháp Markdown, không gửi dữ liệu ra ngoài."}
          </div>

          <button
            type="button"
            disabled={isGenerating || !markdown.trim()}
            onClick={onGenerate}
            className="inline-flex h-9 shrink-0 items-center justify-center gap-2 rounded-lg bg-neutral-950 px-4 text-xs font-medium text-white transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40 dark:bg-white dark:text-black"
          >
            {isGenerating ? (
              <>
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
                Đang tạo câu hỏi...
              </>
            ) : (
              <>
                {mode === "ai" ? (
                  <Sparkles className="h-3.5 w-3.5" />
                ) : (
                  <FileCode2 className="h-3.5 w-3.5" />
                )}
                Tạo bài trắc nghiệm
              </>
            )}
          </button>
        </div>
      </div>

      {/* Error / Warnings */}
      {error && (
        <div className="flex items-start gap-2.5 rounded-xl border border-red-200 bg-red-50 p-3.5 text-xs text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300">
          <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="space-y-1">
            <p className="font-medium">{error}</p>
          </div>
        </div>
      )}

      {warnings.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-3.5 text-xs text-amber-800 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-300">
          <p className="font-medium">Lưu ý khi đọc file:</p>
          <ul className="mt-1 list-disc space-y-0.5 pl-4">
            {warnings.map((w, idx) => (
              <li key={idx}>{w}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
