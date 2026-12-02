import type { AttemptRecord, CareerGoal, ExamPlan, SavedQuestionEntry } from "../types";
import type { CvCollectionState } from "./cv";
import type { StarStudioSavedState } from "./interviewStar";
import { loadSavedQuestions, saveSavedQuestions } from "./mistakeBankService";
import {
  DEFAULT_MODULE_PROGRESS,
  loadModuleProgress,
  saveModuleProgress,
  type ModuleProgressState,
} from "./moduleProgressService";
import { enqueueOfflineAttempt, newOfflineAttemptId } from "./offlineSyncService";
import { KIPRAH_STORAGE_KEYS } from "./sessionCleanup";
import {
  EMPTY_PREPARATION,
  loadPreparation,
  savePreparation,
  type PreparationState,
} from "./studyPreparation";
import { pullStudyVault, pushStudyVault } from "./studyVaultSyncService";
import { supabase, withTimeout } from "./supabase";

const UUID_RE = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

export interface GuestLocalSnapshot {
  capturedAt: string;
  attempts: AttemptRecord[];
  savedQuestions: Record<string, SavedQuestionEntry>;
  cvCollection: CvCollectionState;
  cvDraftRaw: string | null;
  starStudio: StarStudioSavedState;
  preparation: PreparationState;
  moduleProgress: ModuleProgressState;
  examPlan: Partial<ExamPlan> | null;
  readArtifacts: string[];
  careerGoal: CareerGoal | null;
}

export interface GuestMigrationResult {
  migratedAttempts: number;
  queuedAttempts: number;
  mergedVault: boolean;
}

function readLocalCvCollection(): { collection: CvCollectionState; cvDraftRaw: string | null } {
  let cvDraftRaw: string | null = null;
  try {
    cvDraftRaw = localStorage.getItem(KIPRAH_STORAGE_KEYS.cvDraft);
  } catch {
    cvDraftRaw = null;
  }
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.cvCollection);
    if (raw) {
      const parsed = JSON.parse(raw) as Partial<CvCollectionState>;
      const items = Array.isArray(parsed?.items) ? parsed.items : [];
      return {
        collection: {
          activeId: typeof parsed?.activeId === "string" ? parsed.activeId : items[0]?.id ?? "",
          items,
        },
        cvDraftRaw,
      };
    }
  } catch {
    // ignore corrupt cv collection
  }
  return { collection: { activeId: "", items: [] }, cvDraftRaw };
}

function readLocalStarStudio(): StarStudioSavedState {
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.starStudio);
    if (!raw) return { stories: {}, essaySections: {}, rubricChecks: [] };
    const parsed = JSON.parse(raw) as Partial<StarStudioSavedState>;
    return {
      stories: parsed.stories && typeof parsed.stories === "object" ? parsed.stories : {},
      essaySections:
        parsed.essaySections && typeof parsed.essaySections === "object"
          ? parsed.essaySections
          : {},
      rubricChecks: Array.isArray(parsed.rubricChecks) ? parsed.rubricChecks : [],
      ...(typeof parsed.updatedAt === "string" ? { updatedAt: parsed.updatedAt } : {}),
    };
  } catch {
    return { stories: {}, essaySections: {}, rubricChecks: [] };
  }
}

function hasStarData(star: StarStudioSavedState): boolean {
  return (
    Object.keys(star.stories ?? {}).length > 0 ||
    Object.keys(star.essaySections ?? {}).length > 0 ||
    (star.rubricChecks ?? []).length > 0
  );
}

function hasPreparationData(prep: PreparationState): boolean {
  return (
    Object.keys(prep.plans ?? {}).length > 0 ||
    Object.keys(prep.skills ?? {}).length > 0 ||
    Object.keys(prep.targets ?? {}).length > 0 ||
    Object.keys(prep.stage ?? {}).length > 0 ||
    (prep.agenda ?? []).length > 0 ||
    (prep.applications ?? []).length > 0
  );
}

function hasModuleProgressData(mod: ModuleProgressState): boolean {
  return (
    (mod.completedModuleIds ?? []).length > 0 ||
    Object.keys(mod.bestScores ?? {}).length > 0 ||
    (mod.bookmarkedModuleIds ?? []).length > 0
  );
}

