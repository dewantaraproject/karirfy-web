import { describe, expect, it } from "vitest";
import { evaluateQuizSession, getRunnerSubtestMeta } from "../quizGrading";
import { captureTopicSession, buildTopicTrends } from "../topicTrends";
import { getDiscussionForOptions } from "../questionOptions";
import { reconcileQuizResultWithMistakeBank } from "../mistakeBankService";
import { TOTAL_ASSESSMENT_BATTERIES, TOTAL_EXERCISE_TOPICS, EXERCISE_DOMAINS } from "../../data/curriculum";
import type { AttemptRecord, QuestionItem, SavedQuestionEntry } from "../../types";

function makeBinaryQuestion(id: string, type: string, correct = "A"): QuestionItem {
  return {
    id,
    type,
    category: type,
    question: `Pertanyaan ${id}`,
    options: [
      { id: "A", text: "Opsi A" },
      { id: "B", text: "Opsi B" },
      { id: "C", text: "Opsi C" },
      { id: "D", text: "Opsi D" },
      { id: "E", text: "Opsi E" },
    ],
    correct,
    discussion: "Pembahasan singkat.",
  };
}

function makeWeightedQuestion(id: string, type: string): QuestionItem {
  return {
    id,
    type,
    category: type,
    question: `Kasus TKP ${id}`,
    options: [
      { id: "A", text: "Sangat tepat" },
      { id: "B", text: "Cukup tepat" },
      { id: "C", text: "Netral" },
      { id: "D", text: "Kurang tepat" },
      { id: "E", text: "Tidak tepat" },
    ],
    correct: "A",
    scores: { A: 5, B: 4, C: 3, D: 2, E: 1 },
    discussion: "Peringkat skor 5 ke 1.",
  };
}

