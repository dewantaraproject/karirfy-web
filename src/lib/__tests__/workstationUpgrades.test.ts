import { describe, expect, it } from "vitest";
import { canStartMeteredSession, computeDailyQuotaStatus } from "../tierAccess";
import { analyzeCvMatch } from "../cvMatcher";
import { EMPTY_CV } from "../cv";
import { calculateCpns2026FinalScore } from "../cpns2026ScoreEstimator";
import { calendarDays, selectionEvents } from "../selectionCalendar";
import { EMPTY_PREPARATION } from "../studyPreparation";
import { computeSessionStamina } from "../statsAnalytics";
import type { AttemptRecord, QuizResultPayload } from "../../types";

describe("Workstation upgrades logic", () => {
  it("gates guest assessments and post-promo starter quotas while exempting mistake drills", () => {
    const postPromoDate = new Date("2026-12-10T10:00:00+07:00");
    const guestQuota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: true,
      attempts: [],
      now: postPromoDate,
    });

    expect(canStartMeteredSession(guestQuota, "assessment")).toEqual({
      allowed: false,
      reason: "guest_assessment",
    });
    expect(canStartMeteredSession(guestQuota, "exercise")).toEqual({ allowed: true });
    expect(
      canStartMeteredSession(guestQuota, "exercise", { isMistakeDrill: true }),
    ).toEqual({ allowed: true });

    const starterAttempts: AttemptRecord[] = [
      {
        id: "a1",
        user_id: "u1",
        created_at: "2026-12-10T08:00:00+07:00",
        attempt_type: "assessment",
        subject_category: "SKD CPNS",
        score: 78,
        total_questions: 110,
        correct_answers_count: 86,
        time_taken_seconds: 3600,
      },
    ];
    const starterQuota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: false,
      attempts: starterAttempts,
      now: postPromoDate,
    });
    expect(canStartMeteredSession(starterQuota, "assessment")).toEqual({
      allowed: false,
      reason: "starter_assessment_limit",
    });

    const promoQuota = computeDailyQuotaStatus({
      rawTier: "Starter",
      isPremium: false,
      isGuest: false,
      attempts: starterAttempts,
      now: new Date("2026-11-29T10:00:00+07:00"),
    });
    expect(canStartMeteredSession(promoQuota, "assessment")).toEqual({ allowed: true });
  });

  it("extracts custom job description keywords in analyzeCvMatch", () => {
    const draft = {
      ...EMPTY_CV,
      name: "Budi Santoso",
      headline: "Analis Kebijakan Publik",
      email: "budi@example.com",
      profile:
        "Analis kebijakan berpengalaman dalam tata kelola regulasi dan evaluasi program nasional.",
      skills: "Analisis Data, Kebijakan Publik, Anggaran, Kubernetes",
      experience: [
        {
          title: "Analis",
          organization: "Kementerian",
          period: "2023-2026",
          details: "Merancang evaluasi program dengan efisiensi 25% untuk 500 peserta.",
        },
      ],
      education: [
        {
          title: "S1 Ilmu Ekonomi",
          organization: "Universitas Indonesia",
          period: "2019-2023",
          details: "IPK 3.85",
        },
      ],
    };
    const res = analyzeCvMatch(
      draft,
      "CPNS",
      "Dicari kandidat berpengalaman kubernetes, ekonometrika, dan tata kelola anggaran.",
    );
    expect(res.overallScore).toBeGreaterThan(50);
    expect(res.matchedKeywords).toContain("kubernetes");
    expect(res.missingKeywords[0]).toBe("ekonometrika");
  });

  it("computes CPNS 2026 40% SKD + 60% SKB score and enforces daerah caps", () => {
    const umumRes = calculateCpns2026FinalScore({
      twk: 95,
      tiu: 115,
      tkp: 185,
      quotaTrack: "umum",
      agencyType: "pusat",
      skbCatQuestionCount: 100,
      skbCatCorrect: 80,
    });
    expect(umumRes.skd.passedPg).toBe(true);
    expect(umumRes.skd.totalSkd).toBe(395);
    expect(umumRes.finalScore100).toBeGreaterThan(75);

    const daerahRes = calculateCpns2026FinalScore({
      twk: 90,
      tiu: 90,
      tkp: 170,
      quotaTrack: "umum",
      agencyType: "daerah",
      skbCatQuestionCount: 100,
      skbCatCorrect: 70,
      additionalSkbWeightPct: 50,
      interviewWeightPct: 10,
      additionalSkbScore100: 85,
    });
    expect(daerahRes.additionalWeightPct).toBe(40);
    expect(daerahRes.interviewWeightPct).toBe(0);
    expect(daerahRes.warnings.length).toBeGreaterThanOrEqual(2);
  });

  it("generates selection calendar days and surfaces agenda items", () => {
    const days = calendarDays("2026-11-29", "month");
    expect(days.length).toBeGreaterThanOrEqual(28);
    const events = selectionEvents(
      {
        ...EMPTY_PREPARATION,
        agenda: [
          {
            id: 30001,
            track: "CPNS",
            date: "2026-11-29",
            time: "09:00",
            title: "Simulasi SKD Akhir Pekan",
            category: "Tes",
            notes: "",
            done: false,
            remind: false,
          },
        ],
      },
      "all",
    );
    expect(events.some((e) => e.title === "Simulasi SKD Akhir Pekan")).toBe(true);
  });

  it("evaluates session stamina across multi-question quiz results", () => {
    const questions = Array.from({ length: 12 }, (_, idx) => ({
      id: `q-${idx + 1}`,
      question: `Soal ${idx + 1}`,
      options: [
        { id: "a", text: "A" },
        { id: "b", text: "B" },
      ],
      correct: "a",
      type: "Verbal Reasoning",
    }));
    const payload: QuizResultPayload = {
      score: 75,
      rawPoints: 9,
      maxPoints: 12,
      isSJT: false,
      questions,
      userAnswers: questions.map((_, idx) => (idx < 9 ? "a" : "b")),
      flaggedIndices: [],
      timeTaken: 360,
      totalTime: 600,
      correctAnswers: 9,
      incorrectAnswers: 3,
      unanswered: 0,
      source: "exercise",
      quizName: "Verbal Reasoning",
      categoryBreakdown: [],
      questionDurationsSec: questions.map(() => 30),
    };
    const stamina = computeSessionStamina(payload);
    expect(stamina).not.toBeNull();
    expect(stamina?.label).toBeTruthy();
  });
});