export function hasMeaningfulGuestData(snapshot: GuestLocalSnapshot): boolean {
  return (
    snapshot.attempts.length > 0 ||
    Object.keys(snapshot.savedQuestions).length > 0 ||
    snapshot.cvCollection.items.length > 0 ||
    Boolean(snapshot.cvDraftRaw) ||
    hasStarData(snapshot.starStudio) ||
    hasPreparationData(snapshot.preparation) ||
    hasModuleProgressData(snapshot.moduleProgress) ||
    Boolean(snapshot.examPlan) ||
    snapshot.readArtifacts.length > 0 ||
    Boolean(snapshot.careerGoal && snapshot.careerGoal !== "CPNS")
  );
}

export function snapshotGuestLocalData(): GuestLocalSnapshot | null {
  if (typeof window === "undefined" || !window.localStorage) return null;

  let attempts: AttemptRecord[] = [];
  try {
    const raw = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestAttempts);
    if (raw) {
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed)) {
        attempts = (parsed as AttemptRecord[]).filter(
          (row) => Boolean(row && typeof row.subject_category === "string"),
        );
      }
    }
  } catch {
    attempts = [];
  }

  const savedQuestions = loadSavedQuestions();
  const { collection: cvCollection, cvDraftRaw } = readLocalCvCollection();
  const starStudio = readLocalStarStudio();
  const preparation = loadPreparation();
  const moduleProgress = loadModuleProgress();

  let examPlan: Partial<ExamPlan> | null = null;
  try {
    const rawPlan = localStorage.getItem(KIPRAH_STORAGE_KEYS.examPlan);
    if (rawPlan) {
      const parsed = JSON.parse(rawPlan);
      if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
        examPlan = parsed as Partial<ExamPlan>;
      }
    }
  } catch {
    examPlan = null;
  }

  let readArtifacts: string[] = [];
  try {
    const rawRead = localStorage.getItem(KIPRAH_STORAGE_KEYS.readArtifacts);
    if (rawRead) {
      const parsed = JSON.parse(rawRead);
      if (Array.isArray(parsed)) {
        readArtifacts = Array.from(new Set(parsed.map(String).filter(Boolean)));
      }
    }
  } catch {
    readArtifacts = [];
  }

  let careerGoal: CareerGoal | null = null;
  try {
    const rawProfile = localStorage.getItem(KIPRAH_STORAGE_KEYS.guestProfile);
    if (rawProfile) {
      const parsed = JSON.parse(rawProfile) as { careerGoal?: unknown };
      if (typeof parsed?.careerGoal === "string" && parsed.careerGoal.trim()) {
        careerGoal = parsed.careerGoal.trim();
      }
    }
  } catch {
    careerGoal = null;
  }

  const snapshot: GuestLocalSnapshot = {
    capturedAt: new Date().toISOString(),
    attempts,
    savedQuestions,
    cvCollection,
    cvDraftRaw,
    starStudio,
    preparation: preparation ?? EMPTY_PREPARATION,
    moduleProgress: moduleProgress ?? DEFAULT_MODULE_PROGRESS,
    examPlan,
    readArtifacts,
    careerGoal,
  };

  return hasMeaningfulGuestData(snapshot) ? snapshot : null;
}

export function restoreGuestSnapshotLocally(snapshot: GuestLocalSnapshot | null): void {
  if (!snapshot || typeof window === "undefined" || !window.localStorage) return;

  if (Object.keys(snapshot.savedQuestions).length > 0) {
    saveSavedQuestions(snapshot.savedQuestions);
  }
  if (snapshot.cvCollection.items.length > 0) {
    try {
      localStorage.setItem(
        KIPRAH_STORAGE_KEYS.cvCollection,
        JSON.stringify(snapshot.cvCollection),
      );
      const active =
        snapshot.cvCollection.items.find((item) => item.id === snapshot.cvCollection.activeId) ??
        snapshot.cvCollection.items[0];
      if (active?.draft) {
        localStorage.setItem(KIPRAH_STORAGE_KEYS.cvDraft, JSON.stringify(active.draft));
      }
    } catch {
      // ignore storage error
    }
  } else if (snapshot.cvDraftRaw) {
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.cvDraft, snapshot.cvDraftRaw);
    } catch {
      // ignore storage error
    }
  }
  if (hasStarData(snapshot.starStudio)) {
    try {
      localStorage.setItem(
        KIPRAH_STORAGE_KEYS.starStudio,
        JSON.stringify(snapshot.starStudio),
      );
    } catch {
      // ignore storage error
    }
  }
  if (hasPreparationData(snapshot.preparation)) {
    savePreparation(snapshot.preparation);
  }
  if (hasModuleProgressData(snapshot.moduleProgress)) {
    saveModuleProgress(snapshot.moduleProgress, { silent: true });
  }
  if (snapshot.examPlan) {
    try {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.examPlan, JSON.stringify(snapshot.examPlan));
    } catch {
      // ignore storage error
    }
  }
  if (snapshot.readArtifacts.length > 0) {
    try {
      localStorage.setItem(
        KIPRAH_STORAGE_KEYS.readArtifacts,
        JSON.stringify(snapshot.readArtifacts),
      );
    } catch {
      // ignore storage error
    }
  }
}