describe("Exam scoring accuracy, subtest taxonomy & 4-stage SRS regression", () => {
  it("deduplicates curriculum topics (44 unique topics, 61 batteries)", () => {
    const allTypes = EXERCISE_DOMAINS.flatMap((d) => d.topics.map((t) => t.type.toLowerCase()));
    expect(new Set(allTypes).size).toBe(allTypes.length);
    expect(TOTAL_EXERCISE_TOPICS).toBe(44);
    expect(TOTAL_ASSESSMENT_BATTERIES).toBe(61);
  });

  it("eliminates 5x TKP/AKHLAK distortion on mixed SKD 110 sessions (maxPoints = 550)", () => {
    const questions: QuestionItem[] = [
      ...Array.from({ length: 30 }, (_, i) => makeBinaryQuestion(`twk-${i}`, "National Foundation")),
      ...Array.from({ length: 35 }, (_, i) => makeBinaryQuestion(`tiu-${i}`, "Verbal Reasoning")),
      ...Array.from({ length: 45 }, (_, i) => makeWeightedQuestion(`tkp-${i}`, "Work Personality")),
    ];
    // Answer ALL 65 TWK+TIU right (65 * 5 = 325), and ALL 45 TKP with 4 pts (45 * 4 = 180) -> 505 / 550 = 92%
    const answers = [
      ...Array.from({ length: 30 }, () => "A"),
      ...Array.from({ length: 35 }, () => "A"),
      ...Array.from({ length: 45 }, () => "B"),
    ];

    const res = evaluateQuizSession(
      questions,
      answers,
      [],
      3600,
      6000,
      "assessment",
      "Simulasi Penuh SKD CPNS 2026",
      undefined,
      { cpnsQuotaTrack: "umum" },
    );

    expect(res.maxPoints).toBe(550);
    expect(res.rawPoints).toBe(505);
    expect(res.score).toBe(Math.round((505 / 550) * 100));
    expect(res.officialSummary?.passed).toBe(true);
  });

  it("classifies BUMN Tahap 2 subtests into Bahasa Inggris and Learning Agility", () => {
    const engMeta = getRunnerSubtestMeta(
      "Reading Comprehension",
      "Simulasi BUMN Tahap 2 (Bahasa Inggris & Learning Agility)",
    );
    const agiMeta = getRunnerSubtestMeta(
      "Behavioral Competencies",
      "Simulasi BUMN Tahap 2 (Bahasa Inggris & Learning Agility)",
    );

    expect(engMeta?.key).toBe("Inggris");
    expect(agiMeta?.key).toBe("Agility");

    const questions = [
      ...Array.from({ length: 10 }, (_, i) => makeBinaryQuestion(`eng-${i}`, "Reading Comprehension")),
      ...Array.from({ length: 10 }, (_, i) => makeWeightedQuestion(`agi-${i}`, "Behavioral Competencies")),
    ];
    const answers = Array.from({ length: 20 }, () => "A");

    const res = evaluateQuizSession(
      questions,
      answers,
      [],
      900,
      2400,
      "assessment",
      "Simulasi BUMN Tahap 2 (Bahasa Inggris & Learning Agility)",
    );

    const labels = (res.officialSummary?.subtests ?? []).map((s) => s.label);
    expect(labels.some((l) => l.includes("Bahasa Inggris"))).toBe(true);
    expect(labels.some((l) => l.includes("Learning Agility"))).toBe(true);
  });

  it("uses 72% threshold for Kebanksentralan and 75% for TPD/Inggris in single-domain PCPM BI", () => {
    const biQuestions = Array.from({ length: 10 }, (_, i) => makeBinaryQuestion(`bi-${i}`, "BI Essential"));
    const sevenRight = [...Array.from({ length: 7 }, () => "A"), "B", "B", "B"];
    const biRes = evaluateQuizSession(
      biQuestions,
      sevenRight,
      [],
      300,
      900,
      "assessment",
      "Pendalaman Kebanksentralan PCPM BI",
    );
    expect(biRes.officialSummary?.subtests[0]?.passingPoints).toBe(36);
    expect(biRes.officialSummary?.subtests[0]?.maxPoints).toBe(50);
    expect(biRes.officialSummary?.passed).toBe(false);

    const engQuestions = Array.from({ length: 10 }, (_, i) => makeBinaryQuestion(`eng-${i}`, "Reading Comprehension"));
    const engRes = evaluateQuizSession(
      engQuestions,
      sevenRight,
      [],
      300,
      900,
      "assessment",
      "PCPM BI Bahasa Inggris",
    );
    expect(engRes.officialSummary?.subtests[0]?.passingPoints).toBe(38);
    expect(engRes.officialSummary?.subtests[0]?.maxPoints).toBe(50);
    expect(engRes.officialSummary?.passed).toBe(false);
  });

  it("does not apply CPNS Cumlaude quota track to Kedinasan SKD assessments", () => {
    const questions: QuestionItem[] = [
      ...Array.from({ length: 30 }, (_, i) => makeBinaryQuestion(`twk-${i}`, "National Foundation")),
      ...Array.from({ length: 35 }, (_, i) => makeBinaryQuestion(`tiu-${i}`, "Verbal Reasoning")),
      ...Array.from({ length: 45 }, (_, i) => makeWeightedQuestion(`tkp-${i}`, "Work Personality")),
    ];
    // TWK = 10 right (50 < 65), TIU = 20 right (100 >= 85), TKP = 45 * 4 = 180 -> Total 330 >= 311
    // Under CPNS Cumlaude this passes, under Kedinasan it MUST FAIL because TWK < 65
    const answers = [
      ...Array.from({ length: 10 }, () => "A"),
      ...Array.from({ length: 20 }, () => "B"),
      ...Array.from({ length: 20 }, () => "A"),
      ...Array.from({ length: 15 }, () => "B"),
      ...Array.from({ length: 45 }, () => "B"),
    ];

    const res = evaluateQuizSession(
      questions,
      answers,
      [],
      4000,
      6000,
      "assessment",
      "Simulasi SKD Sekolah Kedinasan",
      undefined,
      { cpnsQuotaTrack: "cumlaude_diaspora" },
    );

    expect(res.officialSummary?.passed).toBe(false);
  });

  it("computes weighted earnedPoints/maxPoints accuracy in topicTrends for TKP", () => {
    const questions = [
      makeWeightedQuestion("tkp-1", "Work Personality"),
      makeWeightedQuestion("tkp-2", "Work Personality"),
      makeWeightedQuestion("tkp-3", "Work Personality"),
    ];
    // Pick 3 pts on all 3 questions -> 9/15 = 60% weighted accuracy (not 0% boolean!)
    const res = evaluateQuizSession(
      questions,
      ["C", "C", "C"],
      [],
      90,
      300,
      "exercise",
      "Work Personality",
    );

    const attempt: AttemptRecord = {
      id: "att-tkp-1",
      attempt_type: "exercise",
      subject_category: "Work Personality",
      score: res.score,
      total_questions: 3,
      correct_answers_count: res.correctAnswers,
      time_taken_seconds: 90,
      created_at: new Date().toISOString(),
    };

    const session = captureTopicSession(attempt, res);
    const trends = buildTopicTrends([attempt], [session]);
    expect(trends[0]?.recent.accuracy).toBe(60);
  });

  it("remaps lowercase option letters in shuffled question discussions", () => {
    const q: QuestionItem = {
      id: "q-remap-1",
      type: "Verbal Reasoning",
      category: "Verbal Reasoning",
      question: "Pilih sinonim yang tepat.",
      options: [
        { id: "B", text: "Salah" },
        { id: "A", text: "Benar" },
      ],
      sourceOptionOrder: ["A", "B"],
      correct: "A",
      discussion: "Berdasarkan kamus, opsi a adalah jawaban yang benar dibandingkan pilihan b.",
    };

    const remapped = getDiscussionForOptions(q);
    expect(remapped.text).toContain("opsi B adalah");
    expect(remapped.text).toContain("pilihan A.");
    expect(remapped.sourceLabels).toHaveLength(0);
  });

  it("tracks 4-stage SRS progression with advancedCount and graduatedCount", () => {
    const q1 = makeBinaryQuestion("srs-1", "Verbal Reasoning", "A");
    const q2 = makeBinaryQuestion("srs-2", "Verbal Reasoning", "A");
    const existing: Record<string, SavedQuestionEntry> = {
      "srs-1": {
        id: "srs-1",
        question: q1,
        isMistake: true,
        isBookmarked: false,
        lastUserAnswer: "B",
        wrongCount: 1,
        srsStage: 0,
        nextReviewAt: "2026-01-01",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
      "srs-2": {
        id: "srs-2",
        question: q2,
        isMistake: true,
        isBookmarked: false,
        lastUserAnswer: "B",
        wrongCount: 1,
        srsStage: 3,
        nextReviewAt: "2026-01-01",
        updatedAt: "2026-01-01T00:00:00.000Z",
      },
    };

    const res = evaluateQuizSession(
      [q1, q2],
      ["A", "A"],
      [],
      40,
      300,
      "exercise",
      "Latih Ulang Evaluasi",
    );

    const reconciled = reconcileQuizResultWithMistakeBank(existing, res, true);
    expect(reconciled.advancedCount).toBe(1);
    expect(reconciled.graduatedCount).toBe(1);
    expect(reconciled.nextMap["srs-1"]?.srsStage).toBe(1);
    expect(reconciled.nextMap["srs-1"]?.isMistake).toBe(true);
    expect(reconciled.nextMap["srs-2"]).toBeUndefined();
  });
});
