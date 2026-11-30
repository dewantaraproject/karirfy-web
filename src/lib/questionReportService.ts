import { supabase, withTimeout } from "./supabase";
import type { QuestionItem } from "../types";

export const QUESTION_REPORT_REASONS = {
  answer: "Kunci jawaban keliru",
  explanation: "Pembahasan kurang jelas",
  display: "Gambar atau diagram bermasalah",
  wording: "Teks soal atau opsi ambigu",
} as const;

export type QuestionReportReason = keyof typeof QUESTION_REPORT_REASONS;

export const MAX_REPORT_NOTE_LENGTH = 300;

export function buildQuestionReportSnapshot(question: QuestionItem): Record<string, unknown> {
  return {
    id: question.id,
    type: question.type,
    category: question.category ?? null,
    question: question.question.slice(0, 2000),
    options: question.options.slice(0, 8).map((opt) => ({
      id: opt.id,
      text: opt.text.slice(0, 500),
    })),
    correct: question.correct,
    scores: question.scores ?? null,
    discussion: question.discussion ? question.discussion.slice(0, 2000) : null,
    hasVisual: Boolean(question.visual || question.imageUrl || question.matrixData),
  };
}

export async function submitQuestionReport(params: {
  question?: QuestionItem | null;
  questionId?: string;
  reason: QuestionReportReason;
  note?: string;
  eventId?: string | null;
}): Promise<{ ok: boolean }> {
  const questionId = (params.question?.id ?? params.questionId ?? "").trim();
  if (!questionId) return { ok: false };

  const trimmedNote = (params.note ?? "").trim().slice(0, MAX_REPORT_NOTE_LENGTH);
  const clientSnapshot = params.question ? buildQuestionReportSnapshot(params.question) : null;

  try {
    const { data, error } = await withTimeout(
      supabase.rpc("report_karirfy_question", {
        p_question_id: questionId,
        p_reason: params.reason,
        p_event_id: params.eventId ?? null,
        p_note: trimmedNote || null,
        p_client_snapshot: clientSnapshot,
      }),
      5500,
    );
    return { ok: !error && data === true };
  } catch {
    return { ok: false };
  }
}
