import { describe, expect, it } from "vitest";
import {
  ASSESSMENT_CATEGORIES,
  SKD_CPNS_2026_CATEGORIES,
  SKD_CPNS_2026_QUOTAS,
} from "../../data/curriculum";
import { TIU_FIGURAL_SPATIAL_QUESTIONS } from "../../data/questionBank/tiuFiguralSpatial";
import { formatInlineMathNotation } from "../formatMathText";
import {
  findPrimaryModuleForMistake,
  findRecommendedModulesForTopic,
} from "../moduleRemediation";
import { getDiscussionForOptions, optionLabel } from "../questionOptions";
import {
  deduplicateQuestionContent,
  filterSkdCategoryPool,
  getQuestionSkdBand,
  getSkdBandIdPrefix,
  getSkdPackageBand,
  getSkdRelativePackageIndex,
  isCpnsSkdAssessmentConfig,
  isPureCpns2026AssessmentConfig,
  pickTryoutPackageSlice,
} from "../questionService";
import { themeQuestionSvg } from "../questionSvg";
import { getSkdSubtestKey } from "../quizGrading";
import { computeMistakeAutopsy } from "../statsAnalytics";
import { reconcileQuizResultWithMistakeBank } from "../mistakeBankService";
import type { QuestionItem, QuizResultPayload } from "../../types";

function makeItem(
  id: string,
  type: string,
  category: string,
  overrides: Partial<QuestionItem> = {},
): QuestionItem {
  return {
    id,
    type,
    category,
    question: `Pertanyaan uji ${id} untuk topik ${category}.`,
    options: [
      { id: "a", text: "Opsi pertama" },
      { id: "b", text: "Opsi kedua" },
      { id: "c", text: "Opsi ketiga" },
      { id: "d", text: "Opsi keempat" },
      { id: "e", text: "Opsi kelima" },
    ],
    correct: "a",
    verifiedAt: "2026-01-01T00:00:00Z",
    ...overrides,
  };
}

