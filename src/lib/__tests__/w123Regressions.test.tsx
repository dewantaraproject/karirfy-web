import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vitest";
import { FALLBACK_QUESTIONS } from "../../data/questionBank/fallbackQuestions";
import { visualExerciseBank } from "../../data/questionBank/visualExercises";
import { deduplicateQuestionContent } from "../questionService";
import { shuffleQuestionOptions } from "../questionOptions";
import { normalizeSupabaseQuestionRow } from "../questionRows";
import { gradeQuestionAnswer, isWeightedQuestion } from "../examTaxonomy";
import { computeOfficialScoreSummary, evaluateQuizSession } from "../quizGrading";
import { findPrimaryModuleForMistake, findRecommendedModulesForTopic } from "../moduleRemediation";
import { computeAnswerSwitchForensics } from "../statsAnalytics";
import {
  evaluateQuestionMastery,
  loadSavedQuestions,
  loadSavedQuestionTombstones,
  reconcileQuizResultWithMistakeBank,
  recordSavedQuestionTombstone,
  saveSavedQuestions,
} from "../mistakeBankService";
import {
  mergeSavedQuestionMaps,
  mergeSavedQuestionTombstones,
  pushStudyVault,
  setStudyVaultOwner,
} from "../studyVaultSyncService";
import { isQuotaExemptAttempt } from "../tierAccess";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import type { QuestionItem, QuizResultPayload, SavedQuestionEntry } from "../../types";

const STUDY_OWNER_KEY = "karirfy_study_owner";

const idbMeta = new Map<string, unknown>();
let failNextIdbDelete = false;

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
    const storeApi = () => ({
      get: async <V,>(key: string) => idbMeta.get(key) as V | undefined,
      getAll: async <V,>() => Array.from(idbMeta.values()) as V[],
      put: async (value: unknown, key: string) => {
        idbMeta.set(key, value);
      },
      delete: async (key: string) => {
        if (failNextIdbDelete) {
          failNextIdbDelete = false;
          throw new Error("Simulated aborted IDB delete");
        }
        idbMeta.delete(key);
      },
      clear: async () => {
        idbMeta.clear();
      },
    });
    return await fn(storeApi);
  },
}));

const capturedVaultPayloads: Record<string, unknown>[] = [];

vi.mock("../supabase", () => ({
  supabase: {
    auth: {
      getSession: async () => ({ data: { session: null }, error: null }),
      onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
      signOut: async () => ({ error: null }),
    },
    from: (table: string) => ({
      upsert: (payload: Record<string, unknown>) => {
        if (table === "user_study_vault") {
          capturedVaultPayloads.push(payload);
        }
        return {
          abortSignal: async () => ({ error: null }),
        };
      },
      select: () => ({
        eq: () => ({
          maybeSingle: async () => ({ data: null, error: null }),
          abortSignal: () => ({ maybeSingle: async () => ({ data: null, error: null }) }),
        }),
      }),
    }),
    storage: {
      from: () => ({
        list: async () => ({ data: [], error: null }),
        remove: async () => ({ data: null, error: null }),
      }),
    },
  },
  getSafeSession: async () => ({ session: null, user: null }),
  readOfflineAuthUser: () => null,
  withTimeout: async <T,>(promise: PromiseLike<T>) => await promise,
  signOutSupabase: async () => {},
  deleteRemoteAccount: async () => {},
}));

import { QUIZ_DRAFT_KEY, deleteQuizDraft, readQuizDraft, writeQuizDraft, type QuizDraft } from "../quizDraft";
import { AuthProvider, useAuth } from "../../contexts/AuthContext";

function makeBinaryQuestion(id: string, type: string, correct = "a"): QuestionItem {
  return {
    id,
    type,
    category: type,
    question: `Pertanyaan ${id}`,
    options: [
      { id: "a", text: "Pilihan A" },
      { id: "b", text: "Pilihan B" },
      { id: "c", text: "Pilihan C" },
      { id: "d", text: "Pilihan D" },
      { id: "e", text: "Pilihan E" },
    ],
    correct,
    discussion: "Pembahasan soal.",
  };
}

