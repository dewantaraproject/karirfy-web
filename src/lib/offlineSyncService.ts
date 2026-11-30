import type { AttemptRecord, PendingOfflineAttempt, ProfileRecord } from "../types";
import { offlineTransaction } from "./offlineStorage";
import { QUIZ_DRAFT_KEY } from "./quizDraft";
import { supabase } from "./supabase";

const PROFILE_KEY = "study_profile";
type OfflineProfile = Pick<ProfileRecord,
  "id" | "careerGoal" | "target_accuracy" | "tier" | "is_premium" | "premium_expiry_date">;

interface OfflineSession {
  userId: string | null;
  controller: AbortController;
  ready: Promise<void>;
  inFlight?: Promise<AttemptRecord[]>;
  queuedDuringFlush?: boolean;
}

let currentSession: OfflineSession = {
  userId: null, controller: new AbortController(), ready: Promise.resolve(),
};

export function newOfflineAttemptId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(16));
  bytes[6] = (bytes[6] & 0x0f) | 0x40;
  bytes[8] = (bytes[8] & 0x3f) | 0x80;
  const hex = Array.from(bytes, (byte) => byte.toString(16).padStart(2, "0")).join("");
  return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
}

export function setOfflineAttemptOwner(userId: string | null, clear = false): Promise<void> {
  const previous = currentSession;
  if (!clear && previous.userId === userId) return previous.ready;
  previous.controller.abort();
  const isDistinctUserSwitch = Boolean(
    previous.userId && userId && previous.userId !== userId,
  );
  const ready = previous.ready.then(async () => {
    if (clear || isDistinctUserSwitch) {
      await offlineTransaction(["pending_attempts", "meta"], "readwrite", (store) => Promise.all([
        store("pending_attempts").clear(), store("meta").delete(PROFILE_KEY), store("meta").delete(QUIZ_DRAFT_KEY),
      ]));
    }
  }).catch((error) => console.warn("[Karirfy] Gagal membersihkan penyimpanan sesi offline:", error));
  currentSession = { userId, controller: new AbortController(), ready };
  return ready;
}

function sessionFor(userId: string): OfflineSession | undefined {
  return currentSession.userId === userId ? currentSession : undefined;
}

export async function saveOfflineProfile(profile: ProfileRecord): Promise<void> {
  const session = sessionFor(profile.id);
  if (!session) return;
  await session.ready;
  const { id, careerGoal, target_accuracy, tier, is_premium, premium_expiry_date } = profile;
  const cached: OfflineProfile = { id, careerGoal, target_accuracy, tier, is_premium, premium_expiry_date };
  await offlineTransaction(["meta"], "readwrite", (store) => {
    if (!session.controller.signal.aborted) return store("meta").put(cached, PROFILE_KEY);
  });
}

export async function getOfflineProfile(userId: string): Promise<OfflineProfile | undefined> {
  const session = sessionFor(userId);
  if (!session) return undefined;
  await session.ready;
  const profile = await offlineTransaction(["meta"], "readonly", (store) => store("meta").get<OfflineProfile>(PROFILE_KEY));
  if (!session.controller.signal.aborted && profile?.id === userId) return profile;
}

export async function enqueueOfflineAttempt(entry: PendingOfflineAttempt): Promise<boolean> {
  const session = sessionFor(entry.userId);
  if (!session || entry.attempt.user_id !== entry.userId || entry.attempt.id !== entry.localAttemptId) return false;
  await session.ready;
  return offlineTransaction(["pending_attempts"], "readwrite", async (store) => {
    if (session.controller.signal.aborted) return false;
    await store("pending_attempts").put(entry, entry.localAttemptId);
    if (session.inFlight) session.queuedDuringFlush = true;
    return !session.controller.signal.aborted;
  });
}

export async function getPendingOfflineAttempts(userId: string): Promise<PendingOfflineAttempt[]> {
  const session = sessionFor(userId);
  if (!session) return [];
  await session.ready;
  const rows = await offlineTransaction(["pending_attempts"], "readonly", (store) =>
    store("pending_attempts").getAll<PendingOfflineAttempt>());
  return session.controller.signal.aborted ? [] : rows.filter((row) => row.userId === userId);
}

export type OfflineUploadOutcome = "ok" | "retry" | "drop";

const PERMANENT_DB_ERROR_CODES = new Set(["42501", "23503", "22P02", "23514"]);

