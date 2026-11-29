import { describe, expect, it } from "vitest";
import { ASSESSMENT_CATEGORIES, EXERCISE_DOMAINS } from "../../data/curriculum";
import { CAREER_ROADMAP_BLUEPRINTS } from "../curriculumRoadmap";
import generatedNumerik from "../../data/questionBank/NumericalMatrix";
import { speedAccuracyQuestions } from "../../data/questionBank/speedAccuracy";
import { visualExerciseBank } from "../../data/questionBank/visualExercises";
import {
  computeOfficialScoreSummary,
  getSkdSubtestKey,
  getSkdTopicDisplayLabel,
} from "../quizGrading";
import type { QuestionItem } from "../../types";

describe("Expanded visual & cognitive question banks", () => {
  it("expands Aljabar to 108 items across 9 diverse visual formats with zero em/en dashes", () => {
    const items = visualExerciseBank["Aljabar"];
    expect(items).toBeDefined();
    expect(items.length).toBe(108);

    const visualKinds = new Set(items.map((q) => q.visual?.kind ?? "word"));
    expect(visualKinds.has("algebra")).toBe(true);
    expect(visualKinds.has("algebra-grid")).toBe(true);
    expect(visualKinds.has("balance-scale")).toBe(true);
    expect(visualKinds.has("ratio-bars")).toBe(true);
    expect(visualKinds.has("number-pyramid")).toBe(true);
    expect(visualKinds.has("function-machine")).toBe(true);
    expect(visualKinds.has("step-pattern")).toBe(true);
    expect(visualKinds.has("word")).toBe(true);

    const ids = new Set<string>();
    for (const q of items) {
      expect(ids.has(q.id)).toBe(false);
      ids.add(q.id);
      expect(q.options.length).toBe(5);
      expect(new Set(q.options.map((o) => o.text)).size).toBe(5);
      expect(q.options.some((o) => o.id === q.correct)).toBe(true);
      expect((q.discussion ?? "").length).toBeGreaterThanOrEqual(40);
      expect(`${q.question} ${q.discussion}`).not.toMatch(/[\u2014\u2013]/);
    }
  });

  it("expands Penalaran Analitis & Data to 120 items across 12 formats while keeping Analisis Visual alias", () => {
    const renamed = visualExerciseBank["Penalaran Analitis & Data"];
    const legacy = visualExerciseBank["Analisis Visual"];
    expect(renamed).toBeDefined();
    expect(renamed.length).toBe(120);
    expect(legacy).toBe(renamed);

    const visualKinds = new Set(renamed.map((q) => q.visual?.kind ?? "text"));
    expect(visualKinds.has("schedule")).toBe(true);
    expect(visualKinds.has("bars")).toBe(true);
    expect(visualKinds.has("table")).toBe(true);
    expect(visualKinds.has("seating")).toBe(true);
    expect(visualKinds.has("pie")).toBe(true);
    expect(visualKinds.has("line-trend")).toBe(true);
    expect(visualKinds.has("stacked-bars")).toBe(true);
    expect(visualKinds.has("floor-plan")).toBe(true);
    expect(visualKinds.has("matrix-heatmap")).toBe(true);

    const topicTypes = EXERCISE_DOMAINS.flatMap((d) => d.topics.map((t) => t.type));
    expect(topicTypes).toContain("Penalaran Analitis & Data");
    expect(topicTypes).not.toContain("Analisis Visual");

    expect(getSkdSubtestKey("Penalaran Analitis & Data")).toBe("TIU");
    expect(getSkdSubtestKey("Analisis Visual")).toBe("TIU");

    for (const q of renamed) {
      expect(q.options.length).toBeGreaterThanOrEqual(4);
      expect(new Set(q.options.map((o) => o.text)).size).toBe(q.options.length);
      expect(q.options.some((o) => o.id === q.correct)).toBe(true);
      expect((q.discussion ?? "").length).toBeGreaterThanOrEqual(40);
      expect(`${q.question} ${q.discussion}`).not.toMatch(/[\u2014\u2013]/);
    }
  });

  it("expands NumericalMatrix to 40 items across multiple distinct arithmetic rules", () => {
    expect(generatedNumerik.length).toBe(40);
    const categories = new Set(generatedNumerik.map((q) => q.category));
    expect(categories.size).toBeGreaterThanOrEqual(6);

    for (const q of generatedNumerik) {
      expect(q.matrixData.length).toBe(3);
      const flat = q.matrixData.flat();
      expect(flat.filter((v) => v === "?").length).toBe(1);
      const optEntries = Object.entries(q.options);
      expect(optEntries.length).toBe(5);
      expect(new Set(optEntries.map(([, val]) => val)).size).toBe(5);
      expect(q.options[q.correct]).toBeDefined();
      expect((q.discussion ?? "").length).toBeGreaterThanOrEqual(30);
    }
  });

  it("expands Attention to Detail to 60 items including tabular ledger and 4x4 grid audits", () => {
    expect(speedAccuracyQuestions.length).toBeGreaterThanOrEqual(60);
    const withTableVisual = speedAccuracyQuestions.filter((q) => q.visual?.kind === "table");
    expect(withTableVisual.length).toBeGreaterThanOrEqual(20);

    for (const q of speedAccuracyQuestions) {
      expect(q.options.length).toBe(5);
      expect(new Set(q.options.map((o) => o.text)).size).toBe(5);
      expect(q.options.some((o) => o.id === q.correct)).toBe(true);
      expect((q.discussion ?? "").length).toBeGreaterThanOrEqual(30);
    }
  });
});