function makeWeightedQuestion(id: string, type = "Work Personality"): QuestionItem {
  return {
    id,
    type,
    category: type,
    question: `Kasus SJT ${id}`,
    options: [
      { id: "a", text: "Skor 5" },
      { id: "b", text: "Skor 4" },
      { id: "c", text: "Skor 3" },
      { id: "d", text: "Skor 2" },
      { id: "e", text: "Skor 1" },
    ],
    correct: "a",
    scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    discussion: "Urutan nilai 5 sampai 1.",
  };
}

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
});

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  idbMeta.clear();
  failNextIdbDelete = false;
  capturedVaultPayloads.length = 0;
});

afterEach(() => {
  document.body.innerHTML = "";
  setStudyVaultOwner(null);
});

describe("Wave 1-3 Karirfy Web Regression Suite", () => {
  it("ensures all FALLBACK_QUESTIONS have unique options (including cpns26_bi_21) and visualExercises has 120/120 unique analytical items", () => {
    const bi21 = FALLBACK_QUESTIONS.find((q) => q.id === "cpns26_bi_21");
    expect(bi21).toBeDefined();
    const bi21Norm = bi21!.options.map((o) => o.text.trim().toLowerCase());
    expect(new Set(bi21Norm).size).toBe(bi21!.options.length);

    for (const q of FALLBACK_QUESTIONS) {
      const normalized = q.options.map((o) => o.text.trim().toLowerCase());
      expect(new Set(normalized).size, `Duplicate option found in ${q.id}`).toBe(q.options.length);
    }

    const analytical = visualExerciseBank["Penalaran Analitis & Data"];
    expect(analytical.length).toBe(120);
    const dedupedAnalytical = deduplicateQuestionContent(analytical);
    expect(dedupedAnalytical.length).toBe(120);
  });

  it("leaves Gambar A..E and figural-odd-one questions unshuffled in shuffleQuestionOptions", () => {
    const deterministicReverse = () => 0.1;

    const gambarQuestion: QuestionItem = {
      id: "fig-gambar-1",
      type: "Abstract Reasoning",
      question: "Tentukan gambar berikutnya pada seri berikut.",
      options: [
        { id: "a", text: "Gambar A" },
        { id: "b", text: "Gambar B" },
        { id: "c", text: "Gambar C" },
        { id: "d", text: "Gambar D" },
        { id: "e", text: "Gambar E" },
      ],
      correct: "c",
    };

    const oddOneQuestion: QuestionItem = {
      id: "fig-odd-1",
      type: "Abstract Reasoning",
      question: "Pilih pola yang berbeda dari empat pola lainnya.",
      options: [
        { id: "a", text: "Pola 1" },
        { id: "b", text: "Pola 2" },
        { id: "c", text: "Pola 3" },
        { id: "d", text: "Pola 4" },
        { id: "e", text: "Pola 5" },
      ],
      correct: "d",
      visual: {
        kind: "figural-odd-one",
        caption: "Cari gambar berbeda",
        choices: [],
      } as unknown as QuestionItem["visual"],
    };

    const resGambar = shuffleQuestionOptions(gambarQuestion, deterministicReverse);
    expect(resGambar.options.map((o) => o.id)).toEqual(["a", "b", "c", "d", "e"]);
    expect(resGambar.sourceOptionOrder).toBeUndefined();

    const resOdd = shuffleQuestionOptions(oddOneQuestion, deterministicReverse);
    expect(resOdd.options.map((o) => o.id)).toEqual(["a", "b", "c", "d", "e"]);
    expect(resOdd.sourceOptionOrder).toBeUndefined();
  });

  it("grades binary { score: 0|1 } option rows as binary isCorrect: true (not 1/5 weighted)", () => {
    const normalized = normalizeSupabaseQuestionRow({
      id: "supa-bin-1",
      type: "Verbal Reasoning",
      question: "Pilih padanan kata yang tepat.",
      question_format: "binary",
      options: {
        A: { text: "Salah", score: 0 },
        B: { text: "Benar", score: 1 },
        C: { text: "Salah lagi", score: 0 },
      },
      correct_answer: " B ",
    });

    expect(normalized.correct).toBe("b");
    expect(normalized.scores).toBeUndefined();
    expect(isWeightedQuestion(normalized)).toBe(false);

    const gradedRight = gradeQuestionAnswer(normalized, "b");
    expect(gradedRight.isWeighted).toBe(false);
    expect(gradedRight.isCorrect).toBe(true);
    expect(gradedRight.isMastered).toBe(true);
    expect(gradedRight.earnedPoints).toBe(1);
    expect(gradedRight.maxPoints).toBe(1);

    const gradedWrong = gradeQuestionAnswer(normalized, "a");
    expect(gradedWrong.isCorrect).toBe(false);
    expect(gradedWrong.isMastered).toBe(false);
    expect(gradedWrong.earnedPoints).toBe(0);
  });

  it("grades single-subtest SKD PG (TWK 30 / TIU 35 / TKP 45), guards Smart Remediation, and scales mixed BUMN switch forensics", () => {
    const twk30 = Array.from({ length: 30 }, (_, i) => makeBinaryQuestion(`twk-${i}`, "National Foundation"));
    const twkPassAns = [...Array.from({ length: 13 }, () => "a"), ...Array.from({ length: 17 }, () => "b")];
    const twkFailAns = [...Array.from({ length: 12 }, () => "a"), ...Array.from({ length: 18 }, () => "b")];
    const twkPass = computeOfficialScoreSummary("TWK Pendalaman (30 Soal)", twk30, twkPassAns, { cpnsQuotaTrack: "umum" });
    const twkFail = computeOfficialScoreSummary("TWK Pendalaman (30 Soal)", twk30, twkFailAns, { cpnsQuotaTrack: "umum" });
    expect(twkPass?.totalPoints).toBe(65);
    expect(twkPass?.maxPoints).toBe(150);
    expect(twkPass?.passed).toBe(true);
    expect(twkFail?.totalPoints).toBe(60);
    expect(twkFail?.passed).toBe(false);

    const tiu35 = Array.from({ length: 35 }, (_, i) => makeBinaryQuestion(`tiu-${i}`, "Quantitative Reasoning"));
    const tiu16Right = [...Array.from({ length: 16 }, () => "a"), ...Array.from({ length: 19 }, () => "b")];
    const tiuUmum = computeOfficialScoreSummary("TIU Lengkap (35 Soal)", tiu35, tiu16Right, { cpnsQuotaTrack: "umum" });
    const tiuCumlaude = computeOfficialScoreSummary("TIU Lengkap (35 Soal)", tiu35, tiu16Right, { cpnsQuotaTrack: "cumlaude_diaspora" });
    const tiuDisabilitas = computeOfficialScoreSummary("TIU Lengkap (35 Soal)", tiu35, tiu16Right, { cpnsQuotaTrack: "disabilitas_papua" });
    expect(tiuUmum?.totalPoints).toBe(80);
    expect(tiuUmum?.passed).toBe(true);
    expect(tiuCumlaude?.passed).toBe(false);
    expect(tiuDisabilitas?.passed).toBe(true);

    const tkp45 = Array.from({ length: 45 }, (_, i) => makeWeightedQuestion(`tkp-${i}`, "Work Personality"));
    // 45 * 4 = 180 >= 166 (pass); 30 * 4 + 15 * 3 = 165 < 166 (fail)
    const tkpPassAns = Array.from({ length: 45 }, () => "b");
    const tkpFailAns = [...Array.from({ length: 30 }, () => "b"), ...Array.from({ length: 15 }, () => "c")];
    const tkpPass = computeOfficialScoreSummary("TKP 6 Aspek (45 Soal)", tkp45, tkpPassAns, { cpnsQuotaTrack: "umum" });
    const tkpFail = computeOfficialScoreSummary("TKP 6 Aspek (45 Soal)", tkp45, tkpFailAns, { cpnsQuotaTrack: "umum" });
    expect(tkpPass?.totalPoints).toBe(180);
    expect(tkpPass?.maxPoints).toBe(225);
    expect(tkpPass?.passed).toBe(true);
    expect(tkpFail?.totalPoints).toBe(165);
    expect(tkpFail?.passed).toBe(false);

    // Smart Remediation: "hubungan" must NOT trigger "bunga" -> mod-03-persentase-diskon
    const hubunganMods = findRecommendedModulesForTopic(
      "Situational Judgement",
      "Bagaimana menjaga hubungan kerja yang harmonis antar rekan tim?",
      3,
    );
    expect(hubunganMods.some((m) => m.id === "mod-03-persentase-diskon")).toBe(false);
    const primaryHubungan = findPrimaryModuleForMistake(
      "Situational Judgement",
      "Menjaga hubungan komunikasi efektif di kantor.",
    );
    expect(primaryHubungan?.id).not.toBe("mod-03-persentase-diskon");

    // computeAnswerSwitchForensics mixed BUMN scale: binary step = 5 when mixed with weighted AKHLAK
    const bumnQ1 = makeBinaryQuestion("bumn-bin-1", "Quantitative Reasoning", "a");
    const bumnQ2 = makeWeightedQuestion("bumn-akhlak-1", "Core Values AKHLAK");
    const mixedResult: QuizResultPayload = {
      ...evaluateQuizSession([bumnQ1, bumnQ2], ["a", "b"], [], 60, 600, "assessment", "Latihan Campuran BUMN"),
      officialSummary: undefined,
      firstAnswers: ["b", "a"], // Q1: wrong -> right (+5), Q2: 5 -> 4 (-1) => net +4 poin
      answerSwitchCounts: [1, 1],
    };
    const forensics = computeAnswerSwitchForensics(mixedResult);
    expect(forensics).not.toBeNull();
    expect(forensics!.switchedCount).toBe(2);
    expect(forensics!.pointUnit).toBe("poin");
    expect(forensics!.netPointDelta).toBe(4);
    expect(forensics!.verdict).toBe("helpful");
  });

  it("picks higher revision/updatedAt between IDB and localStorage in readQuizDraft and respects deleted tombstone", async () => {
    const owner = "qa-owner-draft";
    const baseDraft: QuizDraft = {
      sessionId: "sess-merge",
      revision: 2,
      config: {
        category: "Verbal Reasoning",
        title: "Verbal Reasoning",
        totalQuestions: 2,
        timeLimit: 10,
        source: "exercise",
      },
      questions: [makeBinaryQuestion("d1", "Verbal Reasoning"), makeBinaryQuestion("d2", "Verbal Reasoning")],
      answers: ["a", null],
      flags: [],
      position: 0,
      startedAt: 1_700_000_000_000,
      durations: [5, 0],
      fromOfflinePack: false,
      updatedAt: 1_700_000_010_000,
    };

    // Case 1: IDB has older revision (2), localStorage fallback has newer revision (5)
    idbMeta.set(QUIZ_DRAFT_KEY, { owner, draft: baseDraft });
    localStorage.setItem(
      "karirfy_quiz_draft_fallback_v1",
      JSON.stringify({
        owner,
        draft: { ...baseDraft, revision: 5, answers: ["a", "b"], position: 1, updatedAt: 1_700_000_005_000 },
      }),
    );
    const chosenRev = await readQuizDraft(owner);
    expect(chosenRev?.revision).toBe(5);
    expect(chosenRev?.answers).toEqual(["a", "b"]);

    // Case 2: Different sessions, IDB has newer updatedAt than localStorage
    const newerIdbDraft: QuizDraft = {
      ...baseDraft,
      sessionId: "sess-newer-idb",
      revision: 1,
      answers: ["b", "b"],
      updatedAt: 1_700_000_090_000,
    };
    idbMeta.set(QUIZ_DRAFT_KEY, { owner, draft: newerIdbDraft });
    const chosenUpdated = await readQuizDraft(owner);
    expect(chosenUpdated?.sessionId).toBe("sess-newer-idb");
    expect(chosenUpdated?.answers).toEqual(["b", "b"]);

    // Case 3: Deleted tombstone suppresses stale IDB draft even if async IDB delete aborted
    await writeQuizDraft(owner, { ...newerIdbDraft, updatedAt: Date.now() - 1000 }, () => true);
    failNextIdbDelete = true;
    await deleteQuizDraft(owner);
    expect(idbMeta.has(QUIZ_DRAFT_KEY)).toBe(true);
    const afterDelete = await readQuizDraft(owner);
    expect(afterDelete).toBeUndefined();
  });

  it("enforces deterministic 4-stage SRS (+1/+3/+7), wrong-answer reset, TKP 4/5 suboptimal_sjt, tombstone sync isolation, exitGuestMode cleanup, and SRS quota exemption", async () => {
    const qBin = makeBinaryQuestion("srs-det-1", "Verbal Reasoning", "a");
    const qTkp = makeWeightedQuestion("srs-tkp-1", "Work Personality");

    // TKP 4/5 -> suboptimal_sjt
    const tkp4Mastery = evaluateQuestionMastery(qTkp, "b");
    expect(tkp4Mastery.mastered).toBe(false);
    expect(tkp4Mastery.reason).toBe("suboptimal_sjt");

    // Initial wrong attempt -> stage 0, due immediately
    const initialFail = evaluateQuizSession([qBin, qTkp], ["b", "b"], [], 30, 300, "exercise", "Latihan");
    const step0 = reconcileQuizResultWithMistakeBank({}, initialFail, false, "2026-12-01");
    expect(step0.newlyAddedCount).toBe(2);
    expect(step0.nextMap["srs-det-1"]?.srsStage).toBe(0);
    expect(step0.nextMap["srs-det-1"]?.nextReviewAt).toBe("2026-12-01");
    expect(step0.nextMap["srs-tkp-1"]?.failureReason).toBe("suboptimal_sjt");

    // Stage 0 -> 1 (+1 day => 2026-12-02)
    const drillPass = evaluateQuizSession([qBin], ["a"], [], 15, 120, "exercise", "Review Jatuh Tempo SRS (1 Soal)");
    const step1 = reconcileQuizResultWithMistakeBank(step0.nextMap, drillPass, true, "2026-12-01");
    expect(step1.advancedCount).toBe(1);
    expect(step1.nextMap["srs-det-1"]?.srsStage).toBe(1);
    expect(step1.nextMap["srs-det-1"]?.nextReviewAt).toBe("2026-12-02");

    // Stage 1 -> 2 (+3 days => 2026-12-05)
    const step2 = reconcileQuizResultWithMistakeBank(step1.nextMap, drillPass, true, "2026-12-02");
    expect(step2.advancedCount).toBe(1);
    expect(step2.nextMap["srs-det-1"]?.srsStage).toBe(2);
    expect(step2.nextMap["srs-det-1"]?.nextReviewAt).toBe("2026-12-05");

    // Stage 2 -> 3 (+7 days => 2026-12-12)
    const step3 = reconcileQuizResultWithMistakeBank(step2.nextMap, drillPass, true, "2026-12-05");
    expect(step3.advancedCount).toBe(1);
    expect(step3.nextMap["srs-det-1"]?.srsStage).toBe(3);
    expect(step3.nextMap["srs-det-1"]?.nextReviewAt).toBe("2026-12-12");

    // Wrong answer at stage 3 resets cleanly back to stage 0
    const drillFail = evaluateQuizSession([qBin], ["c"], [], 15, 120, "exercise", "Review Jatuh Tempo SRS (1 Soal)");
    const resetRes = reconcileQuizResultWithMistakeBank(step3.nextMap, drillFail, true, "2026-12-12");
    expect(resetRes.nextMap["srs-det-1"]?.srsStage).toBe(0);
    expect(resetRes.nextMap["srs-det-1"]?.nextReviewAt).toBe("2026-12-12");
    expect(resetRes.nextMap["srs-det-1"]?.wrongCount).toBe(2);

    // Stage 3 pass graduates and records deletedIds when unbookmarked/unnoted
    const gradRes = reconcileQuizResultWithMistakeBank(step3.nextMap, drillPass, true, "2026-12-12");
    expect(gradRes.graduatedCount).toBe(1);
    expect(gradRes.nextMap["srs-det-1"]).toBeUndefined();
    expect(gradRes.deletedIds).toEqual(["srs-det-1"]);

    // mergeSavedQuestionMaps tombstone anti-resurrection + clean saved_questions payload
    const remoteEntry: SavedQuestionEntry = {
      id: "srs-det-1",
      question: qBin,
      isMistake: true,
      isBookmarked: false,
      lastUserAnswer: "b",
      wrongCount: 1,
      updatedAt: "2026-12-01T08:00:00.000Z",
    };
    const keepEntry: SavedQuestionEntry = {
      id: "srs-keep-1",
      question: qTkp,
      isMistake: true,
      isBookmarked: true,
      lastUserAnswer: "b",
      wrongCount: 1,
      updatedAt: "2026-12-01T09:00:00.000Z",
    };
    const tombstones = mergeSavedQuestionTombstones(
      { "srs-det-1": "2026-12-01T10:00:00.000Z" },
      {},
      Date.parse("2026-12-02T00:00:00.000Z"),
    );
    const merged = mergeSavedQuestionMaps({ "srs-keep-1": keepEntry }, { "srs-det-1": remoteEntry }, tombstones);
    expect(merged["srs-det-1"]).toBeUndefined();
    expect(merged["srs-keep-1"]).toBeDefined();

    // Verify pushStudyVault writes tombstones to study_preparation ONLY, never into saved_questions
    saveSavedQuestions(merged);
    recordSavedQuestionTombstone("srs-det-1", new Date().toISOString());
    setStudyVaultOwner("user-vault-1");
    await pushStudyVault("user-vault-1");
    expect(capturedVaultPayloads.length).toBe(1);
    const pushed = capturedVaultPayloads[0] as {
      saved_questions: Record<string, SavedQuestionEntry>;
      study_preparation: { savedQuestionTombstones?: Record<string, string> };
    };
    expect(pushed.saved_questions["srs-det-1"]).toBeUndefined();
    expect(Object.keys(pushed.saved_questions)).toEqual(["srs-keep-1"]);
    expect(pushed.study_preparation.savedQuestionTombstones?.["srs-det-1"]).toBeDefined();

    // isQuotaExemptAttempt for Due SRS Reviews
    expect(
      isQuotaExemptAttempt({
        attempt_type: "exercise",
        subject_category: "Review Jatuh Tempo SRS (5 Soal)",
      }),
    ).toBe(true);

    // exitGuestMode local cleanup (wipes guest mistakes/tombstones, preserves theme)
    localStorage.setItem(KIPRAH_STORAGE_KEYS.theme, "dark");
    let authHandle: ReturnType<typeof useAuth> | null = null;
    const Probe = () => {
      authHandle = useAuth();
      return null;
    };
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    await act(async () => {
      root.render(
        <AuthProvider>
          <Probe />
        </AuthProvider>,
      );
    });

    act(() => {
      authHandle!.enterGuestMode("CPNS");
    });
    expect(localStorage.getItem(STUDY_OWNER_KEY)).toBe("guest");
    saveSavedQuestions({ "srs-keep-1": keepEntry });
    recordSavedQuestionTombstone("srs-det-1", new Date().toISOString());
    expect(Object.keys(loadSavedQuestions())).toHaveLength(1);
    expect(Object.keys(loadSavedQuestionTombstones())).toHaveLength(1);

    act(() => {
      authHandle!.exitGuestMode();
    });
    expect(loadSavedQuestions()).toEqual({});
    expect(loadSavedQuestionTombstones()).toEqual({});
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode)).toBeNull();
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.theme)).toBe("dark");

    await act(async () => {
      root.unmount();
    });
  });
});
