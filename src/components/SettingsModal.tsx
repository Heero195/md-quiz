"use client";

import React, { useState } from "react";
import { Check, Eye, EyeOff, KeyRound, X } from "lucide-react";
import { AISettings, AIProvider } from "@/types/quiz";

interface SettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  settings: AISettings;
  onSave: (next: AISettings) => void;
  serverStatus: {
    hasServerGeminiKey: boolean;
    hasServerOpenAIKey: boolean;
  };
}

export function SettingsModal({
  isOpen,
  onClose,
  settings,
  onSave,
  serverStatus,
}: SettingsModalProps) {
  const [draft, setDraft] = useState<AISettings>(settings);
  const [showKey, setShowKey] = useState(false);

  if (!isOpen) return null;

  const handleProviderChange = (provider: AIProvider) => {
    setDraft((prev) => ({
      ...prev,
      provider,
      model:
        provider === "gemini"
          ? prev.model.startsWith("gemini")
            ? prev.model
            : "gemini-2.5-flash"
          : prev.model.startsWith("gpt")
            ? prev.model
            : "gpt-4o-mini",
      baseUrl:
        provider === "openai"
          ? prev.baseUrl || "https://api.openai.com/v1"
          : prev.baseUrl,
    }));
  };

  const hasServerKey =
    draft.provider === "gemini"
      ? serverStatus.hasServerGeminiKey
      : serverStatus.hasServerOpenAIKey;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-sm">
      <div className="w-full max-w-md rounded-xl border border-neutral-200 bg-white p-5 shadow-2xl dark:border-neutral-800 dark:bg-neutral-950">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-3 dark:border-neutral-800">
          <div className="flex items-center gap-2">
            <KeyRound className="h-4 w-4 text-neutral-700 dark:text-neutral-300" />
            <h2 className="text-sm font-semibold">Cấu hình AI Generator</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-md p-1 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-900"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="mt-4 space-y-4">
          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              Nhà cung cấp AI
            </label>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => handleProviderChange("gemini")}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  draft.provider === "gemini"
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                }`}
              >
                Google Gemini
                <span className="mt-0.5 block text-[10px] opacity-70">
                  Khuyên dùng (có gói free)
                </span>
              </button>
              <button
                type="button"
                onClick={() => handleProviderChange("openai")}
                className={`rounded-lg border px-3 py-2 text-left text-xs font-medium transition-colors ${
                  draft.provider === "openai"
                    ? "border-neutral-950 bg-neutral-950 text-white dark:border-white dark:bg-white dark:text-black"
                    : "border-neutral-200 bg-white text-neutral-700 hover:bg-neutral-50 dark:border-neutral-800 dark:bg-neutral-900 dark:text-neutral-300"
                }`}
              >
                OpenAI / Tương thích
                <span className="mt-0.5 block text-[10px] opacity-70">
                  GPT / Groq / OpenRouter
                </span>
              </button>
            </div>
          </div>

          {hasServerKey && (
            <div className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300">
              Server đã cấu hình sẵn API Key trong biến môi trường (
              <code>.env</code>). Bạn có thể để trống ô bên dưới nếu muốn dùng key
              của server.
            </div>
          )}

          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              API Key (lưu tại trình duyệt của bạn)
            </label>
            <div className="relative">
              <input
                type={showKey ? "text" : "password"}
                value={draft.apiKey}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, apiKey: e.target.value }))
                }
                placeholder={
                  draft.provider === "gemini" ? "AIza..." : "sk-..."
                }
                className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 pr-9 font-mono text-xs outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-neutral-300"
              />
              <button
                type="button"
                onClick={() => setShowKey((s) => !s)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-neutral-400 hover:text-neutral-700 dark:hover:text-neutral-200"
              >
                {showKey ? (
                  <EyeOff className="h-3.5 w-3.5" />
                ) : (
                  <Eye className="h-3.5 w-3.5" />
                )}
              </button>
            </div>
          </div>

          <div>
            <label className="mb-1.5 block text-xs font-medium text-neutral-600 dark:text-neutral-400">
              Model
            </label>
            <input
              type="text"
              value={draft.model}
              onChange={(e) =>
                setDraft((prev) => ({ ...prev, model: e.target.value }))
              }
              placeholder={
                draft.provider === "gemini" ? "gemini-2.5-flash" : "gpt-4o-mini"
              }
              className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-neutral-300"
            />
          </div>

          {draft.provider === "openai" && (
            <div>
              <label className="mb-1.5 block text-xs font-medium text-neutral-600 dark:text-neutral-400">
                Base URL (tuỳ chọn)
              </label>
              <input
                type="text"
                value={draft.baseUrl}
                onChange={(e) =>
                  setDraft((prev) => ({ ...prev, baseUrl: e.target.value }))
                }
                placeholder="https://api.openai.com/v1"
                className="w-full rounded-lg border border-neutral-200 bg-white px-3 py-2 font-mono text-xs outline-none focus:border-neutral-900 dark:border-neutral-800 dark:bg-neutral-900 dark:focus:border-neutral-300"
              />
            </div>
          )}
        </div>

        <div className="mt-6 flex items-center justify-end gap-2 border-t border-neutral-200 pt-3 dark:border-neutral-800">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-neutral-200 px-3 py-1.5 text-xs font-medium text-neutral-700 hover:bg-neutral-100 dark:border-neutral-800 dark:text-neutral-300 dark:hover:bg-neutral-900"
          >
            Huỷ
          </button>
          <button
            type="button"
            onClick={() => {
              onSave(draft);
              onClose();
            }}
            className="inline-flex items-center gap-1.5 rounded-lg bg-neutral-950 px-3.5 py-1.5 text-xs font-medium text-white hover:opacity-90 dark:bg-white dark:text-black"
          >
            <Check className="h-3.5 w-3.5" />
            Lưu cấu hình
          </button>
        </div>
      </div>
    </div>
  );
}
