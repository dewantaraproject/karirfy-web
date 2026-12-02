import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { EMPTY_CV, loadCvCollection, saveCvCollection } from "../cv";
import {
  migrateGuestSnapshotToAccount,
  snapshotGuestLocalData,
} from "../guestMigration";
import { loadStarStudioState, saveStarStudioState } from "../interviewStar";
import { loadSavedQuestions, saveSavedQuestions } from "../mistakeBankService";
import { clearAllLocalUserSessionData, KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import { setStudyVaultOwner } from "../studyVaultSyncService";
import { supabase } from "../supabase";
import type { AttemptRecord, SavedQuestionEntry } from "../../types";

describe("Lossless Guest-to-Account Migration", () => {
  beforeEach(() => {
    localStorage.clear();
    sessionStorage.clear();
    setStudyVaultOwner(null);
  });

  afterEach(() => {
    vi.restoreAllMocks();
    localStorage.clear();
    sessionStorage.clear();
    setStudyVaultOwner(null);
  });

  it("snapshots guest attempts, Mistake Bank SRS, CV Studio drafts, STAR notes, examPlan, readArtifacts, and careerGoal, then losslessly migrates and merges them after local sandbox clear", async () => {
    const guestAttempts: AttemptRecord[] = [
      {
        id: "guest-local-1",
        user_id: "guest",
        created_at: "2026-12-02T03:00:00.000Z",
        attempt_type: "exercise",
        subject_category: "Verbal Reasoning",
        score: 85,
        total_questions: 20,
        correct_answers_count: 17,
        time_taken_seconds: 420,
      },
    ];

    const guestMistake: Record<string, SavedQuestionEntry> = {
      "q-guest-1": {
        id: "q-guest-1",
        question: {
          id: "q-guest-1",
          type: "Verbal Reasoning",
          question: "Contoh soal tamu untuk migrasi",
          options: [
            { id: "a", text: "Opsi A" },
            { id: "b", text: "Opsi B" },
          ],
          correct: "a",
        },
        isMistake: true,
        isBookmarked: true,
        lastUserAnswer: "b",
        wrongCount: 1,
        updatedAt: "2026-12-02T03:05:00.000Z",
        userNote: "Cek premis utama",
      },
    };

    const guestDraft = {
      ...EMPTY_CV,
      name: "Sinta Guest",
      headline: "Analis Kebijakan",
    };

    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestAttempts, JSON.stringify(guestAttempts));
    localStorage.setItem(
      KIPRAH_STORAGE_KEYS.guestProfile,
      JSON.stringify({ id: "guest", name: "Mode Tamu", careerGoal: "BUMN" }),
    );
    localStorage.setItem(
      KIPRAH_STORAGE_KEYS.examPlan,
      JSON.stringify({ examDate: "2026-09-15", dailyMinutesGoal: 45 }),
    );
    localStorage.setItem(KIPRAH_STORAGE_KEYS.readArtifacts, JSON.stringify(["art-1", "art-2"]));
    saveSavedQuestions(guestMistake);
    saveCvCollection(
      {
        activeId: "cv-guest-1",
        items: [
          {
            id: "cv-guest-1",
            title: "CV BUMN Sinta",
            updatedAt: "2026-12-02T03:10:00.000Z",
            draft: guestDraft,
          },
        ],
      },
      { silent: true },
    );
    saveStarStudioState(
      {
        stories: {
          "star-guest": {
            id: "star-guest",
            sourceTitle: "Koordinator Proyek",
            sourceOrg: "Unit Riset",
            question: "Ceritakan tantangan",
            situation: "S",
            task: "T",
            action: "A",
            result: "R",
          },
        },
        essaySections: { opening: "Esai tamu" },
        rubricChecks: ["r1"],
        updatedAt: "2026-12-02T03:12:00.000Z",
      },
      { silent: true },
    );

    const snapshot = snapshotGuestLocalData();
    expect(snapshot).not.toBeNull();
    expect(snapshot!.attempts).toHaveLength(1);
    expect(snapshot!.savedQuestions["q-guest-1"].userNote).toBe("Cek premis utama");
    expect(snapshot!.cvCollection.items[0].draft.name).toBe("Sinta Guest");
    expect(snapshot!.careerGoal).toBe("BUMN");
    expect(snapshot!.readArtifacts).toEqual(["art-1", "art-2"]);

    // Simulate AuthContext clearing guest sandbox before establishing real user owner
    clearAllLocalUserSessionData({ preserveTheme: true, preserveAuthSession: true });
    expect(loadSavedQuestions()).toEqual({});
    expect(loadCvCollection().items).toHaveLength(0);

    const userId = "11111111-2222-4333-8444-555555555555";
    setStudyVaultOwner(userId);

    const upsertedAttempts: Array<Record<string, unknown>> = [];
    const upsertedVaults: Array<Record<string, unknown>> = [];

    const remoteExistingMistake: SavedQuestionEntry = {
      id: "q-remote-1",
      question: {
        id: "q-remote-1",
        type: "National Foundation",
        question: "Soal lama di cloud",
        options: [
          { id: "a", text: "A" },
          { id: "b", text: "B" },
        ],
        correct: "a",
      },
      isMistake: true,
      isBookmarked: false,
      lastUserAnswer: "b",
      wrongCount: 2,
      updatedAt: "2026-12-01T10:00:00.000Z",
    };

    vi.spyOn(supabase, "from").mockImplementation((table: string) => {
      if (table === "user_attempts") {
        return {
          upsert: (rows: Array<Record<string, unknown>>) => {
            upsertedAttempts.push(...rows);
            return Promise.resolve({ error: null });
          },
        } as unknown as ReturnType<typeof supabase.from>;
      }
      if (table === "user_study_vault") {
        return {
          select: () => ({
            eq: () => ({
              abortSignal: () => ({
                maybeSingle: () =>
                  Promise.resolve({
                    data: {
                      user_id: userId,
                      cv_collection: { activeId: "", items: [] },
                      cv_updated_at: "2026-12-01T10:00:00.000Z",
                      study_preparation: null,
                      preparation_updated_at: null,
                      star_studio: null,
                      star_updated_at: null,
                      saved_questions: { "q-remote-1": remoteExistingMistake },
                      saved_questions_updated_at: "2026-12-01T10:00:00.000Z",
                    },
                    error: null,
                  }),
              }),
            }),
          }),
          upsert: (payload: Record<string, unknown>) => ({
            abortSignal: () => {
              upsertedVaults.push(payload);
              return Promise.resolve({ error: null });
            },
          }),
        } as unknown as ReturnType<typeof supabase.from>;
      }
      return {
        upsert: () => Promise.resolve({ error: null }),
      } as unknown as ReturnType<typeof supabase.from>;
    });

    const outcome = await migrateGuestSnapshotToAccount(userId, snapshot);

    expect(outcome.migratedAttempts).toBe(1);
    expect(outcome.mergedVault).toBe(true);
    expect(upsertedAttempts).toHaveLength(1);
    expect(upsertedAttempts[0].user_id).toBe(userId);
    expect(upsertedAttempts[0].subject_category).toBe("Verbal Reasoning");
    expect(upsertedAttempts[0].score).toBe(85);
    expect(String(upsertedAttempts[0].id)).toMatch(
      /^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i,
    );

    // Local storage MUST contain BOTH migrated guest mistake and existing remote mistake
    const mergedSaved = loadSavedQuestions();
    expect(mergedSaved["q-guest-1"]?.userNote).toBe("Cek premis utama");
    expect(mergedSaved["q-remote-1"]?.wrongCount).toBe(2);

    // CV Studio draft & STAR Studio story preserved
    const restoredCv = loadCvCollection();
    expect(restoredCv.items).toHaveLength(1);
    expect(restoredCv.items[0].draft.name).toBe("Sinta Guest");
    expect(loadStarStudioState().stories["star-guest"]?.sourceTitle).toBe("Koordinator Proyek");

    // Cloud push persisted merged vault
    expect(upsertedVaults).toHaveLength(1);
    expect(upsertedVaults[0].user_id).toBe(userId);

    // Guest keys cleaned
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode)).toBeNull();
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestAttempts)).toBeNull();
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestProfile)).toBeNull();
  });

  it("returns null snapshot when guest session has no meaningful data", () => {
    expect(snapshotGuestLocalData()).toBeNull();
  });

  it("preserves karirfy_pending_ref_code across clearAllLocalUserSessionData when preserveAuthSession is true", () => {
    localStorage.setItem("karirfy_pending_ref_code", "KRF-AB12CD");
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    clearAllLocalUserSessionData({ preserveTheme: true, preserveAuthSession: true });

    expect(localStorage.getItem("karirfy_pending_ref_code")).toBe("KRF-AB12CD");
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode)).toBeNull();
  });
});
