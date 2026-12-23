"use client";

import React, { useEffect, useState } from "react";
import {
  AISettings,
  GenerationMode,
  QuizAttempt,
  QuizDifficulty,
  QuizQuestion,
  QuizSet,
} from "@/types/quiz";
import {
  generateOfflineQuizFromNotes,
  parseMarkdownQuiz,
} from "@/lib/md-parser";
import { Navbar } from "@/components/Navbar";
import { ImportView } from "@/components/ImportView";
import { QuizPlayer } from "@/components/QuizPlayer";
import { ResultsView } from "@/components/ResultsView";
import { HistoryDrawer } from "@/components/HistoryDrawer";
import { SettingsModal } from "@/components/SettingsModal";

const HISTORY_KEY = "mdquiz:history:v1";
const SETTINGS_KEY = "mdquiz:ai-settings:v1";
const THEME_KEY = "mdquiz:theme:v1";

const DEFAULT_AI_SETTINGS: AISettings = {
  provider: "gemini",
  apiKey: "",
  model: "gemini-2.5-flash",
  baseUrl: "https://api.openai.com/v1",
};

type ViewStage = "import" | "quiz" | "results";

export default function HomePage() {
  const [darkMode, setDarkMode] = useState(false);
  const [stage, setStage] = useState<ViewStage>("import");

  const [markdown, setMarkdown] = useState("");
  const [fileName, setFileName] = useState("");
  const [mode, setMode] = useState<GenerationMode>("structured");

  const [aiCount, setAiCount] = useState(5);
  const [aiDifficulty, setAiDifficulty] = useState<QuizDifficulty>("medium");
  const [aiLanguage, setAiLanguage] = useState<"auto" | "vi" | "en">("auto");
  const [aiSettings, setAiSettings] = useState<AISettings>(DEFAULT_AI_SETTINGS);
  const [serverStatus, setServerStatus] = useState({
    hasServerGeminiKey: false,
    hasServerOpenAIKey: false,
  });

  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [warnings, setWarnings] = useState<string[]>([]);

  const [activeQuiz, setActiveQuiz] = useState<QuizSet | null>(null);
  const [playedQuestions, setPlayedQuestions] = useState<QuizQuestion[]>([]);
  const [lastAttempt, setLastAttempt] = useState<QuizAttempt | null>(null);
  const [quizSessionKey, setQuizSessionKey] = useState(0);

  const [history, setHistory] = useState<QuizSet[]>([]);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  useEffect(() => {
    try {
      const savedTheme = localStorage.getItem(THEME_KEY);
      const prefersDark =
        savedTheme === "dark" ||
        (!savedTheme &&
          window.matchMedia("(prefers-color-scheme: dark)").matches);
      setDarkMode(prefersDark);
      document.documentElement.classList.toggle("dark", prefersDark);

      const savedHistory = localStorage.getItem(HISTORY_KEY);
      if (savedHistory) {
        setHistory(JSON.parse(savedHistory) as QuizSet[]);
      }

      const savedSettings = localStorage.getItem(SETTINGS_KEY);
      if (savedSettings) {
        setAiSettings({
          ...DEFAULT_AI_SETTINGS,
          ...(JSON.parse(savedSettings) as Partial<AISettings>),
        });
      }
    } catch {
      // Ignore storage parsing errors
    }

    fetch("/api/generate")
      .then((r) => r.json())
      .then((data) => {
        if (typeof data?.hasServerGeminiKey === "boolean") {
          setServerStatus({
            hasServerGeminiKey: data.hasServerGeminiKey,
            hasServerOpenAIKey: Boolean(data.hasServerOpenAIKey),
          });
        }
      })
      .catch(() => {});
  }, []);

  const toggleDarkMode = () => {
    setDarkMode((prev) => {
      const next = !prev;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem(THEME_KEY, next ? "dark" : "light");
      return next;
    });
  };

  const saveHistory = (next: QuizSet[]) => {
    setHistory(next);
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(next.slice(0, 20)));
    } catch {
      // Ignore quota errors
    }
  };

  const handleSaveSettings = (next: AISettings) => {
    setAiSettings(next);
    try {
      localStorage.setItem(SETTINGS_KEY, JSON.stringify(next));
    } catch {
      // Ignore
    }
  };

  const hasAIConfigured = Boolean(
    aiSettings.apiKey.trim() ||
      (aiSettings.provider === "gemini"
        ? serverStatus.hasServerGeminiKey
        : serverStatus.hasServerOpenAIKey)
  );

  const launchQuiz = (quiz: QuizSet) => {
    setActiveQuiz(quiz);
    setPlayedQuestions(quiz.questions);
    setLastAttempt(null);
    setQuizSessionKey((k) => k + 1);
    setStage("quiz");
  };

  const handleGenerate = async () => {
    setError(null);
    setWarnings([]);

    if (!markdown.trim()) {
      setError("Vui lòng nhập nội dung hoặc chọn file .md trước.");
      return;
    }

    const baseTitle = fileName
      ? fileName.replace(/\.(md|markdown|txt)$/i, "")
      : "Bộ câu hỏi Markdown";

    if (mode === "structured") {
      const parsed = parseMarkdownQuiz(markdown, baseTitle);
      setWarnings(parsed.warnings);
      if (parsed.questions.length === 0) {
        setError(
          "Không tìm thấy câu hỏi hợp lệ theo mẫu Markdown. Hãy bấm 'Nạp đề mẫu' hoặc 'Xem cú pháp hỗ trợ', hoặc chuyển sang chế độ AI / Tách nhanh từ ghi chú."
        );
        return;
      }

      const quiz: QuizSet = {
        id: `quiz-${Date.now()}`,
        title: parsed.title,
        sourceName: fileName || "pasted-markdown.md",
        mode: "structured",
        createdAt: new Date().toISOString(),
        questions: parsed.questions,
      };
      saveHistory([quiz, ...history]);
      launchQuiz(quiz);
      return;
    }

    if (mode === "offline-notes") {
      const generated = generateOfflineQuizFromNotes(markdown, 15, baseTitle);
      setWarnings(generated.warnings);
      if (generated.questions.length === 0) {
        setError(
          generated.warnings[0] ||
            "Không đủ cặp khái niệm để tạo câu hỏi offline."
        );
        return;
      }

      const quiz: QuizSet = {
        id: `quiz-${Date.now()}`,
        title: generated.title,
        sourceName: fileName || "notes.md",
        mode: "offline-notes",
        createdAt: new Date().toISOString(),
        questions: generated.questions,
      };
      saveHistory([quiz, ...history]);
      launchQuiz(quiz);
      return;
    }

    // AI mode
    setIsGenerating(true);
    try {
      const res = await fetch("/api/generate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          markdown,
          count: aiCount,
          difficulty: aiDifficulty,
          language: aiLanguage,
          provider: aiSettings.provider,
          apiKey: aiSettings.apiKey,
          model: aiSettings.model,
          baseUrl: aiSettings.baseUrl,
        }),
      });

      const data = await res.json();
      if (!res.ok) {
        setError(data?.error || "Không thể tạo câu hỏi bằng AI.");
        if (res.status === 401) {
          setSettingsOpen(true);
        }
        return;
      }

      const quiz: QuizSet = {
        id: `quiz-${Date.now()}`,
        title: data.title || baseTitle,
        sourceName: fileName || "ai-source.md",
        mode: "ai",
        createdAt: new Date().toISOString(),
        questions: data.questions as QuizQuestion[],
      };

      saveHistory([quiz, ...history]);
      launchQuiz(quiz);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Lỗi kết nối khi gọi API tạo câu hỏi."
      );
    } finally {
      setIsGenerating(false);
    }
  };

  const stepLabel =
    stage === "import"
      ? "import-markdown"
      : stage === "quiz"
        ? "quiz-player"
        : "results";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar
        darkMode={darkMode}
        onToggleDark={toggleDarkMode}
        onOpenHistory={() => setHistoryOpen(true)}
        onOpenSettings={() => setSettingsOpen(true)}
        onGoHome={() => setStage("import")}
        historyCount={history.length}
        hasAIConfigured={hasAIConfigured}
        activeStepLabel={stepLabel}
      />

      <main className="mx-auto w-full max-w-4xl flex-1 px-4 py-8 sm:px-6 sm:py-10">
        {stage === "import" && (
          <ImportView
            markdown={markdown}
            fileName={fileName}
            mode={mode}
            aiCount={aiCount}
            aiDifficulty={aiDifficulty}
            aiLanguage={aiLanguage}
            isGenerating={isGenerating}
            error={error}
            warnings={warnings}
            hasAIConfigured={hasAIConfigured}
            onMarkdownChange={(content, name) => {
              setMarkdown(content);
              if (name !== undefined) setFileName(name);
              setError(null);
            }}
            onModeChange={(nextMode) => {
              setMode(nextMode);
              setError(null);
              setWarnings([]);
            }}
            onAiCountChange={setAiCount}
            onAiDifficultyChange={setAiDifficulty}
            onAiLanguageChange={setAiLanguage}
            onGenerate={handleGenerate}
            onOpenSettings={() => setSettingsOpen(true)}
          />
        )}

        {stage === "quiz" && activeQuiz && (
          <QuizPlayer
            key={`${activeQuiz.id}-${quizSessionKey}`}
            quiz={activeQuiz}
            onBack={() => setStage("import")}
            onComplete={(attempt, questions) => {
              setLastAttempt(attempt);
              setPlayedQuestions(questions);
              setStage("results");
            }}
          />
        )}

        {stage === "results" && activeQuiz && lastAttempt && (
          <ResultsView
            quiz={activeQuiz}
            questions={playedQuestions}
            attempt={lastAttempt}
            onRetry={() => {
              setQuizSessionKey((k) => k + 1);
              setLastAttempt(null);
              setStage("quiz");
            }}
            onNewImport={() => setStage("import")}
          />
        )}
      </main>

      <footer className="border-t border-neutral-200/70 py-5 text-center text-xs text-neutral-500 dark:border-neutral-800/70 dark:text-neutral-500">
        MDQuiz • Next.js App Router + Tailwind CSS • Sẵn sàng deploy lên Vercel
      </footer>

      <HistoryDrawer
        isOpen={historyOpen}
        onClose={() => setHistoryOpen(false)}
        quizzes={history}
        onSelectQuiz={launchQuiz}
        onDeleteQuiz={(id) =>
          saveHistory(history.filter((item) => item.id !== id))
        }
      />

      <SettingsModal
        isOpen={settingsOpen}
        onClose={() => setSettingsOpen(false)}
        settings={aiSettings}
        onSave={handleSaveSettings}
        serverStatus={serverStatus}
      />
    </div>
  );
}
