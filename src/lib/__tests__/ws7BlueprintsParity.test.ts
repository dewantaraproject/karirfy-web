import { describe, expect, it } from "vitest";
import { ASSESSMENT_CATEGORIES } from "../../data/curriculum";
import { CAREER_ROADMAP_BLUEPRINTS } from "../curriculumRoadmap";
import { getDiscussionForOptions, shuffleQuestionOptions } from "../questionOptions";
import {
  filterSkdCategoryPool,
  isCpnsSkdAssessmentConfig,
  pickTryoutPackageSlice,
} from "../questionService";
import { computeOfficialScoreSummary, getRunnerSubtestMeta } from "../quizGrading";
import { STUDY_TOPICS, getDiagnosticConfig } from "../studyPreparation";
import type { QuestionItem } from "../../types";

function makeItem(
  id: string,
  type: string,
  category = "General",
  overrides: Partial<QuestionItem> = {},
): QuestionItem {
  return {
    id,
    type,
    category,
    question: `Pertanyaan uji ${id}`,
    options: [
      { id: "a", text: "Pilihan satu" },
      { id: "b", text: "Pilihan dua" },
      { id: "c", text: "Pilihan tiga" },
      { id: "d", text: "Pilihan empat" },
      { id: "e", text: "Pilihan lima" },
    ],
    correct: "a",
    ...overrides,
  };
}

