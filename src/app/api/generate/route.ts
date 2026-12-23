import { NextRequest, NextResponse } from "next/server";
import { AIProvider, QuizDifficulty, QuizQuestion } from "@/types/quiz";

interface GenerateBody {
  markdown: string;
  count?: number;
  difficulty?: QuizDifficulty;
  language?: "auto" | "vi" | "en";
  provider?: AIProvider;
  apiKey?: string;
  model?: string;
  baseUrl?: string;
}

interface RawQuizPayload {
  title?: string;
  questions?: Array<{
    question?: string;
    options?: string[];
    correctIndex?: number;
    explanation?: string;
  }>;
}

export async function GET() {
  return NextResponse.json({
    hasServerGeminiKey: Boolean(process.env.GEMINI_API_KEY),
    hasServerOpenAIKey: Boolean(process.env.OPENAI_API_KEY),
  });
}

function buildPrompt(
  markdown: string,
  count: number,
  difficulty: QuizDifficulty,
  language: "auto" | "vi" | "en"
): string {
  const diffGuide =
    difficulty === "easy"
      ? "Dễ (kiểm tra khái niệm cơ bản, nhớ kiến thức trực tiếp)"
      : difficulty === "hard"
        ? "Khó (tình huống thực tế, phân tích, so sánh và suy luận sâu)"
        : "Trung bình (kết hợp hiểu bản chất và vận dụng)";

  const langGuide =
    language === "vi"
      ? "Tiếng Việt"
      : language === "en"
        ? "English"
        : "cùng ngôn ngữ với tài liệu Markdown đầu vào";

  return `Bạn là chuyên gia thiết kế đề thi trắc nghiệm chất lượng cao.
Hãy đọc nội dung Markdown bên dưới và tạo ra đúng ${count} câu hỏi trắc nghiệm.

Yêu cầu:
- Ngôn ngữ câu hỏi & đáp án: ${langGuide}.
- Độ khó: ${diffGuide}.
- Mỗi câu có đúng 4 lựa chọn (options), chỉ 1 đáp án đúng duy nhất (correctIndex từ 0 đến 3).
- Các đáp án nhiễu phải hợp lý, không quá lộ liễu.
- Mỗi câu có phần "explanation" ngắn gọn giải thích vì sao đáp án đó đúng.
- Trả về DUY NHẤT JSON hợp lệ (không thêm văn bản ngoài JSON) theo cấu trúc:
{
  "title": "Tiêu đề ngắn gọn cho bộ đề",
  "questions": [
    {
      "question": "Nội dung câu hỏi?",
      "options": ["Lựa chọn A", "Lựa chọn B", "Lựa chọn C", "Lựa chọn D"],
      "correctIndex": 0,
      "explanation": "Giải thích ngắn gọn."
    }
  ]
}

Nội dung Markdown:
"""
${markdown.slice(0, 32000)}
"""`;
}

