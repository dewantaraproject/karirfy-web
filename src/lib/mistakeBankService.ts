import { gradeQuestionAnswer } from "./examTaxonomy";
import { toLocalISO } from "./curriculumRoadmap";
import { KIPRAH_STORAGE_KEYS } from "./sessionCleanup";
import type {
  MistakeFailureReason,
  QuestionItem,
  QuizResultPayload,
  SavedQuestionEntry,
} from "../types";

declare module "../types" {
  interface SavedQuestionEntry {
    graduatedAt?: string;
  }
}

export const SAVED_QUESTION_TOMBSTONES_KEY = "karirfy_saved_q_tombstones_v1";
export type SavedQuestionTombstones = Record<string, string>;

const TOMBSTONE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const ISO_DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const SRS_INTERVALS = [1, 3, 7, 0] as const;
const NEXT_STAGE = [1, 2, 3] as const;

function clampSrsStage(raw: unknown): 0 | 1 | 2 | 3 {
  return Math.max(0, Math.min(3, Math.floor(Number(raw) || 0))) as 0 | 1 | 2 | 3;
}

export function getSrsIntervalDays(stage: NonNullable<SavedQuestionEntry["srsStage"]>): number {
  return SRS_INTERVALS[clampSrsStage(stage)];
}

export function isReviewDue(entry: SavedQuestionEntry, todayISO: string): boolean {
  if (entry.srsStage === undefined || !entry.nextReviewAt) return true;
  const datePart = entry.nextReviewAt.slice(0, 10);
  if (!ISO_DATE_RE.test(datePart)) return true;
  return datePart <= todayISO;
}

export function pruneSavedQuestionTombstones(
  tombstones: SavedQuestionTombstones | null | undefined,
  nowMs = Date.now(),
): SavedQuestionTombstones {
  if (!tombstones || typeof tombstones !== "object" || Array.isArray(tombstones)) {
    return {};
  }
  const pruned: SavedQuestionTombstones = {};
  for (const [id, deletedAt] of Object.entries(tombstones)) {
    if (!id || typeof deletedAt !== "string") continue;
    const ts = Date.parse(deletedAt);
    if (!Number.isFinite(ts) || ts <= 0) continue;
    if (nowMs - ts > TOMBSTONE_TTL_MS) continue;
    pruned[id] = deletedAt;
  }
  return pruned;
}

export function loadSavedQuestionTombstones(nowMs = Date.now()): SavedQuestionTombstones {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = localStorage.getItem(SAVED_QUESTION_TOMBSTONES_KEY);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    return pruneSavedQuestionTombstones(parsed as SavedQuestionTombstones, nowMs);
  } catch {
    return {};
  }
}

export function saveSavedQuestionTombstones(
  tombstones: SavedQuestionTombstones,
  nowMs = Date.now(),
): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    const pruned = pruneSavedQuestionTombstones(tombstones, nowMs);
    if (Object.keys(pruned).length === 0) {
      localStorage.removeItem(SAVED_QUESTION_TOMBSTONES_KEY);
    } else {
      localStorage.setItem(SAVED_QUESTION_TOMBSTONES_KEY, JSON.stringify(pruned));
    }
  } catch {
    // ignore storage quota errors
  }
}

export function recordSavedQuestionTombstone(
  questionId: string,
  deletedAtISO = new Date().toISOString(),
): SavedQuestionTombstones {
  const cleanId = String(questionId || "").trim();
  const current = loadSavedQuestionTombstones();
  if (!cleanId) return current;
  const existingTs = current[cleanId] ? Date.parse(current[cleanId]) : 0;
  const nextTs = Date.parse(deletedAtISO);
  if (Number.isFinite(nextTs) && (!Number.isFinite(existingTs) || nextTs >= existingTs)) {
    current[cleanId] = deletedAtISO;
  }
  saveSavedQuestionTombstones(current);
  return current;
}

export function clearSavedQuestionTombstone(questionId: string): SavedQuestionTombstones {
  const cleanId = String(questionId || "").trim();
  const current = loadSavedQuestionTombstones();
  if (!cleanId || !(cleanId in current)) return current;
  delete current[cleanId];
  saveSavedQuestionTombstones(current);
  return current;
}