describe("WS-7 BUMN Blueprints, CPNS Paket 1-8 Eligibility, SKD+ Guard & QuestionOptions Parity (Web)", () => {
  it("purges CPNS TKP leaks from all BUMN batteries, diagnostic, and roadmap while aligning passing grade to 70", () => {
    const allBatteries = ASSESSMENT_CATEGORIES.flatMap((c) => c.batteries);
    const cpnsTkpLeaks = ["Work Personality", "Behavioral Competencies", "Situational Judgement"];

    const tahap1 = allBatteries.find((b) => b.type === "Simulasi BUMN Tahap 1")!;
    const tahap2 = allBatteries.find((b) => b.type === "Simulasi BUMN Tahap 2")!;
    const comp = allBatteries.find((b) => b.type === "BUMN Comprehensive Selection")!;
    const exec = allBatteries.find((b) => b.type === "BUMN Executive Program")!;

    for (const bat of [tahap1, tahap2, comp, exec]) {
      expect(bat).toBeDefined();
      expect(bat.passingScore).toBe(70);
      expect(bat.categoryQuotas).toBeDefined();
      const quotaSum = Object.values(bat.categoryQuotas!).reduce((a, b) => a + b, 0);
      expect(quotaSum).toBe(bat.defaultQuestions);
      for (const leak of cpnsTkpLeaks) {
        expect(bat.exerciseCategories).not.toContain(leak);
        expect(bat.categoryQuotas?.[leak]).toBeUndefined();
      }
    }

    expect(tahap1.categoryQuotas?.["Core Values AKHLAK"]).toBe(26);
    expect(tahap2.categoryQuotas?.["Problem Solving"]).toBe(10);
    expect(tahap2.categoryQuotas?.["Case Reasoning"]).toBe(10);
    expect(comp.categoryQuotas?.["Core Values AKHLAK"]).toBe(9);
    expect(exec.categoryQuotas?.["Core Values AKHLAK"]).toBe(14);
    expect(exec.categoryQuotas?.["Contemporary Issues"]).toBe(6);

    expect(STUDY_TOPICS.BUMN).toContain("Core Values AKHLAK");
    expect(STUDY_TOPICS.BUMN).not.toContain("Work Personality");
    expect(getDiagnosticConfig("BUMN").assessmentCategories).toContain("Core Values AKHLAK");
    expect(getDiagnosticConfig("BUMN").assessmentCategories).not.toContain("Work Personality");

    const bumnRoadmapTopics = CAREER_ROADMAP_BLUEPRINTS.BUMN.phases.flatMap((p) =>
      p.modules.map((m) => m.targetCategory),
    );
    expect(bumnRoadmapTopics).toContain("Core Values AKHLAK");
    expect(bumnRoadmapTopics).not.toContain("Work Personality");
  });

  it("maps Contemporary Issues cleanly in BUMN Executive grading and aligns BUMN passing threshold to 70%", () => {
    const execQs: QuestionItem[] = [
      ...Array.from({ length: 10 }, (_, i) => makeItem(`v_${i}`, "Verbal Reasoning")),
      ...Array.from({ length: 10 }, (_, i) =>
        makeItem(`ak_${i}`, "Core Values AKHLAK", "AKHLAK", {
          scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
        }),
      ),
      ...Array.from({ length: 10 }, (_, i) => makeItem(`ec_${i}`, "Contemporary Issues")),
    ];
    // 7/10 exact across each subtest = 70% (passes unified 70% threshold)
    const answers70 = [
      ...Array.from({ length: 7 }, () => "a"),
      ...Array.from({ length: 3 }, () => "b"),
      ...Array.from({ length: 5 }, () => "a"),
      ...Array.from({ length: 5 }, () => "d"), // (25 + 10) / 50 = 70%
      ...Array.from({ length: 7 }, () => "a"),
      ...Array.from({ length: 3 }, () => "b"),
    ];
    const summary = computeOfficialScoreSummary("BUMN Executive Program", execQs, answers70);
    expect(summary).toBeDefined();
    expect(summary!.subtests.map((s) => s.label)).toEqual([
      "TKD Kognitif",
      "AKHLAK Core Values",
      "Wawasan Bisnis & Ekonomi",
    ]);
    expect(summary!.passed).toBe(true);
    expect(getRunnerSubtestMeta("Contemporary Issues", "BUMN Executive Program")?.key).toBe("Ekonomi");

    // Stage 2 Learning Agility (Problem Solving + Case Reasoning) uses pure binary 0/5 scoring
    const stage2Qs: QuestionItem[] = [
      ...Array.from({ length: 10 }, (_, i) => makeItem(`eng_${i}`, "Grammar & Structure")),
      ...Array.from({ length: 5 }, (_, i) => makeItem(`ps_${i}`, "Problem Solving")),
      ...Array.from({ length: 5 }, (_, i) => makeItem(`cr_${i}`, "Case Reasoning")),
    ];
    const stage2Ans = [
      ...Array.from({ length: 7 }, () => "a"),
      ...Array.from({ length: 3 }, () => "b"),
      ...Array.from({ length: 4 }, () => "a"),
      "b",
      ...Array.from({ length: 3 }, () => "a"),
      "b",
      "b",
    ];
    const stage2Summary = computeOfficialScoreSummary("Simulasi BUMN Tahap 2", stage2Qs, stage2Ans);
    expect(stage2Summary).toBeDefined();
    expect(stage2Summary!.subtests.map((s) => [s.label, s.points, s.maxPoints, s.passed])).toEqual([
      ["Bahasa Inggris", 35, 50, true],
      ["Learning Agility", 35, 50, true],
    ]);
    expect(stage2Summary!.passed).toBe(true);
  });

  it("includes rewritten ASN cur_behav_* rows in Behavioral Competencies for 100 eligible rows and 80/80 unique Paket 1-8 slices", () => {
    const pool: QuestionItem[] = [
      ...Array.from({ length: 37 }, (_, i) =>
        makeItem(
          `cur_behav_${String(i + 1).padStart(3, "0")}`,
          "Behavioral Competencies",
          i % 2 === 0 ? "TKP - Profesionalisme" : "TKP - Jejaring Kerja",
        ),
      ),
      ...Array.from({ length: 63 }, (_, i) =>
        makeItem(
          `arch_tkp_${String(i + 1).padStart(3, "0")}`,
          "Behavioral Competencies",
          i % 2 === 0 ? "TKP - Profesionalisme" : "TKP - Pelayanan Publik",
        ),
      ),
      makeItem("cur_behav_akhlak_stray", "Behavioral Competencies", "Core Values AKHLAK - Amanah"),
      makeItem("arch_tkp_tik_stray", "Behavioral Competencies", "TKP - TIK & Layanan Digital"),
    ];

    const eligible = filterSkdCategoryPool("Behavioral Competencies", pool);
    expect(eligible).toHaveLength(100);
    expect(eligible.some((q) => q.id === "cur_behav_001")).toBe(true);
    expect(eligible.some((q) => q.id === "cur_behav_akhlak_stray")).toBe(false);
    expect(eligible.some((q) => q.id === "arch_tkp_tik_stray")).toBe(false);

    const allPickedIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(eligible, 10, pkg);
      expect(slice).toHaveLength(10);
      allPickedIds.push(...slice.map((q) => q.id));
    }
    expect(new Set(allPickedIds).size).toBe(80);
  });

  it("excludes SKD+ batteries from CPNS SKD classification while including SKD Kedinasan and balancing BI Strategic Role", () => {
    expect(
      isCpnsSkdAssessmentConfig({
        source: "assessment",
        category: "Full Spectrum Assessment (SKD+)",
        title: "Full Spectrum Assessment (SKD+)",
      }),
    ).toBe(false);
    expect(
      isCpnsSkdAssessmentConfig({
        source: "assessment",
        category: "Simulasi SKD Kedinasan (110 Soal)",
        title: "Simulasi SKD Kedinasan (110 Soal)",
      }),
    ).toBe(true);
    expect(
      computeOfficialScoreSummary("Full Spectrum Assessment (SKD+)", [makeItem("q1", "National Foundation")], ["a"]),
    ).toBeUndefined();

    const biCat = ASSESSMENT_CATEGORIES.find((c) => c.key === "Bank_Indonesia")!;
    const kebanksentralan = biCat.batteries.find((b) => b.type === "PCPM - Kebanksentralan")!;
    expect(kebanksentralan.exerciseCategories).toContain("BI Strategic Role");
    expect(kebanksentralan.categoryQuotas?.["BI Strategic Role"]).toBeGreaterThan(0);
    expect(Object.values(kebanksentralan.categoryQuotas!).reduce((a, b) => a + b, 0)).toBe(
      kebanksentralan.defaultQuestions,
    );
  });

  it("preserves English indefinite article 'To answer a question' while remapping explicit option letters and keeping cube faces intact", () => {
    const englishQ = makeItem(
      "eng_01",
      "Reading Comprehension",
      "English",
      {
        discussion:
          "To answer a question accurately, identify the main clause first. Therefore, answer A is correct, bukan B, selain C, dibandingkan D.",
      },
    );
    // Deterministic cyclic shift: [a,b,c,d,e] -> [b,c,d,e,a] (A->E, B->A, C->B, D->C, E->D)
    const shuffled = shuffleQuestionOptions(englishQ, () => 0);
    const res = getDiscussionForOptions(shuffled);
    expect(res.sourceLabels).toEqual([]);
    expect(res.text).toContain("To answer a question accurately");
    expect(res.text).not.toContain("To answer E question");
    expect(res.text).toContain("answer E is correct");
    expect(res.text).toContain("bukan A");
    expect(res.text).toContain("selain B");
    expect(res.text).toContain("dibandingkan C");
  });
});
