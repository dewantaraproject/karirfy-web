import { describe, expect, it } from "vitest";
import {
  computeAnswerSwitchForensics,
  computeMistakeAutopsy,
} from "../statsAnalytics";
import {
  calculateCpns2026FinalScore,
  evaluateCpnsCompetitiveZone,
} from "../cpns2026ScoreEstimator";
import {
  buildChallengeUrl,
  evaluateChallengeOutcome,
  parseChallengeParams,
} from "../challengeLink";
import type { QuestionItem, QuizResultPayload, SavedQuestionEntry } from "../../types";

function makeQ(id: string, type: string, correct: string, scores?: Record<string, number>): QuestionItem {
  return {
    id,
    type,
    question: `Soal ${id}`,
    options: [
      { id: "a", text: "A" },
      { id: "b", text: "B" },
      { id: "c", text: "C" },
      { id: "d", text: "D" },
      { id: "e", text: "E" },
    ],
    correct,
    scores,
  };
}

function baseResult(partial: Partial<QuizResultPayload>): QuizResultPayload {
  return {
    score: 60,
    rawPoints: 3,
    maxPoints: 5,
    isSJT: false,
    questions: [],
    userAnswers: [],
    flaggedIndices: [],
    timeTaken: 180,
    totalTime: 300,
    correctAnswers: 0,
    incorrectAnswers: 0,
    unanswered: 0,
    source: "exercise",
    quizName: "Latihan Uji",
    categoryBreakdown: [],
    ...partial,
  };
}

describe("Moat Upgrades: Answer-Switch Forensics, Mistake Autopsy, 3x Formasi Zone & 1-Link Challenge", () => {
  it("detects overthinking right-to-wrong switches including SKD 5-pt and weighted TKP deltas", () => {
    const questions = [
      makeQ("q1", "National Foundation", "a"),
      makeQ("q2", "Quantitative Reasoning", "b"),
      makeQ("q3", "Situational Judgement", "e", { a: 1, b: 2, c: 3, d: 4, e: 5 }),
    ];
    const result = baseResult({
      questions,
      firstAnswers: ["a", "a", "e"], // q1 right, q2 wrong, q3 5-pt
      userAnswers: ["c", "b", "c"], // q1 -> wrong (-5), q2 -> right (+5), q3 -> 3-pt (-2) => net -2 poin
      answerSwitchCounts: [1, 1, 2],
      officialSummary: {
        examLabel: "SKD CAT CPNS",
        totalPoints: 8,
        maxPoints: 15,
        passed: false,
        scaleNote: "",
        subtests: [],
      },
    });

    const forensics = computeAnswerSwitchForensics(result);
    expect(forensics).not.toBeNull();
    expect(forensics!.switchedCount).toBe(3);
    expect(forensics!.totalEdits).toBe(4);
    expect(forensics!.rightToWrong).toBe(2);
    expect(forensics!.wrongToRight).toBe(1);
    expect(forensics!.netPointDelta).toBe(-2);
    expect(forensics!.pointUnit).toBe("poin");
    expect(forensics!.verdict).toBe("overthinking");
  });

  it("reports steady instinct when no answers were switched", () => {
    const questions = [makeQ("q1", "Verbal Reasoning", "a")];
    const forensics = computeAnswerSwitchForensics(
      baseResult({
        questions,
        firstAnswers: ["a"],
        userAnswers: ["a"],
        answerSwitchCounts: [0],
      }),
    );
    expect(forensics?.verdict).toBe("steady");
    expect(forensics?.switchedCount).toBe(0);
  });

  it("classifies mistakes into rushed (<20s), time_sink (>1.5x target), and concept_gap with repeated tracking", () => {
    const questions = [
      makeQ("q1", "Quantitative Reasoning", "a"), // rushed wrong (12s)
      makeQ("q2", "Logical Reasoning", "b"), // time sink wrong (110s vs 60s target -> >90s)
      makeQ("q3", "National Foundation", "c"), // concept gap wrong (45s, repeated)
      makeQ("q4", "Verbal Reasoning", "d"), // correct (ignored)
    ];
    const savedMap: Record<string, SavedQuestionEntry> = {
      q3: {
        id: "q3",
        question: questions[2],
        isMistake: true,
        isBookmarked: false,
        lastUserAnswer: "a",
        wrongCount: 2,
        updatedAt: new Date().toISOString(),
      },
    };

    const autopsy = computeMistakeAutopsy(
      baseResult({
        questions,
        userAnswers: ["b", "c", "a", "d"],
        questionDurationsSec: [12, 110, 45, 30],
        targetSecondsPerQuestion: 60,
      }),
      savedMap,
    );

    expect(autopsy).not.toBeNull();
    expect(autopsy!.totalMissed).toBe(3);
    expect(autopsy!.rushedCount).toBe(1);
    expect(autopsy!.timeSinkCount).toBe(1);
    expect(autopsy!.conceptGapCount).toBe(1);
    expect(autopsy!.repeatedCount).toBe(1);
    expect(autopsy!.topGapTopic).toBe("National Foundation");
  });

  it("evaluates CPNS 2026 3x formasi competitive zone and SKB 60% overtake math accurately", () => {
    const score = calculateCpns2026FinalScore({
      twk: 90,
      tiu: 110,
      tkp: 180, // total 380 -> passes PG (311) but below 395 competitive daerah / 430 pusat
      quotaTrack: "umum",
      agencyType: "pusat",
      skbCatQuestionCount: 100,
      skbCatCorrect: 75,
      additionalSkbWeightPct: 0,
    });
    const zone = evaluateCpnsCompetitiveZone(score);
    expect(zone.zone).toBe("rawan_ranking");
    expect(zone.targetCompetitiveSkd).toBe(430);
    expect(zone.deltaToCompetitive).toBe(-50);
    // 30 SKD pts = (30/550)*40 = 2.182 final pts; 1 SKB CAT correct (100q, 100% CAT) = 0.60 final pts -> ceil(2.182/0.60) = 4
    expect(zone.skbCorrectToCover30SkdGap).toBe(4);
  });

  it("round-trips 1-link Head-to-Head challenge URL and evaluates win/draw/loss cleanly", () => {
    const url = buildChallengeUrl("https://karirfy-web.dewantaraproject-id.workers.dev", {
      topic: "TWK Integritas",
      scorePct: 80,
      correct: 12,
      total: 15,
      challengerName: "Raka",
    });
    const parsed = parseChallengeParams(new URL(url).searchParams);
    expect(parsed).toEqual({
      challengerName: "Raka",
      targetScorePct: 80,
      targetCorrect: 12,
      targetTotal: 15,
      topicType: "TWK Integritas",
    });

    expect(evaluateChallengeOutcome(93, parsed!).status).toBe("win");
    expect(evaluateChallengeOutcome(80, parsed!).status).toBe("draw");
    expect(evaluateChallengeOutcome(67, parsed!).status).toBe("loss");
  });
});