function normalizeGuestAttemptsForUser(
  userId: string,
  attempts: AttemptRecord[],
): AttemptRecord[] {
  const seenIds = new Set<string>();
  const rows: AttemptRecord[] = [];
  for (const att of attempts) {
    if (!att || typeof att.subject_category !== "string" || !att.subject_category.trim()) {
      continue;
    }
    const id =
      typeof att.id === "string" && UUID_RE.test(att.id) && !seenIds.has(att.id)
        ? att.id
        : newOfflineAttemptId();
    seenIds.add(id);
    const totalQuestions = Math.max(0, Math.round(Number(att.total_questions) || 0));
    const correctCount = Math.max(
      0,
      Math.min(totalQuestions || 999, Math.round(Number(att.correct_answers_count) || 0)),
    );
    const score = Math.max(0, Math.min(100, Math.round(Number(att.score) || 0)));
    const timeTaken =
      att.time_taken_seconds !== null &&
      att.time_taken_seconds !== undefined &&
      Number.isFinite(Number(att.time_taken_seconds))
        ? Math.max(0, Math.round(Number(att.time_taken_seconds)))
        : null;
    rows.push({
      id,
      user_id: userId,
      created_at:
        typeof att.created_at === "string" && !Number.isNaN(Date.parse(att.created_at))
          ? att.created_at
          : new Date().toISOString(),
      attempt_type: att.attempt_type === "assessment" ? "assessment" : "exercise",
      subject_category: att.subject_category.trim().slice(0, 120),
      score,
      total_questions: totalQuestions,
      correct_answers_count: correctCount,
      time_taken_seconds: timeTaken,
    });
  }
  return rows;
}

export async function migrateGuestSnapshotToAccount(
  userId: string,
  snapshot: GuestLocalSnapshot | null,
): Promise<GuestMigrationResult> {
  if (!userId || !snapshot) {
    return { migratedAttempts: 0, queuedAttempts: 0, mergedVault: false };
  }

  restoreGuestSnapshotLocally(snapshot);

  let migratedAttempts = 0;
  let queuedAttempts = 0;
  const normalizedRows = normalizeGuestAttemptsForUser(userId, snapshot.attempts);

  if (normalizedRows.length > 0) {
    let uploaded = false;
    try {
      const { error } = await withTimeout(
        supabase
          .from("user_attempts")
          .upsert(normalizedRows, { onConflict: "id", ignoreDuplicates: true }),
        6000,
      );
      if (!error) {
        uploaded = true;
        migratedAttempts = normalizedRows.length;
      }
    } catch {
      uploaded = false;
    }

    if (!uploaded) {
      for (const row of normalizedRows) {
        const queued = await enqueueOfflineAttempt({
          localAttemptId: row.id,
          userId,
          attempt: row,
          answers: [],
        }).catch(() => false);
        if (queued) queuedAttempts += 1;
      }
    }
  }

  let mergedVault = false;
  try {
    const pulled = await pullStudyVault(userId);
    const pushed = await pushStudyVault(userId);
    mergedVault = Boolean(pulled || pushed);
  } catch {
    mergedVault = false;
  }

  try {
    localStorage.removeItem(KIPRAH_STORAGE_KEYS.guestMode);
    localStorage.removeItem(KIPRAH_STORAGE_KEYS.guestAttempts);
    localStorage.removeItem(KIPRAH_STORAGE_KEYS.guestProfile);
  } catch {
    // ignore storage cleanup error
  }

  return {
    migratedAttempts,
    queuedAttempts,
    mergedVault,
  };
}