export function getDueMistakes(entries: SavedQuestionEntry[], todayISO = toLocalISO(new Date())) {
  return entries.filter((entry) => entry.isMistake && isReviewDue(entry, todayISO));
}

export function getUpcomingMistakes(entries: SavedQuestionEntry[], todayISO = toLocalISO(new Date())) {
  return entries.filter((entry) => entry.isMistake && !isReviewDue(entry, todayISO));
}

export function getSavedQuestionId(q: Pick<QuestionItem, "id" | "question">): string {
  const raw = String(q.id ?? "").trim();
  if (raw) return raw;
  return `q-${q.question.slice(0, 64)}`;
}

export function loadSavedQuestions(): Record<string, SavedQuestionEntry> {
  if (typeof window === "undefined" || !window.localStorage) return {};
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.savedQuestions);
    if (!raw) return {};
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return {};
    }
    return parsed as Record<string, SavedQuestionEntry>;
  } catch {
    return {};
  }
}

export function saveSavedQuestions(
  map: Record<string, SavedQuestionEntry>,
): void {
  if (typeof window === "undefined" || !window.localStorage) return;
  try {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.savedQuestions, JSON.stringify(map));
  } catch {
    // ignore storage quota errors
  }
}

export function evaluateQuestionMastery(
  q: QuestionItem,
  userAnswer: string | null | undefined,
): { mastered: boolean; reason?: MistakeFailureReason } {
  const graded = gradeQuestionAnswer(q, userAnswer);
  return { mastered: graded.isMastered, reason: graded.failureReason };
}

export const MAX_QUESTION_NOTE_LENGTH = 280;

export function normalizeQuestionNote(raw: string): string {
  return raw.replace(/\u2014/g, "-").trim().slice(0, MAX_QUESTION_NOTE_LENGTH);
}

export function toggleBookmarkInMap(
  currentMap: Record<string, SavedQuestionEntry>,
  question: QuestionItem,
  lastUserAnswer: string | null = null,
): Record<string, SavedQuestionEntry> {
  const id = getSavedQuestionId(question);
  const existing = currentMap[id];
  const nowISO = new Date().toISOString();
  const next = { ...currentMap };

  if (existing) {
    const nextBookmarked = !existing.isBookmarked;
    if (!nextBookmarked && !existing.isMistake && !existing.userNote) {
      delete next[id];
    } else {
      next[id] = {
        ...existing,
        question,
        isBookmarked: nextBookmarked,
        lastUserAnswer:
          lastUserAnswer !== null ? lastUserAnswer : existing.lastUserAnswer,
        updatedAt: nowISO,
      };
    }
  } else {
    next[id] = {
      id,
      question,
      isMistake: false,
      isBookmarked: true,
      lastUserAnswer,
      wrongCount: 0,
      updatedAt: nowISO,
    };
  }

  return next;
}

export function updateQuestionNoteInMap(
  currentMap: Record<string, SavedQuestionEntry>,
  question: QuestionItem,
  rawNote: string,
  lastUserAnswer: string | null = null,
): Record<string, SavedQuestionEntry> {
  const id = getSavedQuestionId(question);
  const existing = currentMap[id];
  const cleaned = normalizeQuestionNote(rawNote);
  const userNote = cleaned || undefined;
  const nowISO = new Date().toISOString();

  if (!existing && !userNote) return currentMap;

  const next = { ...currentMap };
  if (existing) {
    if (!existing.isMistake && !existing.isBookmarked && !userNote) {
      delete next[id];
      return next;
    }
    const nextBookmarked = userNote && !existing.isMistake ? true : existing.isBookmarked;
    next[id] = {
      ...existing,
      question,
      isBookmarked: nextBookmarked,
      userNote,
      lastUserAnswer: lastUserAnswer !== null ? lastUserAnswer : existing.lastUserAnswer,
      updatedAt: nowISO,
    };
    return next;
  }

  next[id] = {
    id,
    question,
    isMistake: false,
    isBookmarked: true,
    lastUserAnswer,
    wrongCount: 0,
    userNote,
    updatedAt: nowISO,
  };
  return next;
}