function extractJson(text: string): RawQuizPayload {
  const cleaned = text
    .trim()
    .replace(/^```json\s*/i, "")
    .replace(/^```\s*/i, "")
    .replace(/```\s*$/i, "")
    .trim();

  try {
    return JSON.parse(cleaned) as RawQuizPayload;
  } catch {
    const start = cleaned.indexOf("{");
    const end = cleaned.lastIndexOf("}");
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1)) as RawQuizPayload;
    }
    throw new Error("AI không trả về đúng định dạng JSON hợp lệ.");
  }
}

function normalizeQuestions(payload: RawQuizPayload): QuizQuestion[] {
  if (!Array.isArray(payload.questions) || payload.questions.length === 0) {
    throw new Error("Không tìm thấy câu hỏi nào trong kết quả AI trả về.");
  }

  return payload.questions
    .filter(
      (q) =>
        typeof q.question === "string" &&
        q.question.trim().length > 0 &&
        Array.isArray(q.options) &&
        q.options.length >= 2
    )
    .map((q, idx) => {
      const options = (q.options ?? []).map((o) => String(o).trim()).slice(0, 6);
      const rawIdx = typeof q.correctIndex === "number" ? q.correctIndex : 0;
      const correctIndex =
        rawIdx >= 0 && rawIdx < options.length ? rawIdx : 0;

      return {
        id: `ai-q-${idx + 1}-${Math.random().toString(36).slice(2, 7)}`,
        question: String(q.question).trim(),
        options,
        correctIndex,
        explanation:
          typeof q.explanation === "string" && q.explanation.trim()
            ? q.explanation.trim()
            : undefined,
      };
    });
}

async function callGemini(prompt: string, apiKey: string, model: string) {
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent?key=${encodeURIComponent(apiKey)}`;

  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: {
        temperature: 0.4,
        responseMimeType: "application/json",
      },
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const msg =
      data?.error?.message || `Gemini API lỗi (HTTP ${res.status}).`;
    throw new Error(msg);
  }

  const text = data?.candidates?.[0]?.content?.parts?.[0]?.text;
  if (!text || typeof text !== "string") {
    throw new Error("Gemini API không trả về nội dung văn bản.");
  }

  return extractJson(text);
}

async function callOpenAI(
  prompt: string,
  apiKey: string,
  model: string,
  baseUrl: string
) {
  const endpoint = `${baseUrl.replace(/\/+$/, "")}/chat/completions`;
  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${apiKey}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.4,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content: "You output strictly valid JSON for multiple-choice quizzes.",
        },
        { role: "user", content: prompt },
      ],
    }),
  });

  const data = await res.json();
  if (!res.ok) {
    const msg =
      data?.error?.message || `OpenAI API lỗi (HTTP ${res.status}).`;
    throw new Error(msg);
  }

  const text = data?.choices?.[0]?.message?.content;
  if (!text || typeof text !== "string") {
    throw new Error("API không trả về nội dung văn bản.");
  }

  return extractJson(text);
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as GenerateBody;
    const markdown = body.markdown?.trim() ?? "";

    if (markdown.length < 30) {
      return NextResponse.json(
        { error: "Nội dung file .md quá ngắn (cần tối thiểu 30 ký tự)." },
        { status: 400 }
      );
    }

    const provider: AIProvider = body.provider === "openai" ? "openai" : "gemini";
    const count = Math.min(Math.max(Number(body.count) || 5, 1), 30);
    const difficulty: QuizDifficulty = body.difficulty ?? "medium";
    const language = body.language ?? "auto";

    const apiKey =
      body.apiKey?.trim() ||
      (provider === "gemini"
        ? process.env.GEMINI_API_KEY
        : process.env.OPENAI_API_KEY) ||
      "";

    if (!apiKey) {
      return NextResponse.json(
        {
          error:
            provider === "gemini"
              ? "Chưa có Gemini API Key. Hãy nhập key trong mục Cài đặt AI hoặc cấu hình GEMINI_API_KEY trong .env.local."
              : "Chưa có OpenAI API Key. Hãy nhập key trong mục Cài đặt AI hoặc cấu hình OPENAI_API_KEY trong .env.local.",
        },
        { status: 401 }
      );
    }

    const prompt = buildPrompt(markdown, count, difficulty, language);

    const payload =
      provider === "gemini"
        ? await callGemini(
            prompt,
            apiKey,
            body.model?.trim() || "gemini-2.5-flash"
          )
        : await callOpenAI(
            prompt,
            apiKey,
            body.model?.trim() || "gpt-4o-mini",
            body.baseUrl?.trim() ||
              process.env.OPENAI_BASE_URL ||
              "https://api.openai.com/v1"
          );

    const questions = normalizeQuestions(payload);

    return NextResponse.json({
      title: payload.title?.trim() || "Bộ câu hỏi AI từ Markdown",
      questions,
    });
  } catch (err) {
    const message =
      err instanceof Error ? err.message : "Đã xảy ra lỗi khi tạo câu hỏi.";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
