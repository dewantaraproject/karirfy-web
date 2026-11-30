import { beforeEach, describe, expect, it, vi } from "vitest";
import {
  mergeSavedQuestionMaps,
  mergeStarStudioStates,
  sanitizeSavedQuestionsForCloud,
} from "../studyVaultSyncService";
import { createWebLoginQrPayload, parseWebDashboardQr } from "../webAuthSync";
import { deleteQuizDraft, readQuizDraft, writeQuizDraft, type QuizDraft } from "../quizDraft";
import type { PendingOfflineAttempt, QuestionItem, SavedQuestionEntry } from "../../types";

const idbStores = new Map<string, Map<string, unknown>>([
  ["pending_attempts", new Map()],
  ["meta", new Map()],
]);

vi.mock("../offlineStorage", () => ({
  offlineTransaction: async <T,>(
    _storeNames: string[],
    _mode: string,
    fn: (store: (name: string) => {
      get: <V>(key: string) => Promise<V | undefined>;
      getAll: <V>() => Promise<V[]>;
      put: (value: unknown, key: string) => Promise<void>;
      delete: (key: string) => Promise<void>;
      clear: () => Promise<void>;
    }) => Promise<T> | T,
  ) => {
    const getStore = (name: string) => {
      let map = idbStores.get(name);
      if (!map) {
        map = new Map();
        idbStores.set(name, map);
      }
      return {
        get: async <V,>(key: string) => map!.get(key) as V | undefined,
        getAll: async <V,>() => Array.from(map!.values()) as V[],
        put: async (value: unknown, key: string) => {
          map!.set(key, value);
        },
        delete: async (key: string) => {
          map!.delete(key);
        },
        clear: async () => {
          map!.clear();
        },
      };
    };
    return await fn(getStore);
  },
}));

import {
  enqueueOfflineAttempt,
  getPendingOfflineAttempts,
  setOfflineAttemptOwner,
} from "../offlineSyncService";

function makeSampleQuestion(id: string, imageUrl?: string): QuestionItem {
  return {
    id,
    type: "Verbal Reasoning",
    category: "Verbal Reasoning",
    question: `Pertanyaan ${id}`,
    options: [
      { id: "A", text: "Pilihan A" },
      { id: "B", text: "Pilihan B" },
    ],
    correct: "A",
    imageUrl,
  };
}