function isPermanentUploadError(error: { code?: string; status?: number } | null | undefined): boolean {
  if (!error) return false;
  if (error.code && PERMANENT_DB_ERROR_CODES.has(error.code)) return true;
  if (typeof error.status === "number" && error.status >= 400 && error.status < 500 && error.status !== 401 && error.status !== 408 && error.status !== 429) {
    return true;
  }
  return false;
}

export async function uploadOfflineAttemptStatus(entry: PendingOfflineAttempt): Promise<OfflineUploadOutcome> {
  const session = sessionFor(entry.userId);
  if (!session || (typeof navigator !== "undefined" && navigator.onLine === false)) return "retry";
  const transaction = new AbortController();
  const signal = session.controller.signal;
  const abort = () => transaction.abort();
  signal.addEventListener("abort", abort, { once: true });
  const timer = setTimeout(abort, 8000);
  try {
    const { error } = await supabase.from("user_attempts")
      .upsert(entry.attempt, { onConflict: "id", ignoreDuplicates: true })
      .abortSignal(transaction.signal);
    if (transaction.signal.aborted) return "retry";
    if (error) return isPermanentUploadError(error) ? "drop" : "retry";
    if (entry.answers.length === 0) return "ok";

    const saved = await supabase.from("user_attempt_answers").select("question_id")
      .eq("attempt_id", entry.localAttemptId).abortSignal(transaction.signal);
    if (saved.error || transaction.signal.aborted) return "retry";
    const known = new Set((saved.data ?? []).map(({ question_id }) => String(question_id)));
    const remaining = entry.answers.filter(({ question_id }) => {
      if (known.has(question_id)) return false;
      known.add(question_id);
      return true;
    }).map((answer) => ({ ...answer, attempt_id: entry.localAttemptId }));
    if (remaining.length === 0) return "ok";

    const insert = (answers: typeof remaining) => supabase.from("user_attempt_answers")
      .insert(answers).abortSignal(transaction.signal);
    const inserted = await insert(remaining);
    if (inserted.error?.code === "23503" || inserted.error?.code === "22P02") {
      // Built-in sample questions may have no row in the online bank.
      const existing = await supabase.from("questions").select("id")
        .in("id", remaining.map(({ question_id }) => question_id)).abortSignal(transaction.signal);
      if (existing.error || transaction.signal.aborted) return "retry";
      const ids = new Set((existing.data ?? []).map(({ id }) => String(id)));
      const valid = remaining.filter(({ question_id }) => ids.has(question_id));
      if (valid.length === 0) return "ok";
      const validRes = await insert(valid);
      if (validRes.error) return isPermanentUploadError(validRes.error) ? "ok" : "retry";
      return "ok";
    }
    if (inserted.error) return isPermanentUploadError(inserted.error) ? "ok" : "retry";
    return transaction.signal.aborted ? "retry" : "ok";
  } catch {
    return "retry";
  } finally {
    clearTimeout(timer);
    signal.removeEventListener("abort", abort);
  }
}

export async function uploadOfflineAttempt(entry: PendingOfflineAttempt): Promise<boolean> {
  return (await uploadOfflineAttemptStatus(entry)) === "ok";
}

export function flushPendingOfflineAttempts(userId: string): Promise<AttemptRecord[]> {
  const session = sessionFor(userId);
  if (!session || (typeof navigator !== "undefined" && navigator.onLine === false)) return Promise.resolve([]);
  if (session.inFlight) return session.inFlight;
  const flush = async () => {
    const synced: AttemptRecord[] = [];
    if (session.controller.signal.aborted) return synced;
    do {
      session.queuedDuringFlush = false;
      for (const entry of await getPendingOfflineAttempts(userId)) {
        if (session.controller.signal.aborted) break;
        const outcome = await uploadOfflineAttemptStatus(entry);
        if (session.controller.signal.aborted) break;
        if (outcome === "retry") continue;
        await offlineTransaction(["pending_attempts"], "readwrite", (store) => {
          if (!session.controller.signal.aborted) return store("pending_attempts").delete(entry.localAttemptId);
        });
        if (outcome === "ok") synced.push(entry.attempt);
      }
    } while (session.queuedDuringFlush && !session.controller.signal.aborted);
    return synced;
  };
  const crossTabLock = typeof navigator === "undefined" ? undefined : navigator.locks;
  const pending = crossTabLock ? crossTabLock.request("karirfy_attempt_sync", async () => await flush()) : flush();
  const flight = Promise.resolve(pending).catch(() => []).finally(() => { session.inFlight = undefined; });
  session.inFlight = flight;
  return flight;
}
