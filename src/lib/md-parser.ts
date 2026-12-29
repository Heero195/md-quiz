import { QuizQuestion } from "@/types/quiz";
import { getCorrectIndices } from "@/lib/quiz-utils";

interface ParseResult {
  title: string;
  questions: QuizQuestion[];
  warnings: string[];
}

const QUESTION_HEADER_RE =
  /^(?:#{1,6}\s+)?(?:(?:Câu|Question|Q)\s*\d*\s*[:.)\-]?\s*|\d+[.)]\s+)(.+)$/i;
const BOLD_QUESTION_RE =
  /^\*\*(?:(?:Câu|Question|Q)\s*\d+\s*[:.)\-]?|\d+[.)])\*\*\s*(.+)$/i;
const CHECKBOX_OPT_RE = /^[-*+]\s+\[([ xX])\]\s+(.+)$/;
const LETTER_OPT_RE =
  /^(?:[-*+]\s+)?(\*{1,2})?([A-Fa-f])[.)]\s*(\*{1,2})?\s*(.+)$/;
const ANSWER_LINE_RE =
  /^(?:>\s*)?(?:\*{1,2})?(?:Đáp án|Dap an|Answer|Ans|Correct)(?:\*{1,2})?\s*[:\-]\s*(?:\*{1,2})?\s*([A-Fa-f](?:\s*(?:,|&|\+|\/|\band\b|\bvà\b|\s)\s*[A-Fa-f])*)(?:\*{1,2})?\.?(?:\s*\((.+)\))?$/i;
const EXPLANATION_RE =
  /^(?:>\s*)?(?:\*{1,2})?(?:Giải thích|Giai thich|Explanation|Explain|Note)(?:\*{1,2})?\s*[:\-]\s*(?:\*{1,2})?\s*(.+)$/i;

function cleanText(text: string): string {
  return text.trim().replace(/\s+\n/g, "\n");
}

function makeId(index: number): string {
  return `q-${index + 1}-${Math.random().toString(36).slice(2, 7)}`;
}

/**
 * Parses a structured Markdown quiz into QuizQuestion items.
 * Supports checkbox lists (`- [x]`, `- [ ]`), lettered lists (`A.`, `B)` with `*` or `Đáp án: A`),
 * headings or numbered questions, and `> Giải thích:` lines.
 */