describe("Session isolation, offline queue safety, vault merge & draft revision guards", () => {
  beforeEach(async () => {
    localStorage.clear();
    idbStores.get("pending_attempts")?.clear();
    idbStores.get("meta")?.clear();
    await setOfflineAttemptOwner(null, true);
  });

  it("preserves offline queue on transient null owner (clear=false), clears on explicit sign-out or user switch", async () => {
    await setOfflineAttemptOwner("user-a", false);
    const pending: PendingOfflineAttempt = {
      localAttemptId: "offline-att-1",
      userId: "user-a",
      attempt: {
        id: "offline-att-1",
        user_id: "user-a",
        attempt_type: "exercise",
        subject_category: "Verbal Reasoning",
        score: 80,
        total_questions: 10,
        correct_answers_count: 8,
        time_taken_seconds: 120,
        created_at: new Date().toISOString(),
      },
      answers: [{ question_id: "q-1", user_answer: "A", is_correct: true }],
    };
    const queued = await enqueueOfflineAttempt(pending);
    expect(queued).toBe(true);

    // Transient auth null without clear=true MUST preserve pending attempts
    await setOfflineAttemptOwner(null, false);
    await setOfflineAttemptOwner("user-a", false);
    const preserved = await getPendingOfflineAttempts("user-a");
    expect(preserved.some((a) => a.localAttemptId === "offline-att-1")).toBe(true);

    // Switching to another authenticated user MUST wipe previous user's queue
    await setOfflineAttemptOwner("user-b", false);
    const afterSwitch = await getPendingOfflineAttempts("user-b");
    expect(afterSwitch).toHaveLength(0);
    expect(idbStores.get("pending_attempts")?.size).toBe(0);
  });

  it("does not resurrect unbookmarked questions or unchecked STAR rubrics on vault merge", () => {
    const q = makeSampleQuestion("q-1");
    const remoteMap: Record<string, SavedQuestionEntry> = {
      "q-1": {
        id: "q-1",
        question: q,
        isMistake: true,
        isBookmarked: true,
        lastUserAnswer: "B",
        userNote: "Catatan lama",
        wrongCount: 1,
        updatedAt: "2026-11-29T10:00:00.000Z",
      },
    };
    const localMap: Record<string, SavedQuestionEntry> = {
      "q-1": {
        id: "q-1",
        question: q,
        isMistake: true,
        isBookmarked: false,
        lastUserAnswer: "B",
        userNote: "",
        wrongCount: 1,
        updatedAt: "2026-11-30T10:00:00.000Z",
      },
    };

    const mergedMap = mergeSavedQuestionMaps(localMap, remoteMap);
    expect(mergedMap["q-1"].isBookmarked).toBe(false);
    expect(mergedMap["q-1"].userNote).toBe("");

    const mergedStar = mergeStarStudioStates(
      {
        stories: {
          s1: {
            id: "s1",
            sourceTitle: "Analis Kebijakan",
            sourceOrg: "Kementerian",
            question: "Q1",
            situation: "S",
            task: "T",
            action: "A",
            result: "R",
          },
        },
        essaySections: { opening: "Teks terbaru" },
        rubricChecks: ["r1"],
        updatedAt: "2026-11-30T10:00:00.000Z",
      },
      {
        stories: {
          s1: {
            id: "s1",
            sourceTitle: "Lama",
            sourceOrg: "Org Lama",
            question: "Q1",
            situation: "S0",
            task: "T0",
            action: "A0",
            result: "R0",
          },
        },
        essaySections: { opening: "Teks lama" },
        rubricChecks: ["r1", "r2", "r3"],
        updatedAt: "2026-11-29T10:00:00.000Z",
      },
    );
    expect(mergedStar.rubricChecks).toEqual(["r1"]);
    expect(mergedStar.stories.s1.sourceTitle).toBe("Analis Kebijakan");
  });

  it("caps saved_questions cloud payload under 450 KB and strips inline data: images", () => {
    const hugeDataUrl = `data:image/png;base64,${"A".repeat(80_000)}`;
    const oversized: Record<string, SavedQuestionEntry> = {};
    for (let i = 0; i < 8; i += 1) {
      const id = `q-big-${i}`;
      oversized[id] = {
        id,
        question: makeSampleQuestion(id, hugeDataUrl),
        isMistake: true,
        isBookmarked: i < 2,
        lastUserAnswer: "B",
        wrongCount: 1,
        updatedAt: new Date(Date.now() - i * 1000).toISOString(),
      };
    }

    const sanitized = sanitizeSavedQuestionsForCloud(oversized);
    expect(JSON.stringify(sanitized).length).toBeLessThanOrEqual(450_000);
    expect(sanitized["q-big-0"].question.imageUrl).toBeUndefined();
  });

  it("rejects untrusted QR origins and accepts allowed Karirfy HTTPS origins", () => {
    const valid = createWebLoginQrPayload("https://karirfy-web.dewantaraproject-id.workers.dev");
    expect(parseWebDashboardQr(JSON.stringify(valid))?.sessionId).toBe(valid.sessionId);

    const evil = { ...valid, origin: "https://evil-phish.example" };
    expect(parseWebDashboardQr(JSON.stringify(evil))).toBeNull();
  });

  it("prevents stale draft revision from overwriting newer revision of the same session", async () => {
    const owner = "user-draft-test";
    await deleteQuizDraft(owner);

    const baseDraft: QuizDraft = {
      sessionId: "sess-1",
      revision: 3,
      config: {
        category: "Verbal Reasoning",
        title: "Verbal Reasoning",
        totalQuestions: 2,
        timeLimit: 10,
        source: "exercise",
      },
      questions: [makeSampleQuestion("q1"), makeSampleQuestion("q2")],
      answers: ["A", "B"],
      flags: [],
      position: 1,
      startedAt: Date.now() - 5000,
      durations: [10, 12],
      fromOfflinePack: false,
      updatedAt: Date.now(),
    };

    await writeQuizDraft(owner, baseDraft, () => true);

    const staleDraft: QuizDraft = {
      ...baseDraft,
      revision: 1,
      answers: ["A", null],
      position: 0,
      updatedAt: baseDraft.updatedAt! - 2000,
    };

    await writeQuizDraft(owner, staleDraft, () => true);
    const loaded = await readQuizDraft(owner);
    expect(loaded?.revision).toBe(3);
    expect(loaded?.answers).toEqual(["A", "B"]);
  });
});
