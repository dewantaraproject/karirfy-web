import type { QuestionItem, QuizSessionConfig } from "../types";
import { offlineTransaction } from "./offlineStorage";

export const QUIZ_DRAFT_KEY = "quiz_draft";
const FALLBACK_STORAGE_KEY = "karirfy_quiz_draft_fallback_v1";

export interface QuizDraft {
  sessionId?: string;
  revision?: number;
  config: QuizSessionConfig;
  questions: QuestionItem[];
  answers: (string | null)[];
  firstAnswers?: (string | null)[];
  answerSwitchCounts?: number[];
  flags: number[];
  position: number;
  startedAt: number;
  durations: number[];
  fromOfflinePack: boolean;
  submittedAnswers?: Record<string, string>;
  remainingSeconds?: number;
  elapsedSeconds?: number;
  updatedAt?: number;
}

function readFallbackDraft(owner: string): QuizDraft | undefined {
  try {
    const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (!raw) return undefined;
    const entry = JSON.parse(raw) as { owner?: string; draft?: QuizDraft };
    if (entry?.owner === owner && entry.draft) return entry.draft;
  } catch {
    // ignore storage errors
  }
  return undefined;
}

function writeFallbackDraft(owner: string, draft: QuizDraft): void {
  try {
    localStorage.setItem(FALLBACK_STORAGE_KEY, JSON.stringify({ owner, draft }));
  } catch {
    // ignore quota errors
  }
}

function deleteFallbackDraft(owner: string): void {
  try {
    const raw = localStorage.getItem(FALLBACK_STORAGE_KEY);
    if (!raw) return;
    const entry = JSON.parse(raw) as { owner?: string };
    if (entry?.owner === owner) localStorage.removeItem(FALLBACK_STORAGE_KEY);
  } catch {
    // ignore
  }
}

export async function readQuizDraft(owner: string): Promise<QuizDraft | undefined> {
  try {
    const entry = await offlineTransaction(["meta"], "readonly", (store) =>
      store("meta").get<{ owner: string; draft: QuizDraft }>(QUIZ_DRAFT_KEY));
    if (entry?.owner === owner && entry.draft) return entry.draft;
  } catch {
    // fallback below
  }
  return readFallbackDraft(owner);
}

function shouldOverwriteDraft(existing: QuizDraft | undefined, incoming: QuizDraft): boolean {
  if (!existing) return true;
  if (existing.sessionId && incoming.sessionId && existing.sessionId === incoming.sessionId) {
    const existingRev = existing.revision ?? 0;
    const incomingRev = incoming.revision ?? 0;
    if (incomingRev < existingRev) return false;
  }
  const existingUpdated = existing.updatedAt ?? 0;
  const incomingUpdated = incoming.updatedAt ?? 0;
  if (
    existing.sessionId &&
    incoming.sessionId &&
    existing.sessionId !== incoming.sessionId &&
    incomingUpdated < existingUpdated
  ) {
    return false;
  }
  return true;
}

export async function writeQuizDraft(
  owner: string,
  draft: QuizDraft,
  isCurrent: () => boolean,
): Promise<void> {
  if (!isCurrent()) return;
  const existingFallback = readFallbackDraft(owner);
  if (!shouldOverwriteDraft(existingFallback, draft)) return;
  writeFallbackDraft(owner, draft);
  try {
    await offlineTransaction(["meta"], "readwrite", async (store) => {
      if (!isCurrent()) return;
      const meta = store("meta");
      const existing = await meta.get<{ owner: string; draft: QuizDraft }>(QUIZ_DRAFT_KEY);
      if (
        existing?.owner === owner &&
        !shouldOverwriteDraft(existing.draft, draft)
      ) {
        return;
      }
      await meta.put({ owner, draft }, QUIZ_DRAFT_KEY);
    });
  } catch {
    // localStorage fallback already written
  }
}

export async function deleteQuizDraft(owner: string): Promise<void> {
  deleteFallbackDraft(owner);
  try {
    await offlineTransaction(["meta"], "readwrite", async (store) => {
      const meta = store("meta");
      const entry = await meta.get<{ owner: string }>(QUIZ_DRAFT_KEY);
      if (entry?.owner === owner) await meta.delete(QUIZ_DRAFT_KEY);
    });
  } catch {
    // ignore
  }
}
