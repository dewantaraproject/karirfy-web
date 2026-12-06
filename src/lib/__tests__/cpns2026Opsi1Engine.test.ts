import { describe, expect, it } from "vitest";
import {
  ASSESSMENT_CATEGORIES,
  EXERCISE_DOMAINS,
  SKD_CPNS_2026_CATEGORIES,
  SKD_CPNS_2026_QUOTAS,
} from "../../data/curriculum";
import { CPNS_TWK_INTEGRITAS_QUESTIONS } from "../../data/questionBank/cpnsTwkIntegritas";
import { CPNS_2026_TIU_EXPANSION_QUESTIONS } from "../../data/questionBank/cpns2026TiuExpansion";
import { TIU_QUANTITATIVE_COMPARE_QUESTIONS } from "../../data/questionBank/tiuQuantitativeCompare";
import {
  CPNS_2026_PASSING_GRADE_TRACKS,
  CPNS_2026_TIE_BREAKER_ORDER,
  evaluateSkd2026Eligibility,
} from "../cpns2026ScoreEstimator";
import {
  classifyFiguralSubtype,
  classifyNumericSubtype,
  classifyVerbalLogicSubtype,
  filterSkdCategoryPool,
  getQuestionThemeKey,
  isCalibrated2026TkpCategory,
  isCalibrated2026TwkCategory,
  isCpnsSkdAssessmentConfig,
  isPure2026FiguralSubtype,
  isPure2026VerbalSubtype,
  isPureCpns2026AssessmentConfig,
  pickTryoutPackageSlice,
} from "../questionService";
import { normalizeNumericalMatrix } from "../questionRows";
import { computeOfficialScoreSummary, getSkdTopicDisplayLabel } from "../quizGrading";
import { buildTrackPassingReadiness } from "../statsAnalytics";
import type { QuestionItem } from "../../types";

function makeQ(
  id: string,
  type: string,
  category: string,
  overrides: Partial<QuestionItem> = {},
): QuestionItem {
  return {
    id,
    type,
    category,
    question: `Soal uji ${id} untuk kategori ${category}.`,
    options: [
      { id: "a", text: "Opsi A" },
      { id: "b", text: "Opsi B" },
      { id: "c", text: "Opsi C" },
      { id: "d", text: "Opsi D" },
      { id: "e", text: "Opsi E" },
    ],
    correct: "a",
    verifiedAt: "2026-12-01T00:00:00Z",
    ...overrides,
  };
}

