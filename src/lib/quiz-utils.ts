import { QuizQuestion } from "@/types/quiz";

/**
 * Returns the sorted unique list of correct option indices for a question.
 * Falls back to `[q.correctIndex]` for legacy single-choice questions.
 */
export function getCorrectIndices(q: QuizQuestion): number[] {
  if (Array.isArray(q.correctIndices) && q.correctIndices.length > 0) {
    return Array.from(new Set(q.correctIndices)).sort((a, b) => a - b);
  }
  return [q.correctIndex];
}

export function isMultiSelectQuestion(q: QuizQuestion): boolean {
  return getCorrectIndices(q).length > 1;
}

export function getSelectedIndices(
  answer: number | number[] | undefined
): number[] {
  if (answer === undefined) return [];
  if (Array.isArray(answer)) {
    return Array.from(new Set(answer)).sort((a, b) => a - b);
  }
  return [answer];
}

export function isQuestionAnswered(
  answer: number | number[] | undefined
): boolean {
  return getSelectedIndices(answer).length > 0;
}

export function isQuestionCorrect(
  q: QuizQuestion,
  answer: number | number[] | undefined
): boolean {
  const correct = getCorrectIndices(q);
  const selected = getSelectedIndices(answer);
  if (selected.length !== correct.length) return false;
  return correct.every((idx, i) => idx === selected[i]);
}