describe("Wave 1A CPNS SKD Stratified Blueprint, SVG Fidelity, Remapper, Remediation & Autopsy", () => {
  it("keeps SKD_CPNS_2026_QUOTAS strictly 30 TWK + 35 TIU + 45 TKP = 110 with balanced 6-aspect TKP and normalized Random Full SKD battery", () => {
    const totals = { TWK: 0, TIU: 0, TKP: 0 };
    for (const cat of SKD_CPNS_2026_CATEGORIES) {
      const sub = getSkdSubtestKey(cat);
      expect(sub).not.toBeNull();
      totals[sub!] += SKD_CPNS_2026_QUOTAS[cat] ?? 0;
    }
    expect(totals).toEqual({ TWK: 30, TIU: 35, TKP: 45 });
    expect(Object.values(SKD_CPNS_2026_QUOTAS).reduce((a, b) => a + b, 0)).toBe(110);
    expect(SKD_CPNS_2026_QUOTAS["Work Personality"]).toBe(11);
    expect(SKD_CPNS_2026_QUOTAS["Behavioral Competencies"]).toBe(10);
    expect(SKD_CPNS_2026_QUOTAS["Situational Judgement"]).toBe(9);
    expect(SKD_CPNS_2026_QUOTAS["TKP Anti-Radikalisme"]).toBe(7);
    expect(SKD_CPNS_2026_QUOTAS["TKP TIK & Layanan Digital"]).toBe(8);

    const gov = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN")!;
    const randomSkd = gov.batteries.find(
      (b) => !b.tryoutPackageIndex && b.type === "Simulasi Penuh SKD CPNS (110 Soal)",
    );
    expect(randomSkd).toBeDefined();
    expect(randomSkd!.title).toBe("Simulasi Penuh SKD CPNS (110 Soal)");
    expect(
      isCpnsSkdAssessmentConfig({
        source: "assessment",
        category: randomSkd!.type,
        title: randomSkd!.title,
      }),
    ).toBe(true);
    expect(
      isCpnsSkdAssessmentConfig({
        source: "assessment",
        category: "Simulasi BUMN Tahap 1",
        title: "Simulasi BUMN Tahap 1",
      }),
    ).toBe(false);
  });

  it("stratifies Paket 1-8 across sub-categories without alphabetical clustering and serves pure 2026 Figural (2 Matriks + 2 Serial + 1 Analogi) in every Paket 1-8", () => {
    // 1. Real TIU Figural Spasial bank (24 Matriks 3x3 + 16 Serial + 8 Analogi + 27 Cube Nets):
    //    every Paket 1..8 gets 2 Matriks 3x3 + 2 Serial + 1 Analogi, 0 overlap across 40 slots
    const pureSpatial = filterSkdCategoryPool("TIU Figural Spasial", TIU_FIGURAL_SPATIAL_QUESTIONS, {
      pure2026: true,
      minNeeded: 40,
    });
    expect(pureSpatial).toHaveLength(48);
    const allPickedFiguralIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(pureSpatial, 5, pkg);
      expect(slice.length).toBe(5);
      const matriksCount = slice.filter((q) => /matriks/i.test(q.category ?? "")).length;
      const serialCount = slice.filter((q) => /\bserial\b/i.test(q.category ?? "")).length;
      const analogiCount = slice.filter((q) => /\banalogi\b/i.test(q.category ?? "")).length;
      expect(matriksCount, `Paket ${pkg} must have 2 Penalaran Matriks 3x3`).toBe(2);
      expect(serialCount, `Paket ${pkg} must have 2 Figural Serial`).toBe(2);
      expect(analogiCount, `Paket ${pkg} must have 1 Figural Analogi`).toBe(1);
      allPickedFiguralIds.push(...slice.map((q) => q.id));
    }
    expect(new Set(allPickedFiguralIds).size).toBe(40);

    // 2. General sub-category stratification prevents alphabetical clustering
    const mixedNationalPool: QuestionItem[] = [
      ...Array.from({ length: 16 }, (_, i) =>
        makeItem(`aaa_pancasila_${String(i).padStart(2, "0")}`, "National Foundation", "TWK - Pancasila"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeItem(`bbb_uud_${String(i).padStart(2, "0")}`, "National Foundation", "TWK - UUD 1945"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeItem(`ccc_bhinneka_${String(i).padStart(2, "0")}`, "National Foundation", "TWK - Bhinneka Tunggal Ika"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeItem(`ddd_nkri_${String(i).padStart(2, "0")}`, "National Foundation", "TWK - NKRI"),
      ),
    ];
    const allNatIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(mixedNationalPool, 6, pkg);
      expect(slice.length).toBe(6);
      const distinctCats = new Set(slice.map((q) => q.category));
      expect(distinctCats.size, `Paket ${pkg} must cover all 4 sub-pillars`).toBe(4);
      allNatIds.push(...slice.map((q) => q.id));
    }
    expect(new Set(allNatIds).size).toBe(48);
  });

  it("excludes GMAT Critical Reasoning, obsolete Sinonim/Antonim, BUMN AKHLAK, and double-counted Anti-Radikalisme/TIK from CPNS SKD pools", () => {
    // TIU Logical Reasoning: exclude GMAT arch_criticalreasoning_* unless explicitly tagged Silogisme / Penalaran Analitis
    const logicPool: QuestionItem[] = [
      makeItem("arch_criticalreasoning_001", "Logical Reasoning", "Critical Reasoning - Strengthen"),
      makeItem("arch_criticalreasoning_002", "Logical Reasoning", "Critical Reasoning - Weaken"),
      makeItem("arch_criticalreasoning_003", "Logical Reasoning", "Penalaran Analitis - Urutan"),
      makeItem("arch_logika_001", "Logical Reasoning", "Logika - Silogisme Kategoris"),
      makeItem("v2_logic_001", "Logical Reasoning", "Silogisme - Modus Tollens"),
      makeItem("cpns26_tiu_ana_01", "Penalaran Analitis & Data", "Penalaran Analitis - Jadwal"),
    ];
    const filteredLogic = filterSkdCategoryPool("Logical Reasoning", logicPool);
    expect(filteredLogic.map((q) => q.id)).not.toContain("arch_criticalreasoning_001");
    expect(filteredLogic.map((q) => q.id)).not.toContain("arch_criticalreasoning_002");
    expect(filteredLogic.map((q) => q.id)).toContain("arch_criticalreasoning_003");
    expect(filteredLogic.map((q) => q.id)).toContain("arch_logika_001");
    expect(filteredLogic.map((q) => q.id)).toContain("v2_logic_001");
    expect(filteredLogic.map((q) => q.id)).toContain("cpns26_tiu_ana_01");

    // TIU Verbal Reasoning: exclude Sinonim & Antonim
    const verbalPool: QuestionItem[] = [
      makeItem("arch_verbal_001", "Verbal Reasoning", "Verbal - Sinonim"),
      makeItem("arch_verbal_002", "Verbal Reasoning", "Verbal - Antonim"),
      makeItem("arch_verbal_003", "Verbal Reasoning", "Verbal - Analogi Kalimat"),
      makeItem("arch_verbal_004", "Verbal Reasoning", "Verbal - Padanan Hubungan"),
    ];
    const filteredVerbal = filterSkdCategoryPool("Verbal Reasoning", verbalPool);
    expect(filteredVerbal.map((q) => q.id)).toEqual(["arch_verbal_003", "arch_verbal_004"]);

    // TKP Work Personality: exclude Anti-Radikalisme
    const wpPool: QuestionItem[] = [
      makeItem("arch_tkp_001", "Work Personality", "TKP - Pelayanan Publik"),
      makeItem("arch_tkp_003", "Work Personality", "TKP - Sosial Budaya"),
      makeItem("arch_tkp_011", "Work Personality", "TKP - Anti Radikalisme"),
      makeItem("arch_tkp_025", "Work Personality", "TKP - Anti-Radikalisme"),
    ];
    const filteredWp = filterSkdCategoryPool("Work Personality", wpPool);
    expect(filteredWp.map((q) => q.id)).toEqual(["arch_tkp_001", "arch_tkp_003"]);

    // TKP Behavioral Competencies: exclude BUMN AKHLAK (cur_behav_* or /akhlak/i) & TIK
    const behavPool: QuestionItem[] = [
      makeItem("cur_behav_001", "Behavioral Competencies", "Core Values AKHLAK - Amanah"),
      makeItem("bumn_akhlak_02", "Behavioral Competencies", "AKHLAK Kolaboratif"),
      makeItem("arch_tkp_004", "Behavioral Competencies", "TKP - Teknologi Informasi"),
      makeItem("arch_tkp_007", "Behavioral Competencies", "TKP - TIK"),
      makeItem("arch_tkp_002", "Behavioral Competencies", "TKP - Jejaring Kerja"),
      makeItem("arch_tkp_005", "Behavioral Competencies", "TKP - Profesionalisme"),
    ];
    const filteredBehav = filterSkdCategoryPool("Behavioral Competencies", behavPool);
    expect(filteredBehav.map((q) => q.id)).toEqual(["arch_tkp_002", "arch_tkp_005"]);

    // deduplicateQuestionContent also deduplicates repeated IDs cleanly
    const dupPool = [behavPool[4], behavPool[4], behavPool[5]];
    expect(deduplicateQuestionContent(dupPool).map((q) => q.id)).toEqual([
      "arch_tkp_002",
      "arch_tkp_005",
    ]);
  });

  it("preserves true black (#18181b) and true white (#ffffff) fills in themeQuestionSvg across Dark and Light modes", () => {
    const rawSvg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 100' width='200' height='100'><rect width='200' height='100' fill='#ffffff'/><polygon points='10,80 40,20 70,80' fill='#18181b'/><rect x='90' y='20' width='60' height='60' fill='#ffffff' stroke='#18181b' stroke-width='2'/></svg>`;
    const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(rawSvg)}`;

    const darkDecoded = decodeURIComponent(themeQuestionSvg(dataUri, "dark"));
    const lightDecoded = decodeURIComponent(themeQuestionSvg(dataUri, "light"));

    for (const decoded of [darkDecoded, lightDecoded]) {
      expect(decoded).toContain("fill='#18181b'");
      expect(decoded).toContain("fill='#ffffff'");
      expect(decoded).not.toContain("#edf2fc");
      expect(decoded).not.toContain("#303b50");
      // Outer full-canvas white backdrop rect is stripped cleanly so #f8fafc paper frame shows through
      expect(decoded).not.toContain("width='200' height='100' fill='#ffffff'");
    }
  });

  it("remaps all 11 previously failing Paket 1 discussions cleanly with 0 fallback banners and zero contradiction against Kunci", () => {
    const shuffledOrder = ["d", "b", "e", "c", "a"]; // A->E, B->B, C->D, D->A, E->C
    const makeShuffled = (
      id: string,
      discussion: string,
      correct: string,
      extras: Partial<QuestionItem> = {},
    ): QuestionItem => ({
      id,
      type: "TWK Integritas",
      question: "Soal uji remap",
      options: shuffledOrder.map((oid) => ({ id: oid, text: `Pilihan ${oid}` })),
      sourceOptionOrder: ["a", "b", "c", "d", "e"],
      correct,
      discussion,
      ...extras,
    });

    // 1-6: cpns26_twk_int_01..06 patterns ("Kenapa bukan A atau B?", "seperti A", "(B) tidak", "Kenapa bukan A, B, atau C?", "Kenapa bukan D?")
    const int01 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_01",
        "1. Berdasarkan Pasal 12C UU No. 20 Tahun 2001.\n2. Kenapa bukan A atau B? Batas waktu bukan 30 hari kalender seperti A), dan pengembalian sepihak ke rekanan (B) tidak memenuhi mekanisme KPK.",
        "c",
      ),
    );
    expect(int01.sourceLabels).toEqual([]);
    expect(int01.text).toContain("Kenapa bukan E atau B?");
    expect(int01.text).toContain("seperti E)");
    expect(int01.text).toContain("(B) tidak");

    const int02 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_02",
        "1. Karena Rp15.000.000,00 melampaui batas tersebut, pilihan A tepat.\n2. Kenapa bukan B atau C? Ambang batas bukan Rp50.000.000,00 (B), dan bukan berimbang (C); beban di jaksa.",
        "a",
      ),
    );
    expect(int02.sourceLabels).toEqual([]);
    expect(int02.text).toContain("pilihan E tepat");
    expect(int02.text).toContain("Kenapa bukan B atau D?");
    expect(int02.text).toContain("(B),");
    expect(int02.text).toContain("(D);");

    const int03 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_03",
        "2. Kenapa bukan A, B, atau C? Pakta tambahan (A) maupun delegasi sebagian (C) tidak menghilangkan bias, sedangkan menggugurkan sepihak (B) melanggar keadilan.",
        "d",
      ),
    );
    expect(int03.sourceLabels).toEqual([]);
    expect(int03.text).toContain("Kenapa bukan E, B, atau D?");
    expect(int03.text).toContain("Pakta tambahan (E)");
    expect(int03.text).toContain("delegasi sebagian (D)");
    expect(int03.text).toContain("menggugurkan sepihak (B)");

    const int04 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_04",
        "2. Kenapa bukan A atau C? Pada suap (A) ada pertemuan kehendak, dan pada gratifikasi (C) bersifat tanam budi.",
        "b",
      ),
    );
    expect(int04.sourceLabels).toEqual([]);
    expect(int04.text).toContain("Kenapa bukan E atau D?");
    expect(int04.text).toContain("Pada suap (E)");
    expect(int04.text).toContain("gratifikasi (D)");

    const int05 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_05",
        "2. Kenapa bukan A atau B? Pengembalian sebelum penyidikan (A) maupun TGR administratif (B) tidak menggugurkan pidana.",
        "e",
      ),
    );
    expect(int05.sourceLabels).toEqual([]);
    expect(int05.text).toContain("Kenapa bukan E atau B?");
    expect(int05.text).toContain("penyidikan (E)");

    const int06 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_twk_int_06",
        "2. Kenapa bukan D? Inti dilema adalah perlawanan aktif terhadap pemalsuan bukti keuangan.",
        "a",
      ),
    );
    expect(int06.sourceLabels).toEqual([]);
    expect(int06.text).toContain("Kenapa bukan A?");

    // 7: arch_twk_003 (person initials A.A. Maramis, L.N. Palar, A.H. Nasution + Opsi C tepat + Opsi A, B, D, dan E keliru)
    const twk003 = makeShuffled(
      "arch_twk_003",
      "1. Opsi C tepat karena mandat cadangan dikirim kepada A.A. Maramis, Sudarsono, dan L.N. Palar di New Delhi.\n2. Opsi A, B, D, dan E keliru karena A.H. Nasution berperan di Jawa.",
      "c",
      {
        options: ["c", "b", "e", "a", "d"].map((oid) => ({ id: oid, text: `Pilihan ${oid}` })),
      },
    );
    const keyLetter003 = optionLabel(twk003.options.findIndex((o) => o.id === twk003.correct));
    expect(keyLetter003).toBe("A");
    const res003 = getDiscussionForOptions(twk003);
    expect(res003.sourceLabels).toEqual([]);
    expect(res003.text).toContain("Opsi A tepat");
    expect(res003.text).toContain("Opsi D, B, E, dan C keliru");
    expect(res003.text).toContain("A.A. Maramis");
    expect(res003.text).toContain("L.N. Palar");
    expect(res003.text).toContain("A.H. Nasution");

    // 8: arch_criticalreasoning_006 (acronym R&D must NOT trigger fallback)
    const cr006 = getDiscussionForOptions(
      makeShuffled(
        "arch_criticalreasoning_006",
        "Argumen: Anggaran R&D Naik -> Inovasi Naik. Merekrut talenta R&D terbaik (pilihan A) memperkuat kapabilitas B&W dan R&D.",
        "a",
      ),
    );
    expect(cr006.sourceLabels).toEqual([]);
    expect(cr006.text).toContain("Anggaran R&D Naik");
    expect(cr006.text).toContain("B&W");
    expect(cr006.text).toContain("(pilihan E)");

    // 9 & 10: cpns26_fig_cube_02 & 03 (cube faces Sisi A..F / B-C-D-E preserved while final option letter remaps cleanly)
    const cube02 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_fig_cube_02",
        "Pada pola 1-4-1, empat sisi di baris tengah (B-C-D-E) membentuk dinding (B lawan D, C lawan E). Sisa dua sayap di baris atas (A) dan baris bawah (F) saling berhadapan. Jadi, saat kubus dilipat penuh, Sisi A tepat berhadapan dengan Sisi F (E).",
        "e",
        {
          type: "TIU Figural Spasial",
          options: ["a", "e", "b", "c", "d"].map((oid) => ({ id: oid, text: `Sisi ${oid}` })),
          visual: {
            kind: "figural-cube-net",
            caption: "Jaring Kubus 1-4-1",
            cells: [
              { row: 0, col: 0, faceLabel: "A" },
              { row: 1, col: 0, faceLabel: "B" },
              { row: 1, col: 1, faceLabel: "C" },
              { row: 1, col: 2, faceLabel: "D" },
              { row: 1, col: 3, faceLabel: "E" },
              { row: 2, col: 0, faceLabel: "F" },
            ],
            highlightFace: "A",
          },
        },
      ),
    );
    expect(cube02.sourceLabels).toEqual([]);
    expect(cube02.text).toContain("(B-C-D-E)");
    expect(cube02.text).toContain("baris atas (A) dan baris bawah (F)");
    expect(cube02.text).toContain("Sisi A tepat berhadapan dengan Sisi F (B).");

    const cube03 = getDiscussionForOptions(
      makeShuffled(
        "cpns26_fig_cube_03",
        "Pada baris tengah B-C-D-E, C melompati D menuju E (B lawan D, dan A lawan F). Jadi, saat kubus dilipat penuh, Sisi C tepat berhadapan dengan Sisi E (D).",
        "d",
        {
          type: "TIU Figural Spasial",
          options: ["d", "a", "b", "c", "e"].map((oid) => ({ id: oid, text: `Sisi ${oid}` })),
        },
      ),
    );
    expect(cube03.sourceLabels).toEqual([]);
    expect(cube03.text).toContain("B-C-D-E");
    expect(cube03.text).toContain("Sisi C tepat berhadapan dengan Sisi E (A).");

    // 11: arch_tkp_019 ("seperti D." inside weighted Poin 5..1 discussion)
    const tkp019 = getDiscussionForOptions(
      makeShuffled(
        "arch_tkp_019",
        "Poin 5 (D) paling kuat. Poin 4 (C) baik, namun belum aktif menjembatani kedekatan sosial sehari-hari seperti D. Poin 3 (A), Poin 2 (B), dan Poin 1 (E).",
        "d",
        {
          type: "Work Personality",
          scores: { d: 5, c: 4, a: 3, b: 2, e: 1 },
        },
      ),
    );
    expect(tkp019.sourceLabels).toEqual([]);
    expect(tkp019.text).toContain("Poin 5 (A)");
    expect(tkp019.text).toContain("seperti A.");
    expect(tkp019.text).toContain("Poin 4 (D)");
    expect(tkp019.text).toContain("Poin 3 (E)");
  });

  it("guards moduleRemediation so TKP/TWK prose with 'peluang', 'pangkat', 'akar', 'jarak', 'modus', or 'persamaan' never recommends math modules", () => {
    const tkpPeluangMods = findRecommendedModulesForTopic(
      "Behavioral Competencies",
      "Rekan kerja memberi peluang kolaborasi lintas bidang untuk mempercepat pelayanan warga.",
      2,
    );
    expect(tkpPeluangMods.some((m) => m.id === "mod-12-peluang-kombinatorika")).toBe(false);
    expect(tkpPeluangMods[0]?.id).toBe("mod-21-tkp-pelayanan-jejaring");

    const twkProseLeakCheck = findRecommendedModulesForTopic(
      "TWK Integritas",
      "Modus korupsi saat kenaikan pangkat menghambat persamaan hak dan merusak akar integritas ASN.",
      2,
    );
    expect(twkProseLeakCheck.every((m) => m.moduleNumber >= 17)).toBe(true);

    // Numeric topic still cleanly recommends Modul 12 for 'peluang'
    const quantPeluang = findPrimaryModuleForMistake(
      "Quantitative Reasoning",
      "Berapakah peluang terambilnya dua bola merah secara bersamaan?",
    );
    expect(quantPeluang?.id).toBe("mod-12-peluang-kombinatorika");
  });

  it("separates blank/unanswered items from Gap Konsep in computeMistakeAutopsy and uses humanized Indonesian topic labels", () => {
    const questions: QuestionItem[] = [
      ...Array.from({ length: 10 }, (_, i) =>
        makeItem(`sjt-${i}`, "Situational Judgement", "TKP - Profesionalisme", {
          scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
        }),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeItem(`twk-${i}`, "National Foundation", "TWK - Pancasila"),
      ),
    ];
    // 2 answered wrong on Situational Judgement, 18 blank/unanswered!
    const userAnswers: (string | null)[] = [
      "e",
      "e",
      ...Array.from({ length: 18 }, () => null),
    ];
    const durations = [40, 42, ...Array.from({ length: 18 }, () => 0)];

    const payload: QuizResultPayload = {
      score: 2,
      rawPoints: 2,
      maxPoints: 100,
      isSJT: true,
      questions,
      userAnswers,
      flaggedIndices: [],
      timeTaken: 90,
      totalTime: 1200,
      correctAnswers: 0,
      incorrectAnswers: 2,
      unanswered: 18,
      source: "assessment",
      quizName: "Tryout SKD CPNS Paket 1 (110 Soal)",
      categoryBreakdown: [],
      questionDurationsSec: durations,
      targetSecondsPerQuestion: 55,
    };

    const autopsy = computeMistakeAutopsy(payload);
    expect(autopsy).not.toBeNull();
    expect(autopsy!.unansweredCount).toBe(18);
    expect(autopsy!.conceptGapCount).toBe(2);
    expect(autopsy!.totalMissed).toBe(20);
    expect(autopsy!.primaryCause).toBe("unanswered");
    expect(autopsy!.topGapTopic).toBe("Situational Judgement");
    expect(autopsy!.topGapTopicLabel).toBe("TKP · Dilema Situasional ASN");
    expect(autopsy!.topGapTopicCount).toBe(2);
    expect(autopsy!.recommendation).toContain("18 soal belum dijawab");
    expect(autopsy!.recommendation).toContain("TKP · Dilema Situasional ASN (2 soal)");
    expect(autopsy!.recommendation).not.toContain("Situational Judgement");

    // When answered errors dominate (0 blank), recommendation reports humanized label and accurate topic count
    const answeredOnlyPayload: QuizResultPayload = {
      ...payload,
      questions: [questions[0], questions[1], questions[10], questions[11]],
      userAnswers: ["e", "e", "c", "a"], // 2 SJT concept_gap + 1 TWK concept_gap + 1 TWK correct
      questionDurationsSec: [40, 42, 45, 30],
      unanswered: 0,
    };
    const answeredAutopsy = computeMistakeAutopsy(answeredOnlyPayload);
    expect(answeredAutopsy!.unansweredCount).toBe(0);
    expect(answeredAutopsy!.conceptGapCount).toBe(3);
    expect(answeredAutopsy!.primaryCause).toBe("concept_gap");
    expect(answeredAutopsy!.recommendation).toContain("TKP · Dilema Situasional ASN: 2 soal");
    expect(answeredAutopsy!.recommendation).not.toContain("Situational Judgement");
  });

  it("formats inline ASCII exponents like p^2 cleanly into Unicode superscripts", () => {
    expect(formatInlineMathNotation("Diketahui p^2 = 16 dan x^3 - 10^-2 = y^2.")).toBe(
      "Diketahui p² = 16 dan x³ - 10⁻² = y².",
    );
    expect(formatInlineMathNotation("Suku ke-n adalah 2^n + (a+b)^2")).toBe(
      "Suku ke-n adalah 2ⁿ + (a+b)²",
    );
    expect(formatInlineMathNotation("Teks biasa tanpa pangkat")).toBe("Teks biasa tanpa pangkat");
  });

  it("prevents early finish blank items from flooding Mistake Bank while preserving wrong and flagged items", () => {
    const questions = Array.from({ length: 10 }, (_, i) =>
      makeItem(`twk-guard-${i}`, "National Foundation", "TWK - Pancasila"),
    );
    // 2 answered wrong (idx 0, 1), 1 answered correct (idx 2), 1 flagged blank (idx 5), 6 unflagged blank
    const userAnswers: (string | null)[] = ["b", "c", "a", null, null, null, null, null, null, null];
    const payload: QuizResultPayload = {
      score: 10,
      rawPoints: 1,
      maxPoints: 10,
      isSJT: false,
      questions,
      userAnswers,
      flaggedIndices: [5],
      timeTaken: 120,
      totalTime: 600,
      correctAnswers: 1,
      incorrectAnswers: 2,
      unanswered: 7,
      source: "assessment",
      quizName: "Tryout SKD CPNS Paket 1 (110 Soal)",
      categoryBreakdown: [],
      targetSecondsPerQuestion: 60,
    };

    const reconciled = reconcileQuizResultWithMistakeBank({}, payload, false, "2026-12-02");
    const mistakeIds = Object.values(reconciled.nextMap)
      .filter((e) => e.isMistake)
      .map((e) => e.question.id)
      .sort();
    expect(mistakeIds).toEqual(["twk-guard-0", "twk-guard-1", "twk-guard-5"]);
    expect(reconciled.newlyAddedCount).toBe(3);
  });

  it("remaps Paket 1 prose patterns (Divisi/Kolom/Tim/C(n,k)/mobil/sedangkan/comma-list) cleanly with zero fallback banner", () => {
    const shuffled = (id: string, discussion: string) => {
      const q = makeItem(id, "Verbal Reasoning", "TIU - Analogi Kalimat", { discussion });
      return {
        ...q,
        options: [q.options[2], q.options[4], q.options[1], q.options[3], q.options[0]],
        sourceOptionOrder: ["a", "b", "c", "d", "e"],
      };
    };
    // Map: A->E, B->C, C->A, D->D, E->B
    const verbal002 = getDiscussionForOptions(
      shuffled(
        "arch_verbal_002",
        "Pilihan E tepat. Pilihan A jebakan, B dan C berpola syarat positif, sedangkan D berpola konsesif.",
      ),
    );
    expect(verbal002.sourceLabels).toEqual([]);
    expect(verbal002.text).toBe(
      "Pilihan B tepat. Pilihan E jebakan, C dan A berpola syarat positif, sedangkan D berpola konsesif.",
    );

    const quant008 = getDiscussionForOptions(
      shuffled(
        "arch_quantitativecomparison_008",
        "Kolom A = 0,16, sedangkan Kolom B = 0,80. Kuantitas B lebih besar daripada Kuantitas A (pilihan B).",
      ),
    );
    expect(quant008.sourceLabels).toEqual([]);
    expect(quant008.text).toContain("Kolom A = 0,16");
    expect(quant008.text).toContain("(pilihan C)");

    const comb73 = getDiscussionForOptions(
      shuffled("cpns26_tiu_qk_73", "Total = C(10, 2) = 45. Peluang = 1/3 (C)."),
    );
    expect(comb73.sourceLabels).toEqual([]);
    expect(comb73.text).toBe("Total = C(10, 2) = 45. Peluang = 1/3 (A).");

    const logika001 = getDiscussionForOptions(
      shuffled("arch_logika_001", "Jika 'Semua A adalah B', dan 'C adalah A', maka 'C pasti B'."),
    );
    expect(logika001.sourceLabels).toEqual([]);
    expect(logika001.text).toContain("'Semua A adalah B'");
  });

  it("isolates Paket 1-8 (standard), Paket 9-10 (cpns26_hard_*), Paket 11-12 (cpns26_ext_*), Paket 13-14 (p13/p14), and Paket 15-16 (p15/p16) with zero leakage", () => {
    expect(getSkdPackageBand(1)).toBe("standard");
    expect(getSkdPackageBand(8)).toBe("standard");
    expect(getSkdPackageBand(9)).toBe("hard");
    expect(getSkdPackageBand(10)).toBe("hard");
    expect(getSkdPackageBand(11)).toBe("extreme");
    expect(getSkdPackageBand(12)).toBe("extreme");
    expect(getSkdPackageBand(13)).toBe("p13");
    expect(getSkdPackageBand(14)).toBe("p14");
    expect(getSkdPackageBand(15)).toBe("p15");
    expect(getSkdPackageBand(16)).toBe("p16");
    expect(getSkdRelativePackageIndex(9)).toBe(1);
    expect(getSkdRelativePackageIndex(10)).toBe(2);
    expect(getSkdRelativePackageIndex(11)).toBe(1);
    expect(getSkdRelativePackageIndex(12)).toBe(2);
    expect(getSkdRelativePackageIndex(13)).toBe(1);
    expect(getSkdRelativePackageIndex(14)).toBe(1);
    expect(getSkdRelativePackageIndex(15)).toBe(1);
    expect(getSkdRelativePackageIndex(16)).toBe(1);

    const stdSpatial = TIU_FIGURAL_SPATIAL_QUESTIONS;
    const hardMatriks = Array.from({ length: 4 }, (_, i) =>
      makeItem(`cpns26_hard_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
    );
    const hardSerial = Array.from({ length: 4 }, (_, i) =>
      makeItem(`cpns26_hard_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
    );
    const hardAnalogi = Array.from({ length: 2 }, (_, i) =>
      makeItem(`cpns26_hard_fig_ana_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Analogi"),
    );
    const extMatriks = Array.from({ length: 4 }, (_, i) =>
      makeItem(`cpns26_ext_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
    );
    const extSerial = Array.from({ length: 4 }, (_, i) =>
      makeItem(`cpns26_ext_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
    );
    const extAnalogi = Array.from({ length: 2 }, (_, i) =>
      makeItem(`cpns26_ext_fig_ana_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Analogi"),
    );
    const p13Spatial = [
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p13_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
      ),
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p13_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
      ),
      makeItem("cpns26_p13_fig_ana_1", "TIU Figural Spasial", "TIU Figural - Analogi"),
    ];
    const p14Spatial = [
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p14_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
      ),
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p14_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
      ),
      makeItem("cpns26_p14_fig_ana_1", "TIU Figural Spasial", "TIU Figural - Analogi"),
    ];
    const p15Spatial = [
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p15_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
      ),
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p15_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
      ),
      makeItem("cpns26_p15_fig_ana_1", "TIU Figural Spasial", "TIU Figural - Analogi"),
    ];
    const p16Spatial = [
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p16_fig_mat_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Penalaran Matriks 3x3"),
      ),
      ...Array.from({ length: 2 }, (_, i) =>
        makeItem(`cpns26_p16_fig_ser_${i + 1}`, "TIU Figural Spasial", "TIU Figural - Serial"),
      ),
      makeItem("cpns26_p16_fig_ana_1", "TIU Figural Spasial", "TIU Figural - Analogi"),
    ];
    const mixed = [...stdSpatial, ...hardMatriks, ...hardSerial, ...hardAnalogi, ...extMatriks, ...extSerial, ...extAnalogi, ...p13Spatial, ...p14Spatial, ...p15Spatial, ...p16Spatial];

    const baselineStd = filterSkdCategoryPool("TIU Figural Spasial", stdSpatial, {
      pure2026: true,
      minNeeded: 40,
    });
    const isolatedStd = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "standard",
      minNeeded: 40,
    });
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      expect(pickTryoutPackageSlice(isolatedStd, 5, pkg).map((q) => q.id)).toEqual(
        pickTryoutPackageSlice(baselineStd, 5, pkg).map((q) => q.id),
      );
    }

    const hardPool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "hard",
      minNeeded: 10,
    });
    const hardP9 = pickTryoutPackageSlice(hardPool, 5, getSkdRelativePackageIndex(9));
    const hardP10 = pickTryoutPackageSlice(hardPool, 5, getSkdRelativePackageIndex(10));
    expect(hardP9).toHaveLength(5);
    expect(hardP10).toHaveLength(5);
    expect([...hardP9, ...hardP10].every((q) => getQuestionSkdBand(q) === "hard")).toBe(true);
    expect(new Set([...hardP9, ...hardP10].map((q) => q.id)).size).toBe(10);

    const extPool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "extreme",
      minNeeded: 10,
    });
    const extP11 = pickTryoutPackageSlice(extPool, 5, getSkdRelativePackageIndex(11));
    const extP12 = pickTryoutPackageSlice(extPool, 5, getSkdRelativePackageIndex(12));
    expect(extP11).toHaveLength(5);
    expect(extP12).toHaveLength(5);
    expect([...extP11, ...extP12].every((q) => getQuestionSkdBand(q) === "extreme")).toBe(true);
    expect(new Set([...extP11, ...extP12].map((q) => q.id)).size).toBe(10);

    const p13Pool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "p13",
      minNeeded: 5,
    });
    const sliceP13 = pickTryoutPackageSlice(p13Pool, 5, getSkdRelativePackageIndex(13));
    expect(sliceP13).toHaveLength(5);
    expect(sliceP13.every((q) => getQuestionSkdBand(q) === "p13")).toBe(true);

    const p14Pool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "p14",
      minNeeded: 5,
    });
    const sliceP14 = pickTryoutPackageSlice(p14Pool, 5, getSkdRelativePackageIndex(14));
    expect(sliceP14).toHaveLength(5);
    expect(sliceP14.every((q) => getQuestionSkdBand(q) === "p14")).toBe(true);
    expect(new Set([...sliceP13, ...sliceP14].map((q) => q.id)).size).toBe(10);

    const p15Pool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "p15",
      minNeeded: 5,
    });
    const sliceP15 = pickTryoutPackageSlice(p15Pool, 5, getSkdRelativePackageIndex(15));
    expect(sliceP15).toHaveLength(5);
    expect(sliceP15.every((q) => getQuestionSkdBand(q) === "p15")).toBe(true);

    const p16Pool = filterSkdCategoryPool("TIU Figural Spasial", mixed, {
      pure2026: true,
      packageBand: "p16",
      minNeeded: 5,
    });
    const sliceP16 = pickTryoutPackageSlice(p16Pool, 5, getSkdRelativePackageIndex(16));
    expect(sliceP16).toHaveLength(5);
    expect(sliceP16.every((q) => getQuestionSkdBand(q) === "p16")).toBe(true);
    expect(new Set([...sliceP13, ...sliceP14, ...sliceP15, ...sliceP16].map((q) => q.id)).size).toBe(20);

    expect(
      filterSkdCategoryPool("TIU Figural Spasial", stdSpatial, {
        pure2026: true,
        packageBand: "hard",
        minNeeded: 10,
      }),
    ).toEqual([]);
  });

  it("registers Paket 9-10, 13-14 (c-plum hard) and Paket 11-12, 15-16 (c-wine extreme) with full 110q KepmenPANRB quotas", () => {
    const govt = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN");
    expect(govt?.description).toContain("Paket 1-16");
    expect(govt?.description).toContain("1.760 soal unik");

    const pakets = Array.from({ length: 16 }, (_, i) =>
      govt?.batteries.find((b) => b.tryoutPackageIndex === i + 1),
    );
    expect(pakets.every(Boolean)).toBe(true);

    for (const pkg of pakets) {
      expect(pkg!.defaultQuestions).toBe(110);
      expect(pkg!.defaultMinutes).toBe(100);
      expect(pkg!.exerciseCategories).toEqual(SKD_CPNS_2026_CATEGORIES);
      expect(pkg!.categoryQuotas).toEqual(SKD_CPNS_2026_QUOTAS);
      expect(
        isPureCpns2026AssessmentConfig({
          source: "assessment",
          category: pkg!.type,
          title: pkg!.title,
        }),
      ).toBe(true);
    }

    for (const idx of [9, 10, 13, 14]) {
      const p = pakets[idx - 1]!;
      expect(p.difficultyTier).toBe("hard");
      expect(p.difficultyLabel).toContain("Zona Pusat 430+");
      expect(p.cardVariant).toBe("c-plum");
    }
    for (const idx of [11, 12, 15, 16]) {
      const p = pakets[idx - 1]!;
      expect(p.difficultyTier).toBe("extreme");
      expect(p.difficultyLabel).toContain("Top 1%");
      expect(p.cardVariant).toBe("c-wine");
    }
    for (const idx of [1, 2, 3, 4, 5, 6, 7, 8]) {
      expect(pakets[idx - 1]!.cardVariant).toBeUndefined();
    }
    expect(getSkdBandIdPrefix("standard")).toBeNull();
    expect(getSkdBandIdPrefix("hard")).toBe("cpns26_hard_");
    expect(getSkdBandIdPrefix("extreme")).toBe("cpns26_ext_");
    expect(getSkdBandIdPrefix("p13")).toBe("cpns26_p13_");
    expect(getSkdBandIdPrefix("p14")).toBe("cpns26_p14_");
    expect(getSkdBandIdPrefix("p15")).toBe("cpns26_p15_");
    expect(getSkdBandIdPrefix("p16")).toBe("cpns26_p16_");
  });
});
