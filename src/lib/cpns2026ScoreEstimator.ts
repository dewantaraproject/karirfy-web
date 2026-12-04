import type { CpnsQuotaTrack } from "../types";

export type CpnsAgencyType = "pusat" | "daerah";
export type SkbCatQuestionCount = 80 | 100;

export interface Skd2026EligibilityInput {
  twk: number;
  tiu: number;
  tkp: number;
  quotaTrack: CpnsQuotaTrack;
}

export interface Skd2026EligibilityResult {
  twk: number;
  tiu: number;
  tkp: number;
  totalSkd: number;
  skdScale100: number;
  weightedSkd40: number;
  passedPg: boolean;
  reuse2024Eligible: boolean;
  reason: string;
}

export interface Cpns2026FinalScoreInput {
  twk: number;
  tiu: number;
  tkp: number;
  quotaTrack: CpnsQuotaTrack;
  agencyType: CpnsAgencyType;
  skbCatQuestionCount: SkbCatQuestionCount;
  skbCatCorrect: number;
  additionalSkbWeightPct?: number;
  additionalSkbScore100?: number;
  interviewWeightPct?: number;
  kdkmpKnmpEnabled?: boolean;
  tpkScore?: number;
}

export interface Cpns2026FinalScoreResult {
  skd: Skd2026EligibilityResult;
  agencyType: CpnsAgencyType;
  skbCatQuestionCount: SkbCatQuestionCount;
  skbCatDurationMinutes: number;
  skbCatPoints: number;
  skbCatMaxPoints: number;
  skbCatScale100: number;
  catWeightPct: number;
  additionalWeightPct: number;
  interviewWeightPct: number;
  kdkmpBonusApplied: boolean;
  kdkmpBonusPct: number;
  combinedSkb100: number;
  weightedSkb60: number;
  finalScore100: number;
  warnings: string[];
  tieBreakerOrder: string[];
}

export interface Cpns2026PassingGradeTrackSpec {
  id: CpnsQuotaTrack;
  label: string;
  twkMin: number | null;
  tiuMin: number | null;
  tkpMin: number | null;
  cumulativeMin: number | null;
  dynamicLowestApplicantFloor?: boolean;
  regulationNote: string;
}

export const CPNS_2026_PASSING_GRADE_TRACKS: readonly Cpns2026PassingGradeTrackSpec[] = [
  {
    id: "umum",
    label: "Umum",
    twkMin: 65,
    tiuMin: 80,
    tkpMin: 166,
    cumulativeMin: 311,
    regulationNote: "KepmenPANRB 674/2026: TWK >= 65, TIU >= 80, TKP >= 166 (total minimal 311).",
  },
  {
    id: "cumlaude_diaspora",
    label: "Cum Laude / Diaspora",
    twkMin: null,
    tiuMin: 85,
    tkpMin: null,
    cumulativeMin: 311,
    regulationNote: "KepmenPANRB 674/2026: Kumulatif >= 311 dan TIU >= 85.",
  },
  {
    id: "disabilitas_papua",
    label: "Disabilitas / Putra-Putri Papua",
    twkMin: null,
    tiuMin: 60,
    tkpMin: null,
    cumulativeMin: 286,
    regulationNote: "KepmenPANRB 674/2026: Kumulatif >= 286 dan TIU >= 60.",
  },
  {
    id: "olahragawan",
    label: "Olahragawan Berprestasi (Kemenpora)",
    twkMin: null,
    tiuMin: null,
    tkpMin: null,
    cumulativeMin: null,
    dynamicLowestApplicantFloor: true,
    regulationNote:
      "KepmenPANRB 674/2026 (khusus Kemenpora, Permenpora 17/2023): nilai ambang batas adalah nilai terendah pelamar kebutuhan khusus tersebut.",
  },
];

export const CPNS_2026_TIE_BREAKER_ORDER = [
  "Nilai Kumulatif SKD",
  "TKP",
  "TIU",
  "TWK",
  "IPK / Rata-rata Ijazah",
  "Usia Tertinggi",
];

function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.max(min, Math.min(max, value));
}

function round3(value: number): number {
  return Math.round(value * 1000) / 1000;
}