export function removeMistakeInMap(
  currentMap: Record<string, SavedQuestionEntry>,
  questionId: string,
): Record<string, SavedQuestionEntry> {
  const existing = currentMap[questionId];
  if (!existing) return currentMap;
  const next = { ...currentMap };
  if (existing.isBookmarked || existing.userNote) {
    next[questionId] = {
      ...existing,
      isMistake: false,
      isBookmarked: existing.isBookmarked || Boolean(existing.userNote),
      failureReason: undefined,
      srsStage: undefined,
      nextReviewAt: undefined,
      lastReviewedAt: undefined,
      updatedAt: new Date().toISOString(),
    };
  } else {
    delete next[questionId];
  }
  return next;
}

export function reconcileQuizResultWithMistakeBank(
  currentMap: Record<string, SavedQuestionEntry>,
  result: QuizResultPayload,
  isMistakeDrill: boolean = false,
  todayISO = toLocalISO(new Date()),
): {
  nextMap: Record<string, SavedQuestionEntry>;
  graduatedCount: number;
  advancedCount: number;
  newlyAddedCount: number;
  dueReviewedCount: number;
  deletedIds: string[];
} {
  const next = { ...currentMap };
  const nowISO = new Date().toISOString();
  let graduatedCount = 0;
  let advancedCount = 0;
  let newlyAddedCount = 0;
  let dueReviewedCount = 0;
  const deletedIds: string[] = [];
  const flaggedSet = new Set(result.flaggedIndices ?? []);

  result.questions.forEach((q, idx) => {
    const id = getSavedQuestionId(q);
    const userAnswer = result.userAnswers[idx] ?? null;
    const { mastered, reason } = evaluateQuestionMastery(q, userAnswer);
    const existing = next[id];
    const wasDueMistake = Boolean(existing?.isMistake && isReviewDue(existing, todayISO));
    const answered = userAnswer !== null && String(userAnswer).trim() !== "";
    const isFlagged = flaggedSet.has(idx);

    if (isMistakeDrill && wasDueMistake && answered) {
      dueReviewedCount += 1;
    }

    if (!mastered) {
      const shouldRecordMistake =
        answered || isFlagged || (isMistakeDrill && Boolean(existing?.isMistake));
      if (!shouldRecordMistake) {
        return;
      }
      if (!existing || !existing.isMistake) {
        newlyAddedCount += 1;
      }
      next[id] = {
        id,
        question: q,
        isMistake: true,
        isBookmarked: existing?.isBookmarked ?? false,
        lastUserAnswer: userAnswer,
        failureReason: reason,
        wrongCount: (existing?.wrongCount ?? 0) + 1,
        userNote: existing?.userNote,
        graduatedAt: undefined,
        updatedAt: nowISO,
        srsStage: 0,
        nextReviewAt: todayISO,
        lastReviewedAt: todayISO,
      };
    } else if (isMistakeDrill && existing?.isMistake && wasDueMistake) {
      const stage = clampSrsStage(existing.nextReviewAt ? existing.srsStage : 0);
      if (stage < 3) {
        advancedCount += 1;
        const date = new Date(`${todayISO}T12:00:00`);
        date.setDate(date.getDate() + getSrsIntervalDays(stage));
        next[id] = {
          ...existing,
          question: q,
          lastUserAnswer: userAnswer,
          updatedAt: nowISO,
          srsStage: NEXT_STAGE[stage as 0 | 1 | 2],
          nextReviewAt: toLocalISO(date),
          lastReviewedAt: todayISO,
        };
        return;
      }
      graduatedCount += 1;
      if (existing.isBookmarked || existing.userNote) {
        next[id] = {
          ...existing,
          question: q,
          isMistake: false,
          isBookmarked: existing.isBookmarked || Boolean(existing.userNote),
          lastUserAnswer: userAnswer,
          failureReason: undefined,
          srsStage: undefined,
          nextReviewAt: undefined,
          lastReviewedAt: todayISO,
          graduatedAt: nowISO,
          updatedAt: nowISO,
        };
      } else {
        delete next[id];
        deletedIds.push(id);
      }
    }
  });

  return {
    nextMap: next,
    graduatedCount,
    advancedCount,
    newlyAddedCount,
    dueReviewedCount,
    deletedIds,
  };
}