describe("CPNS SKD CAT tryout fidelity without overclaims", () => {
  it("orders 110-soal and 50-soal SKD batteries strictly TWK -> TIU -> TKP with exact quotas", () => {
    const govCat = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN");
    expect(govCat).toBeDefined();

    const full110 = govCat!.batteries.find((b) => b.defaultQuestions === 110);
    expect(full110).toBeDefined();
    expect(full110!.defaultMinutes).toBe(100);
    expect(full110!.title).not.toMatch(/Resmi|CAT BKN|Soal Asli/i);
    expect(full110!.desc).not.toMatch(/Resmi|CAT BKN|Soal Asli/i);

    const quotas110 = full110!.categoryQuotas!;
    const sumBySubtest = (cats: string[], quotas: Record<string, number>) => {
      const totals = { TWK: 0, TIU: 0, TKP: 0 };
      const orderSeen: string[] = [];
      for (const cat of cats) {
        const sub = getSkdSubtestKey(cat);
        expect(sub).not.toBeNull();
        if (orderSeen[orderSeen.length - 1] !== sub) orderSeen.push(sub!);
        totals[sub!] += quotas[cat] ?? 0;
      }
      return { totals, orderSeen };
    };

    const fullCheck = sumBySubtest(full110!.exerciseCategories, quotas110);
    expect(fullCheck.orderSeen).toEqual(["TWK", "TIU", "TKP"]);
    expect(fullCheck.totals).toEqual({ TWK: 30, TIU: 35, TKP: 45 });

    const mini50 = govCat!.batteries.find((b) => b.defaultQuestions === 50);
    expect(mini50).toBeDefined();
    const miniCheck = sumBySubtest(mini50!.exerciseCategories, mini50!.categoryQuotas!);
    expect(miniCheck.orderSeen).toEqual(["TWK", "TIU", "TKP"]);
    expect(miniCheck.totals).toEqual({ TWK: 14, TIU: 16, TKP: 20 });
  });

  it("evaluates 110-soal SKD CPNS across Umum, Cum Laude/Diaspora, and Disabilitas/Papua tracks", () => {
    const makeBinary = (id: string, type: string): QuestionItem => ({
      id,
      type,
      question: "Contoh soal SKD",
      options: [
        { id: "a", text: "A" },
        { id: "b", text: "B" },
        { id: "c", text: "C" },
        { id: "d", text: "D" },
        { id: "e", text: "E" },
      ],
      correct: "a",
    });
    const makeTkp = (id: string, type: string): QuestionItem => ({
      id,
      type,
      question: "Contoh soal TKP",
      options: [
        { id: "a", text: "A" },
        { id: "b", text: "B" },
        { id: "c", text: "C" },
        { id: "d", text: "D" },
        { id: "e", text: "E" },
      ],
      correct: "a",
      scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
    });

    const questions: QuestionItem[] = [
      ...Array.from({ length: 23 }, (_, i) => makeBinary(`twk-${i}`, "National Foundation")),
      ...Array.from({ length: 7 }, (_, i) => makeBinary(`bi-${i}`, "Bahasa Indonesia")),
      ...Array.from({ length: 35 }, (_, i) => makeBinary(`tiu-${i}`, "Quantitative Reasoning")),
      ...Array.from({ length: 45 }, (_, i) => makeTkp(`tkp-${i}`, "Work Personality")),
    ];

    // 14/30 TWK = 70 (>= 65), 17/35 TIU = 85 (>= 80 & >= 85), 45x4 TKP = 180 (>= 166) -> total 335
    const answers: (string | null)[] = [
      ...Array.from({ length: 14 }, () => "a"),
      ...Array.from({ length: 16 }, () => "b"),
      ...Array.from({ length: 17 }, () => "a"),
      ...Array.from({ length: 18 }, () => "b"),
      ...Array.from({ length: 45 }, () => "b"),
    ];

    const umum = computeOfficialScoreSummary(
      "Simulasi Penuh SKD CPNS (110 Soal)",
      questions,
      answers,
      { cpnsQuotaTrack: "umum" },
    );
    expect(umum).toBeDefined();
    expect(umum!.totalPoints).toBe(335);
    expect(umum!.maxPoints).toBe(550);
    expect(umum!.passed).toBe(true);
    expect(umum!.subtests.map((s) => [s.label, s.points, s.passingPoints, s.delta])).toEqual([
      ["TWK", 70, 65, 5],
      ["TIU", 85, 80, 5],
      ["TKP", 180, 166, 14],
    ]);
    expect(umum!.tierBenchmarks?.length).toBe(3);
    expect(umum!.scaleNote).toContain("TKP -> TIU -> TWK");

    const cumlaude = computeOfficialScoreSummary(
      "Simulasi Penuh SKD CPNS (110 Soal)",
      questions,
      answers,
      { cpnsQuotaTrack: "cumlaude_diaspora" },
    );
    expect(cumlaude!.passed).toBe(true);

    // Lower TWK to 50 (fails Umum), keep TIU 85 and TKP 180 (total 315 >= 311, passes Cumlaude!)
    const answersCumlaudeOnly = [...answers];
    answersCumlaudeOnly[0] = "b";
    answersCumlaudeOnly[1] = "b";
    answersCumlaudeOnly[2] = "b";
    answersCumlaudeOnly[3] = "b";
    const umumFail = computeOfficialScoreSummary(
      "Simulasi Penuh SKD CPNS (110 Soal)",
      questions,
      answersCumlaudeOnly,
      { cpnsQuotaTrack: "umum" },
    );
    const cumlaudePass = computeOfficialScoreSummary(
      "Simulasi Penuh SKD CPNS (110 Soal)",
      questions,
      answersCumlaudeOnly,
      { cpnsQuotaTrack: "cumlaude_diaspora" },
    );
    expect(umumFail!.passed).toBe(false);
    expect(cumlaudePass!.passed).toBe(true);

    expect(getSkdTopicDisplayLabel("Bahasa Indonesia")).toBe("TWK · Bahasa Indonesia");
    expect(getSkdTopicDisplayLabel("Abstract Reasoning")).toBe("TIU · Penalaran Figural");
    expect(getSkdTopicDisplayLabel("Situational Judgement")).toContain("TKP");
  });

  it("keeps all Assessment and Roadmap user-facing cards free of overclaiming words", () => {
    const forbidden = /\bResmi\b|CAT BKN|Soal Asli|setara standar|Premium Comprehensive/i;
    for (const cat of ASSESSMENT_CATEGORIES) {
      expect(cat.label).not.toMatch(forbidden);
      expect(cat.shortLabel).not.toMatch(forbidden);
      expect(cat.description).not.toMatch(forbidden);
      for (const bat of cat.batteries) {
        expect(bat.type).not.toMatch(forbidden);
        expect(bat.title).not.toMatch(forbidden);
        expect(bat.desc).not.toMatch(forbidden);
      }
    }
    for (const blueprint of Object.values(CAREER_ROADMAP_BLUEPRINTS)) {
      expect(blueprint.trackTitle).not.toMatch(forbidden);
      expect(blueprint.trackSubtitle).not.toMatch(forbidden);
      for (const phase of blueprint.phases) {
        expect(phase.title).not.toMatch(forbidden);
        expect(phase.subtitle).not.toMatch(forbidden);
        for (const mod of phase.modules) {
          expect(mod.title).not.toMatch(forbidden);
          expect(mod.subtitle).not.toMatch(forbidden);
        }
      }
    }
  });

  it("enforces exact categoryQuotas on every multi-topic assessment battery and verifies BUMN 1/2 & Kedinasan", () => {
    for (const cat of ASSESSMENT_CATEGORIES) {
      for (const bat of cat.batteries) {
        if (bat.exerciseCategories.length > 1) {
          expect(bat.categoryQuotas).toBeDefined();
          const quotas = bat.categoryQuotas!;
          const sum = Object.values(quotas).reduce((acc, n) => acc + n, 0);
          expect(sum).toBe(bat.defaultQuestions);
          for (const key of Object.keys(quotas)) {
            expect(bat.exerciseCategories).toContain(key);
            expect(quotas[key]).toBeGreaterThan(0);
          }
        }
      }
    }

    const govCat = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN")!;
    const bumn1 = govCat.batteries.find((b) => b.type === "Simulasi BUMN Tahap 1");
    const bumn2 = govCat.batteries.find((b) => b.type === "Simulasi BUMN Tahap 2");
    const kedinasan = govCat.batteries.find((b) => b.type === "Simulasi SKD Kedinasan (110 Soal)");
    expect(bumn1?.defaultQuestions).toBe(80);
    expect(bumn2?.defaultQuestions).toBe(60);
    expect(kedinasan?.defaultQuestions).toBe(110);

    const kdnTotals = { TWK: 0, TIU: 0, TKP: 0 };
    for (const topic of kedinasan!.exerciseCategories) {
      const sub = getSkdSubtestKey(topic)!;
      kdnTotals[sub] += kedinasan!.categoryQuotas![topic];
    }
    expect(kdnTotals).toEqual({ TWK: 30, TIU: 35, TKP: 45 });
  });
});
