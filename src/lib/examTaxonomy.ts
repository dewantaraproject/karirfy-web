import type { MistakeFailureReason, QuestionItem } from "../types";

export const TWK_TYPES = new Set([
  "national foundation",
  "government & public administration",
  "indonesian history",
  "bahasa indonesia",
  "twk integritas",
  "twk",
]);

export const TIU_TYPES = new Set([
  "verbal reasoning",
  "quantitative reasoning",
  "tiu perbandingan kuantitatif",
  "logical reasoning",
  "abstract reasoning",
  "tiu figural spasial",
  "numerical matrix",
  "aljabar",
  "analisis visual",
  "penalaran analitis & data",
  "tiu",
]);

export const TKP_TYPES = new Set([
  "work personality",
  "behavioral competencies",
  "situational judgement",
  "tkp anti-radikalisme",
  "tkp tik & layanan digital",
  "tkp",
]);

export const AKHLAK_TYPES = new Set([
  "core values akhlak",
]);

export const ENGLISH_TYPES = new Set([
  "reading comprehension",
  "grammar & structure",
  "vocabulary & usage",
  "writing & expression",
  "business english",
]);

export const BI_BANKING_TYPES = new Set([
  "bi essential",
  "bi institutional framework",
  "monetary policy",
  "macroprudential policy",
  "payment systems",
  "bi strategic role",
]);

export const ECON_TYPES = new Set([
  "fundamental economics",
  "accounting principles",
  "corporate governance",
  "business law",
  "contemporary issues",
]);

export const LEARNING_AGILITY_TYPES = new Set([
  "situational judgement",
  "problem solving",
  "case reasoning",
  "work personality",
  "behavioral competencies",
]);

export function areAnswersEqual(
  a: string | null | undefined,
  b: string | null | undefined,
): boolean {
  if (!a || !b) return false;
  return String(a).trim().toLowerCase() === String(b).trim().toLowerCase();
}

export function isWeightedQuestion(q: Pick<QuestionItem, "scores">): boolean {
  if (!q.scores) return false;
  const values = Object.values(q.scores).map((v) => Number(v) || 0);
  return values.length > 0 && Math.max(0, ...values) > 1;
}

export interface GradedQuestionAnswer {
  answered: boolean;
  isWeighted: boolean;
  earnedPoints: number;
  maxPoints: number;
  isCorrect: boolean;
  isMastered: boolean;
  failureReason?: MistakeFailureReason;
}

/**
 * Single canonical grading rule shared across Quiz Evaluation, Analytics,
 * Mistake Bank SRS, Review UI, and Cloud Answer Uploads.
 */
export function gradeQuestionAnswer(
  q: Pick<QuestionItem, "correct" | "scores">,
  userAnswer: string | null | undefined,
  binaryPointScale = 1,
): GradedQuestionAnswer {
  const answered = Boolean(userAnswer && String(userAnswer).trim());
  const weighted = isWeightedQuestion(q);

  if (weighted) {
    const scoreValues = Object.values(q.scores!).map((v) => Number(v) || 0);
    const maxPoints = Math.max(5, ...scoreValues);
    if (!answered) {
      return {
        answered: false,
        isWeighted: true,
        earnedPoints: 0,
        maxPoints,
        isCorrect: false,
        isMastered: false,
        failureReason: "skipped",
      };
    }
    const rawKey = String(userAnswer).trim();
    const lowerKey = rawKey.toLowerCase();
    const upperKey = rawKey.toUpperCase();
    const earnedPoints = Number(
      q.scores?.[rawKey] ?? q.scores?.[lowerKey] ?? q.scores?.[upperKey] ?? 0,
    );
    const isMastered = maxPoints > 0 && earnedPoints >= maxPoints;
    const isCorrect = earnedPoints >= 4 || isMastered;
    return {
      answered: true,
      isWeighted: true,
      earnedPoints,
      maxPoints,
      isCorrect,
      isMastered,
      failureReason: isMastered ? undefined : "suboptimal_sjt",
    };
  }

  const maxPoints = Math.max(1, binaryPointScale);
  if (!answered) {
    return {
      answered: false,
      isWeighted: false,
      earnedPoints: 0,
      maxPoints,
      isCorrect: false,
      isMastered: false,
      failureReason: "skipped",
    };
  }
  const isCorrect = areAnswersEqual(userAnswer, q.correct);
  return {
    answered: true,
    isWeighted: false,
    earnedPoints: isCorrect ? maxPoints : 0,
    maxPoints,
    isCorrect,
    isMastered: isCorrect,
    failureReason: isCorrect ? undefined : "wrong",
  };
}