export function evaluateSkd2026Eligibility(
  input: Skd2026EligibilityInput,
): Skd2026EligibilityResult {
  const twk = Math.round(clamp(input.twk, 0, 150));
  const tiu = Math.round(clamp(input.tiu, 0, 175));
  const tkp = Math.round(clamp(input.tkp, 0, 225));
  const totalSkd = twk + tiu + tkp;
  const skdScale100 = round3((totalSkd / 550) * 100);
  const weightedSkd40 = round3(skdScale100 * 0.4);

  let passedPg = false;
  let reason = "";

  if (input.quotaTrack === "cumlaude_diaspora") {
    passedPg = totalSkd >= 311 && tiu >= 85;
    reason = passedPg
      ? "Memenuhi ambang Cum Laude/Diaspora (Total >= 311 dan TIU >= 85). Memenuhi syarat nilai SKD 2024 bila NIK, jenjang pendidikan, dan administrasi 2026 sesuai."
      : "Belum memenuhi ambang Cum Laude/Diaspora (Total >= 311 dan TIU >= 85).";
  } else if (input.quotaTrack === "disabilitas_papua") {
    passedPg = totalSkd >= 286 && tiu >= 60;
    reason = passedPg
      ? "Memenuhi ambang Disabilitas/Papua (Total >= 286 dan TIU >= 60). Memenuhi syarat nilai SKD 2024 bila NIK, jenjang pendidikan, dan administrasi 2026 sesuai."
      : "Belum memenuhi ambang Disabilitas/Papua (Total >= 286 dan TIU >= 60).";
  } else if (input.quotaTrack === "olahragawan") {
    passedPg = totalSkd > 0;
    reason = passedPg
      ? "Jalur Khusus Olahragawan Berprestasi (Kemenpora, KepmenPANRB 674/2026): ambang batas ditetapkan dari nilai terendah pelamar kebutuhan khusus tersebut (tanpa batas angka tetap; peringkat 3x formasi memakai seri TKP -> TIU -> TWK)."
      : "Belum ada skor SKD. Jalur Olahragawan Berprestasi (Kemenpora) memakai nilai terendah pelamar kebutuhan khusus tersebut sebagai ambang batas.";
  } else {
    passedPg = twk >= 65 && tiu >= 80 && tkp >= 166;
    reason = passedPg
      ? "Memenuhi ambang Umum (TWK >= 65, TIU >= 80, TKP >= 166). Layak memakai nilai SKD 2024 jika NIK & jenjang sama dan lulus administrasi 2026."
      : "Belum memenuhi ambang Umum (TWK >= 65, TIU >= 80, TKP >= 166). Disarankan mengikuti ujian SKD 2026.";
  }

  return {
    twk,
    tiu,
    tkp,
    totalSkd,
    skdScale100,
    weightedSkd40,
    passedPg,
    reuse2024Eligible: passedPg,
    reason,
  };
}

export function calculateCpns2026FinalScore(
  input: Cpns2026FinalScoreInput,
): Cpns2026FinalScoreResult {
  const skd = evaluateSkd2026Eligibility({
    twk: input.twk,
    tiu: input.tiu,
    tkp: input.tkp,
    quotaTrack: input.quotaTrack,
  });

  const warnings: string[] = [];
  const skbCatQuestionCount: SkbCatQuestionCount = input.skbCatQuestionCount === 80 ? 80 : 100;
  const skbCatMaxPoints = skbCatQuestionCount * 5;
  const skbCatCorrect = Math.round(clamp(input.skbCatCorrect, 0, skbCatQuestionCount));
  const skbCatPoints = skbCatCorrect * 5;
  const skbCatScale100 = round3((skbCatPoints / skbCatMaxPoints) * 100);

  const rawAdditionalWeight = Math.max(0, Number(input.additionalSkbWeightPct) || 0);
  const rawInterviewWeight = Math.max(0, Number(input.interviewWeightPct) || 0);
  const rawAdditionalScore = clamp(Number(input.additionalSkbScore100) || 0, 0, 100);

  let additionalWeightPct = 0;
  let interviewWeightPct = 0;

  if (input.agencyType === "daerah") {
    if (rawAdditionalWeight > 40) {
      warnings.push("Instansi Daerah membatasi total SKB tambahan maksimal 40% (CAT BKN minimal 60%).");
    }
    if (rawInterviewWeight > 0) {
      warnings.push("PermenPANRB 18/2026 Pasal 32 melarang tes wawancara pada SKB Instansi Daerah (bobot dihitung 0%).");
    }
    additionalWeightPct = Math.round(clamp(rawAdditionalWeight, 0, 40));
    interviewWeightPct = 0;
  } else {
    if (rawAdditionalWeight > 50) {
      warnings.push("Instansi Pusat membatasi total SKB tambahan maksimal 50% (CAT BKN minimal 50%).");
    }
    additionalWeightPct = Math.round(clamp(rawAdditionalWeight, 0, 50));
    const maxInterview = Math.min(10, additionalWeightPct);
    if (rawInterviewWeight > 10) {
      warnings.push("Bobot wawancara pada Instansi Pusat dibatasi maksimal 10% dari nilai SKB (Pasal 31).");
    }
    interviewWeightPct = Math.round(clamp(rawInterviewWeight, 0, maxInterview));
  }

  const catWeightPct = 100 - additionalWeightPct;
  const baseSkb100 =
    skbCatScale100 * (catWeightPct / 100) +
    rawAdditionalScore * (additionalWeightPct / 100);

  const kdkmpEnabled = Boolean(input.kdkmpKnmpEnabled);
  const tpkScore = Math.max(0, Number(input.tpkScore) || 0);
  const kdkmpBonusApplied = kdkmpEnabled && tpkScore >= 120;
  const kdkmpBonusPct = kdkmpBonusApplied ? 10 : 0;

  if (kdkmpEnabled && tpkScore < 120) {
    warnings.push("Tambahan nilai +10% SDM KDKMP/KNMP mensyaratkan skor Tes Potensi Kognitif (TPK) >= 120.");
  }

  const combinedSkb100 = round3(Math.min(100, baseSkb100 + kdkmpBonusPct));
  const weightedSkb60 = round3(combinedSkb100 * 0.6);
  const finalScore100 = round3(skd.weightedSkd40 + weightedSkb60);

  return {
    skd,
    agencyType: input.agencyType,
    skbCatQuestionCount,
    skbCatDurationMinutes: skbCatQuestionCount === 80 ? 60 : 90,
    skbCatPoints,
    skbCatMaxPoints,
    skbCatScale100,
    catWeightPct,
    additionalWeightPct,
    interviewWeightPct,
    kdkmpBonusApplied,
    kdkmpBonusPct,
    combinedSkb100,
    weightedSkb60,
    finalScore100,
    warnings,
    tieBreakerOrder: CPNS_2026_TIE_BREAKER_ORDER,
  };
}