describe("Tahap 1: KepmenPANRB 674/2026 Opsi 1 Engine, Bugs A/B/C, Theme Dedup & Passing Grades (Web)", () => {
  it("fixes Bug A: never lets Ketidaksamaan/Kubus hijack Abstract Reasoning and serves 4 Matriks + 4 Serial + 3 Analogi per Paket 1..8", () => {
    const abstractPool: QuestionItem[] = [
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`abs_mat_${i + 1}`, "Abstract Reasoning", "TIU Figural - Penalaran Matriks 3x3", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`abs_ser_${i + 1}`, "Abstract Reasoning", "TIU Figural - Serial", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      ...Array.from({ length: 20 }, (_, i) =>
        makeQ(`abs_ana_${i + 1}`, "Abstract Reasoning", "TIU Figural - Analogi", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      // Legacy non-2026 figural items that must be excluded in pure 2026 CPNS tryouts
      ...Array.from({ length: 12 }, (_, i) =>
        makeQ(`arch_fig_odd_${i + 1}`, "Abstract Reasoning", "Figural - Ketidaksamaan", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeQ(`arch_fig_cube_${i + 1}`, "Abstract Reasoning", "Figural - Jaring Kubus", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      makeQ("v3_abs_gear_01", "Abstract Reasoning", "Mekanika Visual - Roda Gigi & Katrol"),
      makeQ("arch_figural_055", "Abstract Reasoning", "Figural - Lipat Kertas"),
      makeQ("v3_abs_clk_01", "Abstract Reasoning", "Figural - Pencerminan Jam"),
      makeQ("v3_abs_blk_01", "Abstract Reasoning", "Spasial 3D - Hitung Balok"),
      makeQ("v3_abs_top_01", "Abstract Reasoning", "Spasial 3D - Proyeksi Tampak Atas"),
      makeQ("v3_abs_tan_01", "Abstract Reasoning", "Figural - Gabungan Tangram"),
    ];

    // Simulated post-Tahap 2 TIU Figural Spasial with in-place replaced IDs (category-first classification!)
    const spatialPool: QuestionItem[] = [
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(
          `cpns26_fig_odd_${String(i + 1).padStart(2, "0")}`,
          "TIU Figural Spasial",
          "TIU Figural - Penalaran Matriks 3x3",
          { imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E" },
        ),
      ),
      ...Array.from({ length: 14 }, (_, i) =>
        makeQ(
          `cpns26_fig_odd_${String(i + 25).padStart(2, "0")}`,
          "TIU Figural Spasial",
          "TIU Figural - Serial",
          { imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E" },
        ),
      ),
      makeQ("cpns26_fig_cube_28", "TIU Figural Spasial", "TIU Figural - Serial", {
        imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
      }),
      makeQ("cpns26_fig_cube_29", "TIU Figural Spasial", "TIU Figural - Serial", {
        imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
      }),
      ...Array.from({ length: 8 }, (_, i) =>
        makeQ(
          `cpns26_fig_cube_${String(i + 30).padStart(2, "0")}`,
          "TIU Figural Spasial",
          "TIU Figural - Analogi",
          { imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E" },
        ),
      ),
      ...Array.from({ length: 27 }, (_, i) =>
        makeQ(
          `cpns26_fig_cube_${String(i + 1).padStart(2, "0")}`,
          "TIU Figural Spasial",
          "TIU Figural Spasial 3D - Jaring Kubus",
          { imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E" },
        ),
      ),
    ];

    // Verify category-first overrides legacy ID prefixes
    expect(classifyFiguralSubtype(spatialPool[0])).toBe("matriks");
    expect(classifyFiguralSubtype(spatialPool[24])).toBe("serial");
    expect(classifyFiguralSubtype(spatialPool[38])).toBe("serial");
    expect(classifyFiguralSubtype(spatialPool[40])).toBe("analogi");
    expect(classifyFiguralSubtype(spatialPool[48])).toBe("cube");

    // Even WITHOUT filtering first, Bug A must NOT push odd/cube ahead of Matriks/Serial/Analogi
    const unfilteredP1 = pickTryoutPackageSlice(abstractPool, 6, 1);
    expect(unfilteredP1.every((q) => isPure2026FiguralSubtype(classifyFiguralSubtype(q)))).toBe(true);

    // Pure 2026 filter keeps only Matriks/Serial/Analogi for CPNS, while Kedinasan keeps legacy items
    const pureAbs = filterSkdCategoryPool("Abstract Reasoning", abstractPool, {
      pure2026: true,
      minNeeded: 48,
    });
    const pureSpa = filterSkdCategoryPool("TIU Figural Spasial", spatialPool, {
      pure2026: true,
      minNeeded: 40,
    });
    expect(pureAbs.every((q) => isPure2026FiguralSubtype(classifyFiguralSubtype(q)))).toBe(true);
    expect(pureSpa.every((q) => isPure2026FiguralSubtype(classifyFiguralSubtype(q)))).toBe(true);

    const kedinasanAbs = filterSkdCategoryPool("Abstract Reasoning", abstractPool, {
      pure2026: false,
    });
    expect(kedinasanAbs.length).toBe(abstractPool.length);

    // Paket 1..8 combined 11 figural slots = 4 Matriks 3x3 + 4 Serial + 3 Analogi, 0 repeats across 88 slots
    const allFigIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const absSlice = pickTryoutPackageSlice(pureAbs, 6, pkg);
      const spaSlice = pickTryoutPackageSlice(pureSpa, 5, pkg);
      const combined = [...absSlice, ...spaSlice];
      expect(combined).toHaveLength(11);
      const counts = { matriks: 0, serial: 0, analogi: 0 };
      for (const q of combined) {
        const st = classifyFiguralSubtype(q);
        expect(isPure2026FiguralSubtype(st)).toBe(true);
        counts[st as "matriks" | "serial" | "analogi"] += 1;
      }
      expect(counts, `Paket ${pkg} figural composition`).toEqual({
        matriks: 4,
        serial: 4,
        analogi: 3,
      });
      allFigIds.push(...combined.map((q) => q.id));
    }
    expect(new Set(allFigIds).size).toBe(88);

    // Safe graceful fallback when a legacy fixture has 0 pure-2026 items
    const legacyOnlyFixture = [
      makeQ("legacy_odd_1", "TIU Figural Spasial", "Figural Ketidaksamaan - Rotasi"),
      makeQ("legacy_cube_1", "TIU Figural Spasial", "Figural Spasial 3D - Jaring Kubus"),
    ];
    expect(
      filterSkdCategoryPool("TIU Figural Spasial", legacyOnlyFixture, {
        pure2026: true,
        minNeeded: 2,
      }),
    ).toHaveLength(2);
  });

  it("fixes Bug B: balances Berhitung, Deret, Perbandingan Kuantitatif (2-3 Data), and Soal Cerita across Paket 1..8 and excludes visual filler", () => {
    const qrPool: QuestionItem[] = [
      ...Array.from({ length: 18 }, (_, i) =>
        makeQ(`qr_deret_${i + 1}`, "Quantitative Reasoning", "TIU - Deret Angka"),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeQ(`qr_hitung_${i + 1}`, "Quantitative Reasoning", "TIU - Berhitung Cepat"),
      ),
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`qr_cerita_${i + 1}`, "Quantitative Reasoning", "TIU - Soal Cerita"),
      ),
      ...Array.from({ length: 20 }, (_, i) =>
        makeQ(`qr_qk_${i + 1}`, "Quantitative Reasoning", "Quantitative Comparison"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`v2_quant_vis_${i + 1}`, "Quantitative Reasoning", "Geometri - Luas Segitiga", {
          imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
        }),
      ),
      makeQ("v3_quant_nl_01", "Quantitative Reasoning", "Aljabar - Garis Bilangan", {
        imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
      }),
      makeQ("v3_quant_stat_01", "Quantitative Reasoning", "Statistika - Histogram Frekuensi", {
        imageUrl: "data:image/svg+xml;charset=utf-8,%3Csvg%3E%3C/svg%3E",
      }),
    ];

    const filteredQr = filterSkdCategoryPool("Quantitative Reasoning", qrPool, {
      pure2026: true,
      minNeeded: 48,
    });
    expect(filteredQr.every((q) => classifyNumericSubtype(q) !== "visual_noncore")).toBe(true);

    // Real verified TIU Perbandingan Kuantitatif bank (35/36 X vs Y + 39/40 Soal Cerita)
    const filteredQk = filterSkdCategoryPool(
      "TIU Perbandingan Kuantitatif",
      TIU_QUANTITATIVE_COMPARE_QUESTIONS,
      { pure2026: true, minNeeded: 40 },
    );

    const allNumIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const qrSlice = pickTryoutPackageSlice(filteredQr, 6, pkg);
      const qkSlice = pickTryoutPackageSlice(filteredQk, 5, pkg);
      expect(qrSlice).toHaveLength(6);
      expect(qkSlice).toHaveLength(5);

      const qrCounts = { deret: 0, berhitung: 0, cerita: 0, qk: 0 };
      for (const q of qrSlice) {
        const st = classifyNumericSubtype(q);
        expect(st).not.toBe("visual_noncore");
        qrCounts[st as keyof typeof qrCounts] += 1;
      }
      expect(qrCounts, `Paket ${pkg} QR composition`).toEqual({
        deret: 2,
        berhitung: 1,
        cerita: 2,
        qk: 1,
      });

      const qkCount = qkSlice.filter((q) => classifyNumericSubtype(q) === "qk").length;
      expect(qkCount, `Paket ${pkg} TIU Perbandingan Kuantitatif X vs Y count`).toBe(3);

      allNumIds.push(...qrSlice.map((q) => q.id), ...qkSlice.map((q) => q.id));
    }
    expect(new Set(allNumIds).size).toBe(88);
  });

  it("fixes Bug C: enforces pure 2026 Verbal/Logis (Silogisme, Penalaran Induktif, Analitis) with safe fallback and Kedinasan separation", () => {
    const verbalPool: QuestionItem[] = [
      ...Array.from({ length: 30 }, (_, i) =>
        makeQ(`v_sil_${i + 1}`, "Verbal Reasoning", "Verbal - Silogisme Kontekstual"),
      ),
      ...Array.from({ length: 30 }, (_, i) =>
        makeQ(
          `v_ind_${i + 1}`,
          "Verbal Reasoning",
          i % 3 === 0 ? "Penalaran Induktif - Analogi" : "Penalaran Induktif",
        ),
      ),
      makeQ("v_sin_1", "Verbal Reasoning", "Verbal - Sinonim Kontekstual"),
      makeQ("v_ant_1", "Verbal Reasoning", "Verbal - Antonim Kontekstual"),
      makeQ("v_kel_1", "Verbal Reasoning", "Verbal - Pengelompokan Konsep"),
      makeQ("v_anakata_1", "Verbal Reasoning", "Verbal - Padanan Hubungan"),
      makeQ("v_anakal_1", "Verbal Reasoning", "TIU - Analogi Kalimat"),
    ];

    const logicPool: QuestionItem[] = [
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`l_ana_${i + 1}`, "Logical Reasoning", "TIU - Penalaran Analitis"),
      ),
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`l_sil_${i + 1}`, "Logical Reasoning", "Logical - Silogisme"),
      ),
      ...Array.from({ length: 8 }, (_, i) =>
        makeQ(`l_ind_${i + 1}`, "Logical Reasoning", "Penalaran Induktif"),
      ),
      makeQ("arch_criticalreasoning_033", "Logical Reasoning", "Critical Reasoning - Find the Flaw"),
      makeQ("v3_logic_gate_01", "Logical Reasoning", "Logika - Gerbang Syarat AND/OR"),
      makeQ("v3_logic_grid_01", "Logical Reasoning", "Logika - Kisi Koordinat 2D"),
    ];

    expect(classifyVerbalLogicSubtype(verbalPool[30])).toBe("induktif");
    expect(classifyVerbalLogicSubtype(verbalPool[60])).toBe("excluded_legacy");
    expect(classifyVerbalLogicSubtype(verbalPool[64])).toBe("excluded_legacy");

    const pureVerbal = filterSkdCategoryPool("Verbal Reasoning", verbalPool, {
      pure2026: true,
      minNeeded: 56,
    });
    expect(pureVerbal).toHaveLength(60);
    expect(pureVerbal.every((q) => isPure2026VerbalSubtype(classifyVerbalLogicSubtype(q)))).toBe(true);

    // Kedinasan (pure2026: false) still excludes Sinonim/Antonim/Pengelompokan Kata, while retaining Analogi Kalimat
    const kedinasanVerbal = filterSkdCategoryPool("Verbal Reasoning", verbalPool, {
      pure2026: false,
    });
    expect(kedinasanVerbal.some((q) => q.id === "v_anakal_1")).toBe(true);
    expect(kedinasanVerbal.some((q) => q.id === "v_sin_1")).toBe(false);
    expect(kedinasanVerbal.some((q) => q.id === "v_kel_1")).toBe(false);

    const pureLogic = filterSkdCategoryPool("Logical Reasoning", logicPool, {
      pure2026: true,
      minNeeded: 48,
    });
    expect(pureLogic).toHaveLength(56);
    expect(pureLogic.some((q) => q.id === "arch_criticalreasoning_033")).toBe(false);
    expect(pureLogic.some((q) => q.id === "v3_logic_gate_01")).toBe(false);
    expect(pureLogic.some((q) => q.id === "v3_logic_grid_01")).toBe(false);

    // Config helpers distinguish CPNS 2026 from Kedinasan
    expect(
      isPureCpns2026AssessmentConfig({
        source: "assessment",
        category: "Tryout SKD CPNS Paket 1 (110 Soal)",
        title: "Tryout SKD CPNS Paket 1 (110 Soal)",
      }),
    ).toBe(true);
    expect(
      isCpnsSkdAssessmentConfig({
        source: "assessment",
        category: "Simulasi SKD Kedinasan (110 Soal)",
        title: "Simulasi SKD Kedinasan (110 Soal)",
      }),
    ).toBe(true);
    expect(
      isPureCpns2026AssessmentConfig({
        source: "assessment",
        category: "Simulasi SKD Kedinasan (110 Soal)",
        title: "Simulasi SKD Kedinasan (110 Soal)",
      }),
    ).toBe(false);
  });

  it("prevents near-duplicate TWK Integritas theme twins (cpns26_twk_int_26 & cpns26_twk_int_07, etc.) from landing in the same Paket", () => {
    const q07 = CPNS_TWK_INTEGRITAS_QUESTIONS.find((q) => q.id === "cpns26_twk_int_07")!;
    const q26 = CPNS_TWK_INTEGRITAS_QUESTIONS.find((q) => q.id === "cpns26_twk_int_26")!;
    expect(getQuestionThemeKey(q07)).toBe("netralitas-asn");
    expect(getQuestionThemeKey(q26)).toBe("netralitas-asn");

    const allIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(CPNS_TWK_INTEGRITAS_QUESTIONS, 6, pkg);
      expect(slice).toHaveLength(6);
      const ids = slice.map((q) => q.id);
      expect(ids.includes("cpns26_twk_int_26") && ids.includes("cpns26_twk_int_07")).toBe(false);
      const themes = slice.map(getQuestionThemeKey).filter((t): t is string => Boolean(t));
      expect(
        new Set(themes).size,
        `Duplicate theme in TWK Integritas Paket ${pkg}: ${themes.join(", ")}`,
      ).toBe(themes.length);
      allIds.push(...ids);
    }
    expect(new Set(allIds).size).toBe(48);
  });

  it("enforces official KepmenPANRB 674/2026 blueprint labels and Passing Grade Khusus (including Olahragawan Berprestasi, zero Kalimantan/IKN)", () => {
    expect(SKD_CPNS_2026_CATEGORIES).toHaveLength(16);
    expect(Object.values(SKD_CPNS_2026_QUOTAS).reduce((a, b) => a + b, 0)).toBe(110);

    const allTopics = EXERCISE_DOMAINS.flatMap((d) => d.topics);
    expect(allTopics.find((t) => t.type === "Government & Public Administration")?.title).toContain(
      "Empat Konsensus Kebangsaan",
    );
    expect(allTopics.find((t) => t.type === "Bahasa Indonesia")?.title).toContain("Bahasa Indonesia");
    expect(allTopics.find((t) => t.type === "Logical Reasoning")?.title).toContain("Penalaran Induktif");
    expect(allTopics.find((t) => t.type === "TIU Perbandingan Kuantitatif")?.title).toContain("2-3 Data");
    expect(allTopics.find((t) => t.type === "Abstract Reasoning")?.title).toContain("Matriks 3x3");
    expect(allTopics.find((t) => t.type === "TKP TIK & Layanan Digital")?.desc).toContain(
      "Adaptasi terhadap perkembangan TIK",
    );
    expect(allTopics.find((t) => t.type === "TKP Anti-Radikalisme")?.desc).toContain(
      "keyakinan pribadi (agama, politik, aliran)",
    );

    expect(getSkdTopicDisplayLabel("Government & Public Administration")).toBe(
      "TWK · Empat Konsensus Kebangsaan",
    );
    expect(getSkdTopicDisplayLabel("TIU Perbandingan Kuantitatif")).toBe(
      "TIU · Perbandingan Kuantitatif (2-3 Data)",
    );
    expect(getSkdTopicDisplayLabel("TKP TIK & Layanan Digital")).toBe(
      "TKP · Adaptasi Perkembangan TIK",
    );

    // Official Passing Grade tracks: Umum, Cum Laude/Diaspora, Disabilitas/Papua, Olahragawan Berprestasi (zero Kalimantan/IKN)
    const trackIds = CPNS_2026_PASSING_GRADE_TRACKS.map((t) => t.id);
    expect(trackIds).toEqual(["umum", "cumlaude_diaspora", "disabilitas_papua", "olahragawan"]);
    const trackText = CPNS_2026_PASSING_GRADE_TRACKS.map((t) => `${t.label} ${t.regulationNote}`).join(" ");
    expect(trackText).not.toMatch(/Kalimantan|\bIKN\b/i);
    expect(trackText).toMatch(/Olahragawan Berprestasi/i);
    expect(trackText).toMatch(/Kemenpora/i);
    expect(CPNS_2026_TIE_BREAKER_ORDER.slice(1, 4)).toEqual(["TKP", "TIU", "TWK"]);

    // Verify all 4 Passing Grade evaluations
    expect(evaluateSkd2026Eligibility({ twk: 65, tiu: 80, tkp: 166, quotaTrack: "umum" }).passedPg).toBe(true);
    expect(evaluateSkd2026Eligibility({ twk: 60, tiu: 85, tkp: 170, quotaTrack: "umum" }).passedPg).toBe(false);
    expect(
      evaluateSkd2026Eligibility({ twk: 55, tiu: 85, tkp: 171, quotaTrack: "cumlaude_diaspora" }).passedPg,
    ).toBe(true);
    expect(
      evaluateSkd2026Eligibility({ twk: 55, tiu: 60, tkp: 171, quotaTrack: "disabilitas_papua" }).passedPg,
    ).toBe(true);
    const olahragawanRes = evaluateSkd2026Eligibility({
      twk: 45,
      tiu: 50,
      tkp: 150,
      quotaTrack: "olahragawan",
    });
    expect(olahragawanRes.passedPg).toBe(true);
    expect(olahragawanRes.reason).toContain("Kemenpora");
    expect(
      evaluateSkd2026Eligibility({ twk: 0, tiu: 0, tkp: 0, quotaTrack: "olahragawan" }).passedPg,
    ).toBe(false);

    // Verify computeOfficialScoreSummary & readiness for Olahragawan
    const skdQs = [
      makeQ("twk1", "National Foundation", "TWK"),
      makeQ("tiu1", "Abstract Reasoning", "TIU"),
      makeQ("tkp1", "Work Personality", "TKP", { scores: { a: 5, b: 4, c: 3, d: 2, e: 1 } }),
    ];
    const summary = computeOfficialScoreSummary(
      "Tryout SKD CPNS Paket 1 (110 Soal)",
      skdQs,
      ["b", "b", "c"],
      { cpnsQuotaTrack: "olahragawan" },
    );
    expect(summary?.passed).toBe(true);
    expect(summary?.examLabel).toContain("Olahragawan Berprestasi");
    expect(summary?.scaleNote).toContain("TKP -> TIU -> TWK");

    const readiness = buildTrackPassingReadiness("CPNS", [], "olahragawan");
    expect(readiness.note).toContain("Olahragawan Berprestasi");

    // Zero em/en dashes across updated curriculum descriptions
    const allCurriculumText = [
      ...allTopics.map((t) => `${t.title} ${t.desc}`),
      ...ASSESSMENT_CATEGORIES.flatMap((c) => c.batteries.map((b) => `${b.title} ${b.desc}`)),
    ].join(" ");
    expect(allCurriculumText).not.toMatch(/[\u2013\u2014]/);

    const numMatrixTopic = allTopics.find((t) => t.type === "Numerical Matrix");
    expect(numMatrixTopic?.title).toBe("TIU Numerik: Matriks Angka 3x3");
    expect(numMatrixTopic?.title).not.toContain("Figural");
  });

  it("Tahap 3 tuning: wires Matriks Angka 3x3 into TIU Numerik (1-2-1-4-3), balances TIU Verbal+Logis (5-4-4), and parses QR matrixData", () => {
    const matSample = normalizeNumericalMatrix({
      type: "Quantitative Reasoning",
      question:
        "Perhatikan pola matriks angka 3x3 berikut:\n[ 4 | 7 | 15 ]\n[ 6 | 5 | 17 ]\n[ 9 | 4 | ? ]\nBilangan yang tepat adalah:",
    });
    expect(matSample.matrixData).toEqual([
      [4, 7, 15],
      [6, 5, 17],
      [9, 4, "?"],
    ]);
    expect(
      classifyNumericSubtype(
        makeQ("qr_mat_check", "Quantitative Reasoning", "TIU Numerik - Matriks Angka 3x3", {
          matrixData: matSample.matrixData,
        }),
      ),
    ).toBe("matriks_angka");

    // Quantitative Reasoning with 8 Matriks Angka 3x3 -> 1 Berhitung + 2 Deret + 1 Matriks + 1 Cerita + 1 QK per Paket
    const qrWithMatriks: QuestionItem[] = [
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`qr_der_${i + 1}`, "Quantitative Reasoning", "TIU Numerik - Deret Angka"),
      ),
      ...Array.from({ length: 8 }, (_, i) =>
        makeQ(`qr_ber_${i + 1}`, "Quantitative Reasoning", "TIU Numerik - Berhitung"),
      ),
      ...Array.from({ length: 8 }, (_, i) =>
        makeQ(`qr_mat_${i + 1}`, "Quantitative Reasoning", "TIU Numerik - Matriks Angka 3x3", {
          question: "Perhatikan matriks angka 3x3:\n[ 2 | 3 | 6 ]\n[ 4 | 5 | 20 ]\n[ 6 | 7 | ? ]",
        }),
      ),
      ...Array.from({ length: 12 }, (_, i) =>
        makeQ(`qr_cer_${i + 1}`, "Quantitative Reasoning", "TIU Numerik - Soal Cerita"),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeQ(`qr_qk_${i + 1}`, "Quantitative Reasoning", "TIU Numerik - Perbandingan Kuantitatif 3 Data"),
      ),
    ];
    const filteredQr = filterSkdCategoryPool("Quantitative Reasoning", qrWithMatriks, {
      pure2026: true,
      minNeeded: 48,
    });
    const filteredQk = filterSkdCategoryPool(
      "TIU Perbandingan Kuantitatif",
      TIU_QUANTITATIVE_COMPARE_QUESTIONS,
      { pure2026: true, minNeeded: 40 },
    );
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const numCombined = [
        ...pickTryoutPackageSlice(filteredQr, 6, pkg),
        ...pickTryoutPackageSlice(filteredQk, 5, pkg),
      ];
      expect(numCombined).toHaveLength(11);
      const counts = { berhitung: 0, deret: 0, matriks_angka: 0, qk: 0, cerita: 0 };
      for (const q of numCombined) {
        const st = classifyNumericSubtype(q);
        expect(st).not.toBe("visual_noncore");
        counts[st as keyof typeof counts] += 1;
      }
      expect(counts, `Paket ${pkg} combined TIU Numerik`).toEqual({
        berhitung: 1,
        deret: 2,
        matriks_angka: 1,
        qk: 4,
        cerita: 3,
      });
    }

    // Balanced 5-4-4 Verbal + Logical across Paket 1..8 with calibrated priority ahead of legacy strata
    const vrPool: QuestionItem[] = [
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`vr_sil_new_${i + 1}`, "Verbal Reasoning", "TIU Verbal - Silogisme"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`vr_ind_new_${i + 1}`, "Verbal Reasoning", "TIU Verbal - Penalaran Induktif"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`vr_ana_new_${i + 1}`, "Verbal Reasoning", "TIU Verbal - Penalaran Analitis"),
      ),
      ...Array.from({ length: 10 }, (_, i) =>
        makeQ(`vr_sil_old_${i + 1}`, "Verbal Reasoning", "Verbal - Silogisme Kontekstual"),
      ),
    ];
    const lrPool: QuestionItem[] = [
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`lr_sil_new_${i + 1}`, "Logical Reasoning", "TIU Verbal - Silogisme"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`lr_ind_new_${i + 1}`, "Logical Reasoning", "TIU Verbal - Penalaran Induktif"),
      ),
      ...Array.from({ length: 16 }, (_, i) =>
        makeQ(`lr_ana_new_${i + 1}`, "Logical Reasoning", "TIU Verbal - Penalaran Analitis"),
      ),
      ...Array.from({ length: 12 }, (_, i) =>
        makeQ(`lr_sil_old_${i + 1}`, "Logical Reasoning", "Logika - Deduksi"),
      ),
      ...Array.from({ length: 8 }, (_, i) =>
        makeQ(`lr_ana_old_${i + 1}`, "Logical Reasoning", "Logika - Puzzle"),
      ),
    ];
    const allVerbalIds: string[] = [];
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const vrSlice = pickTryoutPackageSlice(vrPool, 7, pkg);
      const lrSlice = pickTryoutPackageSlice(lrPool, 6, pkg);
      const combined = [...vrSlice, ...lrSlice];
      expect(combined).toHaveLength(13);
      expect(combined.every((q) => q.id.includes("_new_"))).toBe(true);
      const counts = { silogisme: 0, induktif: 0, analitis: 0 };
      for (const q of combined) {
        counts[classifyVerbalLogicSubtype(q) as keyof typeof counts] += 1;
      }
      expect(counts, `Paket ${pkg} combined TIU Verbal+Logis`).toEqual({
        silogisme: 5,
        induktif: 4,
        analitis: 4,
      });
      allVerbalIds.push(...combined.map((q) => q.id));
    }
    expect(new Set(allVerbalIds).size).toBe(104);
  });

  it("Tahap 4 tuning: prioritizes calibrated TWK 2026 items ahead of legacy TWK strata into Paket 1-4", () => {
    expect(
      isCalibrated2026TwkCategory(
        makeQ("twk_cat_1", "Bahasa Indonesia", "TWK 2026 - Bahasa Indonesia (EYD Edisi V)"),
      ),
    ).toBe(true);
    expect(
      isCalibrated2026TwkCategory(
        makeQ("twk_cat_2", "National Foundation", "TWK - Nasionalisme"),
      ),
    ).toBe(false);

    const subtemas = [
      "TWK 2026 - Bahasa Indonesia (Gagasan Utama & Simpulan)",
      "TWK 2026 - Bahasa Indonesia (Kalimat Sumbang & Kepaduan)",
      "TWK 2026 - Bahasa Indonesia (Evaluasi Klaim & Koherensi)",
      "TWK 2026 - Bahasa Indonesia (Kalimat Efektif Naskah Dinas)",
      "TWK 2026 - Bahasa Indonesia (EYD Edisi V Presisi)",
      "TWK 2026 - Bahasa Indonesia (Diksi & KBBI Baku)",
    ];
    const distinctTopics = [
      "pelabuhan logistik maritim", "energi surya pedesaan", "distribusi dokter spesialis",
      "irigasi waduk hilir", "arsip naskah sejarah", "mitigasi tsunami pesisir",
      "vokasi galangan kapal", "konservasi satwa endemik", "radio perbatasan warga",
      "angkutan kereta komuter", "paspor pekerja migran", "kamus bahasa ibu",
      "sertifikasi tenun ikat", "buletin iklim kopi", "jembatan gantung dusun",
      "posyandu gizi balita", "sidang ramah disabilitas", "retribusi pasar rakyat",
      "cadangan beras antarpulau", "literasi pustaka desa", "pengelolaan hulu sungai",
      "koperasi perajin bambu", "klinik keliling gunung", "rehabilitasi terumbu karang",
    ];
    const bahasaPool: QuestionItem[] = [
      ...Array.from({ length: 30 }, (_, i) =>
        makeQ(`bi_legacy_${i + 1}`, "Bahasa Indonesia", i % 2 === 0 ? "Kosakata Baku KBBI" : "TWK - Gagasan Utama Paragraf", {
          question: `Soal warisan bahasa nomor ${i + 1}.`,
        }),
      ),
      ...Array.from({ length: 24 }, (_, i) =>
        makeQ(`bi_cal26_${i + 1}`, "Bahasa Indonesia", subtemas[i % subtemas.length], {
          question: `Analisis wacana resmi tentang ${distinctTopics[i]} nomor ${i + 101}.`,
        }),
      ),
    ];

    const seen = new Set<string>();
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(bahasaPool, 6, pkg);
      expect(slice).toHaveLength(6);
      slice.forEach((q) => seen.add(q.id));
      if (pkg <= 4) {
        expect(
          slice.every((q) => isCalibrated2026TwkCategory(q)),
          `Paket ${pkg} Bahasa Indonesia should be 100% TWK 2026 calibrated`,
        ).toBe(true);
        expect(
          new Set(slice.map((q) => q.category)).size,
          `Paket ${pkg} should stratify across all 6 subtema buckets`,
        ).toBe(6);
      } else {
        expect(
          slice.every((q) => !isCalibrated2026TwkCategory(q)),
          `Paket ${pkg} Bahasa Indonesia should gracefully fall back to legacy items`,
        ).toBe(true);
      }
    }
    expect(seen.size).toBe(48);
  });

  it("Tahap 5 tuning: prioritizes calibrated TKP 2026 items ahead of legacy TKP strata into Paket 1-4", () => {
    expect(
      isCalibrated2026TkpCategory(
        makeQ("tkp_cat_1", "TKP Anti-Radikalisme", "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)"),
      ),
    ).toBe(true);
    expect(
      isCalibrated2026TkpCategory(
        makeQ("tkp_cat_2", "TKP TIK & Layanan Digital", "TKP 2026 - Adaptasi TIK (Privasi Data & Kepatuhan Etis)"),
      ),
    ).toBe(true);
    expect(
      isCalibrated2026TkpCategory(
        makeQ("tkp_cat_3", "TKP Anti-Radikalisme", "Anti-Radikalisme - Hoaks SARA di Grup Kerja"),
      ),
    ).toBe(false);

    const radSubtemas = [
      "TKP 2026 - Anti-Radikalisme (Moderasi Ruang Digital Kerja)",
      "TKP 2026 - Anti-Radikalisme (Netralitas ASN & Polarisasi Politik)",
      "TKP 2026 - Anti-Radikalisme (Kebebasan Keyakinan & Kepemimpinan Inklusif)",
      "TKP 2026 - Anti-Radikalisme (Deteksi Dini & Pembinaan Berjenjang)",
      "TKP 2026 - Anti-Radikalisme (Kurasi Program & Narasi Publik)",
      "TKP 2026 - Anti-Radikalisme (Mediasi Konflik & Penolakan Kekerasan)",
      "TKP 2026 - Anti-Radikalisme (Batas Ideologi & Kebebasan Berpendapat)",
    ];
    const distinctContexts = [
      "pelabuhan maritim", "koperasi surya", "dokter pegunungan", "irigasi waduk",
      "arsip nusantara", "sirene pesisir", "vokasi galangan", "satwa endemik",
      "radio perbatasan", "kereta komuter", "paspor migran", "kamus daerah",
      "tenun ikat", "buletin kopi", "jembatan dusun", "posyandu balita",
      "sidang isyarat", "retribusi pasar", "cadangan beras", "pustaka keliling",
      "hulu sungai", "koperasi bambu", "klinik gunung", "terumbu karang",
      "balai benih", "dermaga feri", "taman bacaan", "lumbung desa",
    ];
    const radPool: QuestionItem[] = [
      ...Array.from({ length: 35 }, (_, i) =>
        makeQ(`rad_legacy_${i + 1}`, "TKP Anti-Radikalisme", `Anti-Radikalisme - Legacy ${i + 1}`, {
          question: `Skenario warisan unit kerja nomor ${i + 1}.`,
        }),
      ),
      ...Array.from({ length: 28 }, (_, i) =>
        makeQ(`rad_cal26_${i + 1}`, "TKP Anti-Radikalisme", radSubtemas[i % radSubtemas.length], {
          question: `Dilema koordinasi layanan ${distinctContexts[i]} nomor ${i + 101}.`,
        }),
      ),
    ];

    const seen = new Set<string>();
    for (let pkg = 1; pkg <= 8; pkg += 1) {
      const slice = pickTryoutPackageSlice(radPool, 7, pkg);
      expect(slice).toHaveLength(7);
      slice.forEach((q) => seen.add(q.id));
      if (pkg <= 4) {
        expect(
          slice.every((q) => isCalibrated2026TkpCategory(q)),
          `Paket ${pkg} TKP Anti-Radikalisme should be 100% TKP 2026 calibrated`,
        ).toBe(true);
        expect(
          new Set(slice.map((q) => q.category)).size,
          `Paket ${pkg} should stratify across all 7 subtema buckets`,
        ).toBe(7);
      } else {
        expect(
          slice.every((q) => !isCalibrated2026TkpCategory(q)),
          `Paket ${pkg} TKP Anti-Radikalisme should gracefully fall back to legacy items`,
        ).toBe(true);
      }
    }
    expect(seen.size).toBe(56);
  });

  it("admits TIU 2026 Strengthen/Weaken, Rute/Jalur, Operasi Setara & Pola Tabel while keeping legacy GMAT excluded, and verifies all 36 expansion items", () => {
    expect(
      classifyVerbalLogicSubtype(makeQ("t1", "Logical Reasoning", "TIU Verbal - Memperkuat Argumen")),
    ).toBe("analitis");
    expect(
      classifyVerbalLogicSubtype(makeQ("t2", "Verbal Reasoning", "TIU Verbal - Memperlemah Argumen")),
    ).toBe("analitis");
    expect(
      classifyVerbalLogicSubtype(
        makeQ("t3", "Logical Reasoning", "TIU Verbal - Penalaran Analitis Rute & Jalur"),
      ),
    ).toBe("analitis");
    expect(
      classifyVerbalLogicSubtype(makeQ("t4", "Logical Reasoning", "Penalaran Analitis - Jaringan Rute")),
    ).toBe("analitis");
    expect(
      classifyVerbalLogicSubtype(
        makeQ("arch_criticalreasoning_001", "Logical Reasoning", "Critical Reasoning - Strengthen"),
      ),
    ).toBe("excluded_legacy");
    expect(
      classifyNumericSubtype(makeQ("n1", "Quantitative Reasoning", "TIU Numerik - Perkalian Setara")),
    ).toBe("berhitung");
    expect(
      classifyNumericSubtype(makeQ("n2", "Quantitative Reasoning", "TIU Numerik - Pembagian Setara")),
    ).toBe("berhitung");
    expect(
      classifyNumericSubtype(makeQ("n3", "Quantitative Reasoning", "TIU Numerik - Pola Bilangan Tabel")),
    ).toBe("matriks_angka");
    expect(
      classifyNumericSubtype(makeQ("n4", "Quantitative Reasoning", "TIU Numerik - Matriks Deret")),
    ).toBe("matriks_angka");

    expect(CPNS_2026_TIU_EXPANSION_QUESTIONS).toHaveLength(36);
    const seenIds = new Set<string>();
    let strictLongest = 0;
    let ratioSum = 0;
    for (const q of CPNS_2026_TIU_EXPANSION_QUESTIONS) {
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);
      expect(q.options).toHaveLength(5);
      expect(q.options.map((o) => o.id)).toEqual(["a", "b", "c", "d", "e"]);
      expect(new Set(q.options.map((o) => o.text.trim())).size).toBe(5);
      const full = `${q.question} ${q.options.map((o) => o.text).join(" ")} ${q.discussion}`;
      expect(full).not.toMatch(/[\u2013\u2014]/);
      expect(full.includes(" -> ")).toBe(false);

      const corrLen = q.options.find((o) => o.id === q.correct)!.text.length;
      const distLens = q.options.filter((o) => o.id !== q.correct).map((o) => o.text.length);
      const avgDist = distLens.reduce((a, b) => a + b, 0) / distLens.length;
      const maxDist = Math.max(...distLens);
      if (corrLen > maxDist) strictLongest += 1;
      ratioSum += corrLen / avgDist;
      expect(corrLen / avgDist, `Length ratio outlier on ${q.id}`).toBeLessThanOrEqual(1.45);
      expect(corrLen / maxDist, `Max length ratio outlier on ${q.id}`).toBeLessThanOrEqual(1.25);

      if (q.type === "Logical Reasoning" || q.type === "Verbal Reasoning") {
        expect(isPure2026VerbalSubtype(classifyVerbalLogicSubtype(q))).toBe(true);
      } else {
        expect(classifyNumericSubtype(q)).not.toBe("visual_noncore");
      }
    }
    expect((strictLongest / CPNS_2026_TIU_EXPANSION_QUESTIONS.length) * 100).toBeLessThanOrEqual(30);
    const avgLenRatio = ratioSum / CPNS_2026_TIU_EXPANSION_QUESTIONS.length;
    expect(avgLenRatio).toBeGreaterThanOrEqual(0.92);
    expect(avgLenRatio).toBeLessThanOrEqual(1.08);
  });
});