export function parseMarkdownQuiz(
  markdown: string,
  fallbackTitle = "Bộ câu hỏi Markdown"
): ParseResult {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let title = fallbackTitle;
  const questions: QuizQuestion[] = [];
  const warnings: string[] = [];

  let currentQuestionLines: string[] = [];
  let currentOptions: { text: string; isCorrect: boolean; letter?: string }[] = [];
  let currentCorrectLetters: string[] = [];
  let currentExplanationLines: string[] = [];
  let inCodeBlock = false;
  let hasStartedQuestions = false;
  let capturingExplanation = false;

  const flushQuestion = () => {
    if (currentQuestionLines.length === 0 && currentOptions.length === 0) {
      return;
    }
    const questionText = cleanText(currentQuestionLines.join("\n"));
    if (!questionText || currentOptions.length < 2) {
      if (questionText && currentOptions.length > 0) {
        warnings.push(
          `Bỏ qua "${questionText.slice(0, 40)}..." vì có ít hơn 2 đáp án.`
        );
      }
      currentQuestionLines = [];
      currentOptions = [];
      currentCorrectLetters = [];
      currentExplanationLines = [];
      capturingExplanation = false;
      return;
    }

    let correctIndices = currentOptions
      .map((o, idx) => (o.isCorrect ? idx : -1))
      .filter((idx) => idx !== -1);

    if (correctIndices.length === 0 && currentCorrectLetters.length > 0) {
      const targetSet = new Set(currentCorrectLetters.map((l) => l.toUpperCase()));
      correctIndices = currentOptions
        .map((o, idx) => {
          const letter = o.letter?.toUpperCase() || String.fromCharCode(65 + idx);
          return targetSet.has(letter) ? idx : -1;
        })
        .filter((idx) => idx !== -1);
    }

    if (correctIndices.length === 0) {
      warnings.push(
        `Câu "${questionText.slice(0, 40)}..." chưa đánh dấu đáp án đúng (mặc định chọn đáp án A).`
      );
      correctIndices = [0];
    }

    questions.push({
      id: makeId(questions.length),
      question: questionText,
      options: currentOptions.map((o) => o.text.trim()),
      correctIndex: correctIndices[0],
      correctIndices,
      explanation: cleanText(currentExplanationLines.join(" ")) || undefined,
    });

    currentQuestionLines = [];
    currentOptions = [];
    currentCorrectLetters = [];
    currentExplanationLines = [];
    capturingExplanation = false;
  };

  for (let i = 0; i < lines.length; i++) {
    const rawLine = lines[i];
    const trimmed = rawLine.trim();

    if (trimmed.startsWith("```")) {
      inCodeBlock = !inCodeBlock;
      if (hasStartedQuestions) {
        currentQuestionLines.push(rawLine);
      }
      continue;
    }

    if (inCodeBlock) {
      if (hasStartedQuestions) {
        currentQuestionLines.push(rawLine);
      }
      continue;
    }

    if (!trimmed) {
      if (capturingExplanation) {
        capturingExplanation = false;
      } else if (
        hasStartedQuestions &&
        currentOptions.length === 0 &&
        currentQuestionLines.length > 0
      ) {
        currentQuestionLines.push("");
      }
      continue;
    }

    if (trimmed === "---" || trimmed === "***") {
      flushQuestion();
      continue;
    }

    // Top-level document title before any question
    if (!hasStartedQuestions && /^#\s+/.test(trimmed)) {
      const h1Text = trimmed.replace(/^#\s+/, "").trim();
      const looksLikeQuestion =
        /^(?:Câu|Question|Q)\s*\d+/i.test(h1Text) || h1Text.endsWith("?");
      if (!looksLikeQuestion) {
        title = h1Text;
        continue;
      }
    }

    // Check explanation line
    const expMatch = trimmed.match(EXPLANATION_RE);
    if (expMatch && currentOptions.length > 0) {
      capturingExplanation = true;
      currentExplanationLines.push(expMatch[1].trim());
      continue;
    }

    // Check answer line (e.g. "Đáp án: B", "Answer: A, C", "**Answer:** A & D (Reason)")
    const ansMatch = trimmed.match(ANSWER_LINE_RE);
    if (ansMatch && currentOptions.length > 0) {
      const cleanedLetters = ansMatch[1].replace(/\b(?:and|và)\b/gi, ",");
      currentCorrectLetters = Array.from(
        new Set((cleanedLetters.match(/[A-Fa-f]/g) ?? []).map((l) => l.toUpperCase()))
      );
      if (ansMatch[2]) {
        currentExplanationLines.push(ansMatch[2].trim());
      }
      capturingExplanation = false;
      continue;
    }

    // Check checkbox option: - [x] Text
    const checkboxMatch = trimmed.match(CHECKBOX_OPT_RE);
    if (checkboxMatch && hasStartedQuestions) {
      capturingExplanation = false;
      currentOptions.push({
        text: checkboxMatch[2].trim(),
        isCorrect: checkboxMatch[1].toLowerCase() === "x",
      });
      continue;
    }

    // Check lettered option: A. Text or *A. Text
    const letterMatch = trimmed.match(LETTER_OPT_RE);
    if (letterMatch && hasStartedQuestions) {
      capturingExplanation = false;
      const prefixStar = letterMatch[1];
      const letter = letterMatch[2].toUpperCase();
      const suffixStar = letterMatch[3];
      let optText = letterMatch[4].trim();
      let isCorrect = Boolean(prefixStar === "*" || (prefixStar === "**" && !suffixStar));

      // Also support "(đúng)" or "[correct]" marker at the end of option
      if (/\((?:đúng|correct)\)\s*$/i.test(optText)) {
        isCorrect = true;
        optText = optText.replace(/\((?:đúng|correct)\)\s*$/i, "").trim();
      }

      currentOptions.push({ text: optText, isCorrect, letter });
      continue;
    }

    // Check new question header
    const boldQMatch = trimmed.match(BOLD_QUESTION_RE);
    const headerQMatch = trimmed.match(QUESTION_HEADER_RE);
    const isHeading = /^#{1,6}\s+/.test(trimmed);

    if (
      boldQMatch ||
      (headerQMatch && (currentOptions.length > 0 || !hasStartedQuestions || isHeading))
    ) {
      if (currentOptions.length > 0 || currentQuestionLines.length > 0) {
        flushQuestion();
      }
      hasStartedQuestions = true;
      capturingExplanation = false;
      const qText = boldQMatch
        ? boldQMatch[1].trim()
        : headerQMatch
          ? headerQMatch[1].trim()
          : trimmed;
      currentQuestionLines.push(qText);
      continue;
    }

    // Continuation lines
    if (capturingExplanation) {
      currentExplanationLines.push(trimmed.replace(/^>\s*/, ""));
    } else if (hasStartedQuestions && currentOptions.length === 0) {
      currentQuestionLines.push(rawLine);
    } else if (!hasStartedQuestions && trimmed.endsWith("?")) {
      hasStartedQuestions = true;
      currentQuestionLines.push(trimmed);
    }
  }

  flushQuestion();

  return { title, questions, warnings };
}

interface ConceptPair {
  term: string;
  definition: string;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/**
 * Generates multiple-choice questions offline from structured Markdown study notes
 * by extracting bold term definitions (`**Term**: Definition`) and heading summaries.
 */
export function generateOfflineQuizFromNotes(
  markdown: string,
  maxQuestions = 10,
  fallbackTitle = "Quiz từ ghi chú Markdown"
): ParseResult {
  const lines = markdown.replace(/\r\n/g, "\n").split("\n");
  let title = fallbackTitle;
  const pairs: ConceptPair[] = [];
  const seenTerms = new Set<string>();

  const addPair = (term: string, definition: string) => {
    const cleanTerm = term.replace(/[*_`]/g, "").trim();
    const cleanDef = definition.replace(/[*_`]/g, "").trim();
    if (
      cleanTerm.length >= 2 &&
      cleanTerm.length <= 80 &&
      cleanDef.length >= 12 &&
      cleanDef.length <= 260 &&
      !seenTerms.has(cleanTerm.toLowerCase())
    ) {
      seenTerms.add(cleanTerm.toLowerCase());
      pairs.push({ term: cleanTerm, definition: cleanDef });
    }
  };

  let currentHeading: string | null = null;
  let headingBuffer: string[] = [];

  const flushHeading = () => {
    if (currentHeading && headingBuffer.length > 0) {
      const sentence = headingBuffer.join(" ").trim();
      const firstSentence = sentence.split(/(?<=[.!?])\s+/)[0] || sentence;
      addPair(currentHeading, firstSentence);
    }
    currentHeading = null;
    headingBuffer = [];
  };

  for (const rawLine of lines) {
    const trimmed = rawLine.trim();
    if (!trimmed) {
      flushHeading();
      continue;
    }

    if (/^#\s+/.test(trimmed) && title === fallbackTitle) {
      title = trimmed.replace(/^#\s+/, "").trim();
      continue;
    }

    // Match bullet or line: - **Term**: Definition  OR  **Term** - Definition
    const boldPairMatch = trimmed.match(
      /^(?:[-*+]\s+)?\*\*([^*]{2,80})\*\*\s*(?::|—|–|-)\s*(.+)$/
    );
    if (boldPairMatch) {
      flushHeading();
      addPair(boldPairMatch[1], boldPairMatch[2]);
      continue;
    }

    // Match heading `## Concept` followed by paragraph text
    const subHeadingMatch = trimmed.match(/^#{2,4}\s+(.+)$/);
    if (subHeadingMatch) {
      flushHeading();
      currentHeading = subHeadingMatch[1].trim();
      continue;
    }

    if (currentHeading && !/^[-*+]\s+\[/.test(trimmed) && !trimmed.startsWith("```")) {
      headingBuffer.push(trimmed.replace(/^[-*+]\s+/, ""));
    }
  }
  flushHeading();

  if (pairs.length < 3) {
    return {
      title,
      questions: [],
      warnings: [
        "File ghi chú cần ít nhất 3 mục dạng `**Thuật ngữ**: Định nghĩa` hoặc tiêu đề `## Khái niệm` kèm mô tả để tạo trắc nghiệm offline. Bạn có thể chuyển sang chế độ AI để tạo từ mọi văn bản.",
      ],
    };
  }

  const selected = pairs.slice(0, maxQuestions);
  const questions: QuizQuestion[] = selected.map((pair, idx) => {
    const distractors = shuffleArray(
      pairs.filter((p) => p.term !== pair.term)
    ).slice(0, 3);

    const askTerm = idx % 2 === 0;
    const rawOptions = askTerm
      ? [
          { text: pair.term, isCorrect: true },
          ...distractors.map((d) => ({ text: d.term, isCorrect: false })),
        ]
      : [
          { text: pair.definition, isCorrect: true },
          ...distractors.map((d) => ({ text: d.definition, isCorrect: false })),
        ];

    const shuffledOptions = shuffleArray(rawOptions);
    const correctIndex = shuffledOptions.findIndex((o) => o.isCorrect);

    return {
      id: makeId(idx),
      question: askTerm
        ? `Khái niệm nào tương ứng với mô tả sau?\n"${pair.definition}"`
        : `Đâu là mô tả đúng về **${pair.term}**?`,
      options: shuffledOptions.map((o) => o.text),
      correctIndex,
      explanation: `${pair.term}: ${pair.definition}`,
    };
  });

  return {
    title,
    questions,
    warnings: [],
  };
}

/**
 * Exports a quiz set back into clean, portable Markdown quiz format.
 */
export function exportQuizToMarkdown(
  title: string,
  questions: QuizQuestion[]
): string {
  const blocks = questions.map((q, idx) => {
    const correctSet = new Set(getCorrectIndices(q));
    const options = q.options
      .map((opt, optIdx) => `- [${correctSet.has(optIdx) ? "x" : " "}] ${opt}`)
      .join("\n");
    const explanation = q.explanation ? `\n> Giải thích: ${q.explanation}` : "";
    return `## Câu ${idx + 1}: ${q.question}\n${options}${explanation}`;
  });

  return `# ${title}\n\n${blocks.join("\n\n")}\n`;
}