export type CpnsCompetitiveZone =
  | "belum_pg"
  | "rawan_ranking"
  | "kompetitif_daerah"
  | "kuat_pusat";

export interface CpnsCompetitiveZoneResult {
  zone: CpnsCompetitiveZone;
  zoneLabel: string;
  targetCompetitiveSkd: number;
  deltaToCompetitive: number;
  skbCorrectToCover30SkdGap: number;
  skd30GapFinalPoints: number;
  perSkbCorrectFinalPoints: number;
  zoneNote: string;
}

export function evaluateCpnsCompetitiveZone(
  result: Cpns2026FinalScoreResult,
): CpnsCompetitiveZoneResult {
  const total = result.skd.totalSkd;
  const targetCompetitiveSkd = result.agencyType === "pusat" ? 430 : 395;
  const deltaToCompetitive = total - targetCompetitiveSkd;

  const skd30GapFinalPoints = round3((30 / 550) * 40);
  const perSkbCorrectFinalPoints = round3(
    (1 / Math.max(1, result.skbCatQuestionCount)) * (result.catWeightPct / 100) * 60,
  );
  const skbCorrectToCover30SkdGap =
    perSkbCorrectFinalPoints > 0
      ? Math.ceil(skd30GapFinalPoints / perSkbCorrectFinalPoints)
      : 0;

  if (!result.skd.passedPg) {
    return {
      zone: "belum_pg",
      zoneLabel: "Belum Lolos PG",
      targetCompetitiveSkd,
      deltaToCompetitive,
      skbCorrectToCover30SkdGap,
      skd30GapFinalPoints,
      perSkbCorrectFinalPoints,
      zoneNote:
        "Prioritaskan lulus ambang batas semua subtes terlebih dahulu agar memenuhi syarat pemeringkatan 3x formasi menuju SKB.",
    };
  }

  if (total >= 430) {
    return {
      zone: "kuat_pusat",
      zoneLabel: "Zona Kuat 3x Formasi",
      targetCompetitiveSkd,
      deltaToCompetitive,
      skbCorrectToCover30SkdGap,
      skd30GapFinalPoints,
      perSkbCorrectFinalPoints,
      zoneNote: `Total ${total}/550 berada di rentang kompetitif instansi pusat maupun daerah. Pertahankan konsistensi bobot SKB 60%.`,
    };
  }

  if (total >= 395) {
    return {
      zone: "kompetitif_daerah",
      zoneLabel:
        result.agencyType === "daerah" ? "Zona Kompetitif Daerah" : "Perlu Tambahan untuk Pusat",
      targetCompetitiveSkd,
      deltaToCompetitive,
      skbCorrectToCover30SkdGap,
      skd30GapFinalPoints,
      perSkbCorrectFinalPoints,
      zoneNote:
        result.agencyType === "daerah"
          ? `Total ${total}/550 kompetitif untuk peluang 3x formasi daerah. Unggul +${skbCorrectToCover30SkdGap} soal benar SKB CAT cukup untuk menyalip selisih 30 poin SKD.`
          : `Total ${total}/550 sudah aman PG tetapi terpaut ${430 - total} poin dari zona kompetitif instansi pusat (~430).`,
    };
  }

  return {
    zone: "rawan_ranking",
    zoneLabel: "Lolos PG · Rawan 3x Formasi",
    targetCompetitiveSkd,
    deltaToCompetitive,
    skbCorrectToCover30SkdGap,
    skd30GapFinalPoints,
    perSkbCorrectFinalPoints,
    zoneNote: `Lolos PG saja belum otomatis maju ke SKB (kuota 3x formasi). Kejar +${targetCompetitiveSkd - total} poin SKD menuju ${targetCompetitiveSkd} agar posisi pemeringkatan lebih aman.`,
  };
}
