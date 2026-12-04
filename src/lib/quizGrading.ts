import type {
  CategoryBreakdownItem,
  CpnsQuotaTrack,
  OfficialScoreSummary,
  OfficialSubtestScore,
  QuestionItem,
  QuizResultPayload,
} from "../types";
import {
  AKHLAK_TYPES,
  areAnswersEqual,
  BI_BANKING_TYPES,
  ECON_TYPES,
  ENGLISH_TYPES,
  gradeQuestionAnswer,
  isWeightedQuestion,
  LEARNING_AGILITY_TYPES,
  TIU_TYPES,
  TKP_TYPES,
  TWK_TYPES,
} from "./examTaxonomy";

export { areAnswersEqual };

export type SkdSubtestKey = "TWK" | "TIU" | "TKP";

export function getSkdSubtestKey(type: string | undefined | null): SkdSubtestKey | null {
  const key = (type || "").trim().toLowerCase();
  if (TWK_TYPES.has(key)) return "TWK";
  if (TIU_TYPES.has(key)) return "TIU";
  if (TKP_TYPES.has(key)) return "TKP";
  return null;
}

const SKD_TOPIC_LABELS: Record<string, string> = {
  "national foundation": "TWK · Nasionalisme & Empat Konsensus",
  "government & public administration": "TWK · Empat Konsensus Kebangsaan",
  "indonesian history": "TWK · Bela Negara & Sejarah",
  "bahasa indonesia": "TWK · Bahasa Indonesia",
  "twk integritas": "TWK · Integritas & Anti-Korupsi",
  "verbal reasoning": "TIU · Kemampuan Verbal",
  "quantitative reasoning": "TIU · Kemampuan Numerik",
  "tiu perbandingan kuantitatif": "TIU · Perbandingan Kuantitatif (2-3 Data)",
  "logical reasoning": "TIU · Silogisme, Induktif & Analitis",
  "abstract reasoning": "TIU · Penalaran Figural",
  "tiu figural spasial": "TIU · Penalaran Matriks 3x3 & Spasial",
  "numerical matrix": "TIU · Matriks Numerik",
  aljabar: "TIU · Aljabar Visual",
  "penalaran analitis & data": "TIU · Penalaran Analitis",
  "analisis visual": "TIU · Penalaran Analitis",
  "work personality": "TKP · Pelayanan & Sosial Budaya",
  "behavioral competencies": "TKP · Profesionalisme & Jejaring Kerja",
  "situational judgement": "TKP · Dilema Situasional ASN",
  "tkp anti-radikalisme": "TKP · Anti-Radikalisme",
  "tkp tik & layanan digital": "TKP · Adaptasi Perkembangan TIK",
  "core values akhlak": "BUMN · Core Values AKHLAK",
};

export function getSkdTopicDisplayLabel(type: string): string {
  const key = (type || "").trim().toLowerCase();
  return SKD_TOPIC_LABELS[key] ?? type;
}

export interface RunnerSubtestMeta {
  key: string;
  label: string;
  topicDisplayLabel: string;
}

export function getRunnerSubtestMeta(
  type: string | undefined | null,
  sessionTitle: string,
): RunnerSubtestMeta | null {
  const raw = (type || "").trim();
  const key = raw.toLowerCase();
  const titleLower = sessionTitle.toLowerCase();

  // 1. TBS LPDP subtests
  if (titleLower.includes("tbs") || titleLower.includes("lpdp") || key.startsWith("tbs ")) {
    if (key.includes("verbal")) {
      return { key: "Verbal", label: "Verbal", topicDisplayLabel: "TBS · Penalaran Verbal" };
    }
    if (key.includes("kuantitatif") || key.includes("quantitative")) {
      return { key: "Kuantitatif", label: "Kuantitatif", topicDisplayLabel: "TBS · Penalaran Kuantitatif" };
    }
    if (key.includes("pemecahan") || key.includes("problem") || key.includes("case")) {
      return { key: "Masalah", label: "Pemecahan", topicDisplayLabel: "TBS · Pemecahan Masalah" };
    }
  }

  // 2. BUMN subtests (Tahap 1 & Tahap 2)
  if (titleLower.includes("bumn")) {
    const isStage2 =
      titleLower.includes("tahap 2") ||
      titleLower.includes("learning agility") ||
      titleLower.includes("inggris &");
    if (ENGLISH_TYPES.has(key)) {
      return { key: "Inggris", label: "Inggris", topicDisplayLabel: `BUMN Inggris · ${raw}` };
    }
    if (isStage2 && LEARNING_AGILITY_TYPES.has(key)) {
      return {
        key: "Agility",
        label: "Agility",
        topicDisplayLabel: `BUMN Learning Agility · ${raw}`,
      };
    }
    if (key === "attention to detail" || key === "digit symbol") {
      return {
        key: "Ketelitian",
        label: "Ketelitian",
        topicDisplayLabel: `BUMN Ketelitian · ${raw}`,
      };
    }
    if (TKP_TYPES.has(key) || AKHLAK_TYPES.has(key)) {
      return { key: "AKHLAK", label: "AKHLAK", topicDisplayLabel: "BUMN · Core Values AKHLAK & Sikap Kerja" };
    }
    if (TWK_TYPES.has(key)) {
      return { key: "Wawasan", label: "Wawasan", topicDisplayLabel: "BUMN · Wawasan Kebangsaan" };
    }
    if (ECON_TYPES.has(key)) {
      return { key: "Ekonomi", label: "Ekonomi", topicDisplayLabel: `BUMN Ekonomi · ${raw}` };
    }
    if (TIU_TYPES.has(key) || key === "problem solving" || key === "case reasoning") {
      return { key: "TKD", label: "TKD", topicDisplayLabel: `BUMN TKD · ${raw}` };
    }
  }

  // 3. PCPM BI subtests
  if (titleLower.includes("pcpm") || titleLower.includes("bank indonesia") || BI_BANKING_TYPES.has(key)) {
    if (BI_BANKING_TYPES.has(key)) {
      return { key: "Kebanksentralan", label: "BI", topicDisplayLabel: `Kebanksentralan · ${raw}` };
    }
    if (ENGLISH_TYPES.has(key)) {
      return { key: "Inggris", label: "Inggris", topicDisplayLabel: `PCPM Inggris · ${raw}` };
    }
    if (ECON_TYPES.has(key)) {
      return { key: "Ekonomi", label: "Ekonomi", topicDisplayLabel: `Ekonomi · ${raw}` };
    }
    if (TIU_TYPES.has(key)) {
      return { key: "TPD", label: "TPD", topicDisplayLabel: `PCPM TPD · ${raw}` };
    }
  }

  // 4. CPNS / Kedinasan SKD subtests
  const skdKey = getSkdSubtestKey(raw);
  if (skdKey) {
    return {
      key: skdKey,
      label: skdKey,
      topicDisplayLabel: getSkdTopicDisplayLabel(raw),
    };
  }

  return null;
}

function evaluateBinaryPointsGroup(
  label: string,
  indices: number[],
  questions: QuestionItem[],
  userAnswers: (string | null)[],
  pointsPerCorrect: number,
  passingRatio: number,
): OfficialSubtestScore {
  let pts = 0;
  indices.forEach((idx) => {
    const q = questions[idx];
    const ans = userAnswers[idx];
    if (ans && areAnswersEqual(ans, q.correct)) {
      pts += pointsPerCorrect;
    }
  });
  const maxPoints = indices.length * pointsPerCorrect;
  const passingPoints = Math.round(maxPoints * passingRatio);
  return {
    label,
    points: pts,
    maxPoints,
    passingPoints,
    passed: pts >= passingPoints,
    delta: pts - passingPoints,
    questionCount: indices.length,
  };
}

function evaluateWeightedPointsGroup(
  label: string,
  indices: number[],
  questions: QuestionItem[],
  userAnswers: (string | null)[],
  passingRatio: number,
): OfficialSubtestScore {
  let pts = 0;
  let maxPoints = 0;
  indices.forEach((idx) => {
    const q = questions[idx];
    const graded = gradeQuestionAnswer(q, userAnswers[idx], 5);
    maxPoints += graded.maxPoints;
    pts += graded.earnedPoints;
  });
  const passingPoints = Math.round(maxPoints * passingRatio);
  return {
    label,
    points: pts,
    maxPoints,
    passingPoints,
    passed: pts >= passingPoints,
    delta: pts - passingPoints,
    questionCount: indices.length,
  };
}

export function computeOfficialScoreSummary(
  quizName: string,
  questions: QuestionItem[],
  userAnswers: (string | null)[],
  options?: { cpnsQuotaTrack?: CpnsQuotaTrack },
): OfficialScoreSummary | undefined {
  if (questions.length === 0) return undefined;
  const nameLower = quizName.toLowerCase();

  // 1. SKD CPNS / Kedinasan (KepmenPANRB 674/2026 & PermenPANRB 18/2026)
  // Exclude SKD+ (contains non-SKD Economics/Reading items) from strict SKD bucketing.
  const isSkdPlus = nameLower.includes("skd+");
  const isMultiSkd =
    !isSkdPlus &&
    (nameLower.includes("skd") || nameLower.includes("seleksi kompetensi dasar"));
  const isStandaloneSkdSubtest =
    !isSkdPlus &&
    (nameLower.includes("twk pendalaman") ||
      nameLower.includes("tes wawasan kebangsaan") ||
      nameLower.includes("tiu lengkap") ||
      nameLower.includes("tes intelegensia umum") ||
      nameLower.includes("tkp 6 aspek") ||
      nameLower.includes("tes karakteristik pribadi"));

  if (isMultiSkd || isStandaloneSkdSubtest) {
    const isKedinasan = nameLower.includes("kedinasan");
    const quotaTrack: CpnsQuotaTrack = isKedinasan
      ? "umum"
      : (options?.cpnsQuotaTrack ?? "umum");
    const twkIdx: number[] = [];
    const tiuIdx: number[] = [];
    const tkpIdx: number[] = [];
    questions.forEach((q, idx) => {
      const t = (q.type || "").trim().toLowerCase();
      if (TWK_TYPES.has(t)) twkIdx.push(idx);
      else if (TIU_TYPES.has(t)) tiuIdx.push(idx);
      else if (TKP_TYPES.has(t) || isWeightedQuestion(q)) {
        tkpIdx.push(idx);
      }
    });

    const tiuRatio = quotaTrack === "cumlaude_diaspora"
      ? 85 / 175
      : quotaTrack === "disabilitas_papua"
        ? 60 / 175
        : quotaTrack === "olahragawan"
          ? 0
          : 80 / 175;
    const twkRatio = quotaTrack === "umum" ? 65 / 150 : 0;
    const tkpRatio = quotaTrack === "umum" ? 166 / 225 : 0;

    const subtests: OfficialSubtestScore[] = [];
    if (twkIdx.length > 0) {
      subtests.push(
        evaluateBinaryPointsGroup("TWK", twkIdx, questions, userAnswers, 5, twkRatio),
      );
    }
    if (tiuIdx.length > 0) {
      subtests.push(
        evaluateBinaryPointsGroup("TIU", tiuIdx, questions, userAnswers, 5, tiuRatio),
      );
    }
    if (tkpIdx.length > 0) {
      subtests.push(
        evaluateWeightedPointsGroup("TKP", tkpIdx, questions, userAnswers, tkpRatio),
      );
    }

    if (subtests.length >= 2) {
      const totalPoints = subtests.reduce((s, x) => s + x.points, 0);
      const maxPoints = subtests.reduce((s, x) => s + x.maxPoints, 0);
      const twkSub = subtests.find((s) => s.label === "TWK");
      const tiuSub = subtests.find((s) => s.label === "TIU");
      const tkpSub = subtests.find((s) => s.label === "TKP");

      const umumPassed = Boolean(
        (!twkSub || twkSub.points >= Math.round(twkSub.maxPoints * (65 / 150))) &&
        (!tiuSub || tiuSub.points >= Math.round(tiuSub.maxPoints * (80 / 175))) &&
        (!tkpSub || tkpSub.points >= Math.round(tkpSub.maxPoints * (166 / 225))),
      );
      const umumMin = Math.round(maxPoints * (311 / 550));
      const cumLaudeMin = Math.round(maxPoints * (311 / 550));
      const tiuCumLaudeMin = tiuSub ? Math.round(tiuSub.maxPoints * (85 / 175)) : 0;
      const cumLaudePassed = totalPoints >= cumLaudeMin && (!tiuSub || tiuSub.points >= tiuCumLaudeMin);

      const disabilitasMin = Math.round(maxPoints * (286 / 550));
      const tiuDisabilitasMin = tiuSub ? Math.round(tiuSub.maxPoints * (60 / 175)) : 0;
      const disabilitasPassed = totalPoints >= disabilitasMin && (!tiuSub || tiuSub.points >= tiuDisabilitasMin);
      const olahragawanPassed = totalPoints > 0;

      const passed = quotaTrack === "cumlaude_diaspora"
        ? cumLaudePassed
        : quotaTrack === "disabilitas_papua"
          ? disabilitasPassed
          : quotaTrack === "olahragawan"
            ? olahragawanPassed
            : umumPassed;

      const examLabel = isKedinasan
        ? "Acuan Passing Grade SKD Kedinasan"
        : quotaTrack === "cumlaude_diaspora"
          ? "Passing Grade SKD (Cum Laude / Diaspora)"
          : quotaTrack === "disabilitas_papua"
            ? "Passing Grade SKD (Disabilitas / Papua)"
            : quotaTrack === "olahragawan"
              ? "Passing Grade SKD (Olahragawan Berprestasi)"
              : "Acuan Passing Grade SKD CPNS";

      const isFullScale = questions.length >= 100;
      const thresholdText = quotaTrack === "cumlaude_diaspora"
        ? (isFullScale
          ? "Ambang Cum Laude & Diaspora 2026: Kumulatif >= 311/550 · TIU >= 85/175."
          : "Ambang proporsional Cum Laude/Diaspora setara Kumulatif >= 311/550 · TIU >= 85/175.")
        : quotaTrack === "disabilitas_papua"
          ? (isFullScale
            ? "Ambang Disabilitas & Papua 2026: Kumulatif >= 286/550 · TIU >= 60/175."
            : "Ambang proporsional Disabilitas/Papua setara Kumulatif >= 286/550 · TIU >= 60/175.")
          : quotaTrack === "olahragawan"
            ? "Ambang Olahragawan Berprestasi 2026 (Kemenpora): nilai terendah pelamar kebutuhan khusus tersebut (tanpa ambang angka tetap)."
            : (isFullScale
              ? "Acuan ambang batas: TWK >= 65/150 · TIU >= 80/175 · TKP >= 166/225."
              : "Ambang batas proporsional setara TWK 65/150 · TIU 80/175 · TKP 166/225.");

      const tierBenchmarks = isKedinasan
        ? [{ label: "Ambang SKD Kedinasan", minPoints: umumMin, reached: umumPassed }]
        : quotaTrack === "olahragawan"
          ? [
              { label: "Olahragawan (Kemenpora)", minPoints: 0, reached: olahragawanPassed },
              { label: "Disabilitas/Papua", minPoints: disabilitasMin, reached: disabilitasPassed },
              { label: "Umum", minPoints: umumMin, reached: umumPassed },
            ]
          : [
              { label: "Umum", minPoints: umumMin, reached: umumPassed },
              { label: "Cum Laude/Diaspora", minPoints: cumLaudeMin, reached: cumLaudePassed },
              { label: "Disabilitas/Papua", minPoints: disabilitasMin, reached: disabilitasPassed },
            ];

      return {
        examLabel,
        totalPoints,
        maxPoints,
        passed,
        scaleNote: `${thresholdText} Prioritas seri 3x formasi: TKP -> TIU -> TWK.`,
        subtests,
        tierBenchmarks,
      };
    }

    if (isStandaloneSkdSubtest && subtests.length === 1) {
      const sub = subtests[0];
      const totalPoints = sub.points;
      const maxPoints = sub.maxPoints;
      const trackSuffix =
        quotaTrack === "cumlaude_diaspora"
          ? " (Cum Laude / Diaspora)"
          : quotaTrack === "disabilitas_papua"
            ? " (Disabilitas / Papua)"
            : quotaTrack === "olahragawan"
              ? " (Olahragawan Berprestasi)"
              : "";
      const examLabel = `Acuan Passing Grade ${sub.label} SKD CPNS${trackSuffix}`;

      if (sub.label === "TIU") {
        const umumMin = Math.round(maxPoints * (80 / 175));
        const cumLaudeMin = Math.round(maxPoints * (85 / 175));
        const disabilitasMin = Math.round(maxPoints * (60 / 175));
        const isFullSub = questions.length >= 35;
        const scaleNote =
          quotaTrack === "cumlaude_diaspora"
            ? (isFullSub
              ? "Ambang TIU Cum Laude & Diaspora 2026: >= 85/175 (5 poin/benar)."
              : `Ambang TIU proporsional Cum Laude/Diaspora: >= ${cumLaudeMin}/${maxPoints} (setara 85/175).`)
            : quotaTrack === "disabilitas_papua"
              ? (isFullSub
                ? "Ambang TIU Disabilitas & Papua 2026: >= 60/175 (5 poin/benar)."
                : `Ambang TIU proporsional Disabilitas/Papua: >= ${disabilitasMin}/${maxPoints} (setara 60/175).`)
              : quotaTrack === "olahragawan"
                ? "Jalur Olahragawan Berprestasi (Kemenpora) memakai nilai terendah pelamar kebutuhan khusus tersebut tanpa ambang TIU tetap."
                : (isFullSub
                  ? "Acuan ambang batas TIU Umum: >= 80/175 (5 poin/benar)."
                  : `Ambang batas TIU proporsional Umum: >= ${umumMin}/${maxPoints} (setara 80/175).`);

        return {
          examLabel,
          totalPoints,
          maxPoints,
          passed: quotaTrack === "olahragawan" ? totalPoints > 0 : sub.passed,
          scaleNote,
          subtests,
          tierBenchmarks: [
            { label: "Disabilitas/Papua", minPoints: disabilitasMin, reached: totalPoints >= disabilitasMin },
            { label: "Umum", minPoints: umumMin, reached: totalPoints >= umumMin },
            { label: "Cum Laude/Diaspora", minPoints: cumLaudeMin, reached: totalPoints >= cumLaudeMin },
          ],
        };
      }

      const isTwk = sub.label === "TWK";
      const umumRefRatio = isTwk ? 65 / 150 : 166 / 225;
      const umumMin = Math.round(maxPoints * umumRefRatio);
      const isFullSub = isTwk ? questions.length >= 30 : questions.length >= 45;
      const scaleNote =
        quotaTrack === "umum"
          ? isTwk
            ? (isFullSub
              ? "Acuan ambang batas TWK Umum: >= 65/150 (5 poin/benar)."
              : `Ambang batas TWK proporsional Umum: >= ${umumMin}/${maxPoints} (setara 65/150).`)
            : (isFullSub
              ? "Acuan ambang batas TKP Umum: >= 166/225 (skala 1-5 per soal)."
              : `Ambang batas TKP proporsional Umum: >= ${umumMin}/${maxPoints} (setara 166/225).`)
          : quotaTrack === "olahragawan"
            ? `Jalur Olahragawan Berprestasi (Kemenpora) memakai nilai terendah pelamar kebutuhan khusus tersebut tanpa ambang ${sub.label} terpisah (poin tetap berkontribusi ke kumulatif SKD).`
            : `Jalur ${quotaTrack === "cumlaude_diaspora" ? "Cum Laude/Diaspora" : "Disabilitas/Papua"} tidak mematok ambang batas ${sub.label} terpisah (acuan Umum >= ${umumMin}/${maxPoints}; poin tetap berkontribusi ke kumulatif SKD).`;

      return {
        examLabel,
        totalPoints,
        maxPoints,
        passed: quotaTrack === "olahragawan" ? totalPoints > 0 : sub.passed,
        scaleNote,
        subtests,
        tierBenchmarks: [
          { label: `Umum (${sub.label})`, minPoints: umumMin, reached: totalPoints >= umumMin },
        ],
      };
    }
  }

  // 2. Simulasi TBS LPDP (exclude 5-question Daily Sprint sessions)
  const isSprintSession = nameLower.includes("sprint");
  const isTbsName = nameLower.includes("tbs") || nameLower.includes("lpdp");
  const allTbsQuestions = questions.every((q) =>
    (q.type || "").trim().toLowerCase().startsWith("tbs "),
  );
  const isTbsFull =
    !isSprintSession &&
    (allTbsQuestions || (isTbsName && questions.length > 5));
  if (isTbsFull && questions.length >= 3) {
    const verbalIdx: number[] = [];
    const quantIdx: number[] = [];
    const probIdx: number[] = [];
    questions.forEach((q, idx) => {
      const t = (q.type || "").trim().toLowerCase();
      if (t.includes("verbal")) verbalIdx.push(idx);
      else if (t.includes("kuantitatif") || t.includes("quantitative")) quantIdx.push(idx);
      else probIdx.push(idx);
    });

    const subtests: OfficialSubtestScore[] = [];
    if (verbalIdx.length > 0) {
      subtests.push(
        evaluateBinaryPointsGroup("Penalaran Verbal", verbalIdx, questions, userAnswers, 5, 0.55),
      );
    }
    if (quantIdx.length > 0) {
      subtests.push(
        evaluateBinaryPointsGroup("Penalaran Kuantitatif", quantIdx, questions, userAnswers, 5, 0.55),
      );
    }
    if (probIdx.length > 0) {
      subtests.push(
        evaluateBinaryPointsGroup("Pemecahan Masalah", probIdx, questions, userAnswers, 5, 0.55),
      );
    }

    const totalPoints = subtests.reduce((s, x) => s + x.points, 0);
    const maxPoints = subtests.reduce((s, x) => s + x.maxPoints, 0);
    const isCompositeTbs = subtests.length >= 2 || maxPoints >= 250;
    const regulerMin = Math.round(maxPoints * (165 / 300));
    const targetedMin = Math.round(maxPoints * (145 / 300));
    const afirmasiMin = Math.round(maxPoints * (120 / 300));

    return {
      examLabel: isCompositeTbs
        ? `Proyeksi Skor TBS LPDP (Skala 0-${maxPoints})`
        : `Evaluasi Subtes TBS LPDP (Skala 0-${maxPoints})`,
      totalPoints,
      maxPoints,
      passed: totalPoints >= regulerMin,
      scaleNote: isCompositeTbs
        ? "Estimasi referensi (5 poin/benar): Afirmasi >= 40% · Targeted >= 48% · Reguler >= 55% (setara 120 / 145 / 165 dari 300)."
        : `Evaluasi subtes tunggal (5 poin/benar): target proporsional Reguler >= ${regulerMin}/${maxPoints} (55%).`,
      subtests,
      tierBenchmarks: [
        { label: "Afirmasi", minPoints: afirmasiMin, reached: totalPoints >= afirmasiMin },
        { label: "Targeted", minPoints: targetedMin, reached: totalPoints >= targetedMin },
        { label: "Reguler", minPoints: regulerMin, reached: totalPoints >= regulerMin },
      ],
    };
  }

  // 3. BUMN (Tahap 1 & Tahap 2) & PCPM Bank Indonesia batteries
  if (
    nameLower.includes("bumn") ||
    nameLower.includes("pcpm") ||
    nameLower.includes("bank indonesia")
  ) {
    const isPcpm = nameLower.includes("pcpm") || nameLower.includes("bank indonesia");
    const hasEnglish = questions.some((q) => ENGLISH_TYPES.has((q.type || "").trim().toLowerCase()));
    const hasTwkOrTiu = questions.some((q) => {
      const t = (q.type || "").trim().toLowerCase();
      return TWK_TYPES.has(t) || TIU_TYPES.has(t);
    });
    const isBumnStage2 =
      !isPcpm &&
      (nameLower.includes("tahap 2") ||
        nameLower.includes("learning agility") ||
        (hasEnglish && !hasTwkOrTiu));

    const groups = new Map<string, number[]>();
    questions.forEach((q, idx) => {
      const t = (q.type || "").trim().toLowerCase();
      let label = "Kompetensi Inti";
      if (isPcpm) {
        if (ENGLISH_TYPES.has(t)) label = "Bahasa Inggris";
        else if (TIU_TYPES.has(t)) label = "Tes Potensi Dasar";
        else label = "Kebanksentralan & Ekonomi";
      } else if (isBumnStage2) {
        if (ENGLISH_TYPES.has(t)) label = "Bahasa Inggris";
        else label = "Learning Agility";
      } else {
        if (ENGLISH_TYPES.has(t)) label = "Bahasa Inggris";
        else if (t === "attention to detail" || t === "digit symbol") label = "Ketelitian";
        else if (TKP_TYPES.has(t) || AKHLAK_TYPES.has(t) || isWeightedQuestion(q)) {
          label = "AKHLAK Core Values";
        } else if (TWK_TYPES.has(t)) label = "Wawasan Kebangsaan";
        else if (ECON_TYPES.has(t)) label = "Wawasan Bisnis & Ekonomi";
        else label = "TKD Kognitif";
      }
      const list = groups.get(label) || [];
      list.push(idx);
      groups.set(label, list);
    });

    const minGroupsRequired = isPcpm ? 1 : 2;
    if (groups.size >= minGroupsRequired) {
      const subtests: OfficialSubtestScore[] = [];
      const pcpmIs75 =
        isPcpm &&
        (nameLower.includes("potensi dasar") ||
          nameLower.includes("bahasa inggris") ||
          nameLower.includes("tpd"));
      const passRatio = isPcpm ? (pcpmIs75 ? 0.75 : 0.72) : 0.7;
      groups.forEach((idxs, label) => {
        const hasWeighted = idxs.some((i) => isWeightedQuestion(questions[i]));
        if (hasWeighted) {
          subtests.push(
            evaluateWeightedPointsGroup(label, idxs, questions, userAnswers, passRatio),
          );
        } else {
          subtests.push(
            evaluateBinaryPointsGroup(label, idxs, questions, userAnswers, 5, passRatio),
          );
        }
      });
      const totalPoints = subtests.reduce((s, x) => s + x.points, 0);
      const maxPoints = subtests.reduce((s, x) => s + x.maxPoints, 0);
      const passPctLabel = Math.round(passRatio * 100);
      return {
        examLabel: isPcpm
          ? "Evaluasi Ambang Batas PCPM BI"
          : isBumnStage2
            ? "Evaluasi BUMN Tahap 2 (Inggris & Learning Agility)"
            : "Evaluasi Ambang Batas TKD & AKHLAK BUMN",
        totalPoints,
        maxPoints,
        passed: subtests.every((s) => s.passed),
        scaleNote: isPcpm
          ? `Target minimum kelulusan komponen PCPM BI: >= ${passPctLabel}%.`
          : isBumnStage2
            ? `Target minimum kelulusan Bahasa Inggris & Learning Agility: >= ${passPctLabel}%.`
            : `Target minimum kelulusan setiap sub-tes BUMN: >= ${passPctLabel}%.`,
        subtests,
      };
    }
  }

  return undefined;
}

export function evaluateQuizSession(
  questions: QuestionItem[],
  userAnswers: (string | null)[],
  flaggedIndices: number[],
  timeTaken: number,
  totalTime: number,
  source: "exercise" | "assessment",
  quizName: string,
  questionDurationsSec?: number[],
  options?: { cpnsQuotaTrack?: CpnsQuotaTrack; cpnsSensoryNetra?: boolean },
): QuizResultPayload {
  const hasWeighted = questions.some((q) => isWeightedQuestion(q));
  const hasBinary = questions.some((q) => !isWeightedQuestion(q));
  const isSJT = hasWeighted;
  // Normalize binary questions to 5 points whenever mixed with 1-5 weighted SJT/TKP
  // questions so TKP/AKHLAK does not receive an artificial 5x weight distortion.
  const binaryPointScale = hasWeighted && hasBinary ? 5 : 1;

  let correctAnswers = 0;
  let incorrectAnswers = 0;
  let unanswered = 0;
  let rawPoints = 0;
  let maxPoints = 0;

  const breakdownMap: Record<
    string,
    {
      correct: number;
      total: number;
      score: number;
      maxScore: number;
      durationSum: number;
    }
  > = {};

  questions.forEach((q, idx) => {
    const ans = userAnswers[idx] ?? null;
    const catKey = q.type || q.category || "Umum";
    if (!breakdownMap[catKey]) {
      breakdownMap[catKey] = {
        correct: 0,
        total: 0,
        score: 0,
        maxScore: 0,
        durationSum: 0,
      };
    }
    breakdownMap[catKey].total += 1;
    if (questionDurationsSec && idx < questionDurationsSec.length) {
      breakdownMap[catKey].durationSum += Math.max(
        0,
        Number(questionDurationsSec[idx]) || 0,
      );
    }

    const graded = gradeQuestionAnswer(q, ans, binaryPointScale);
    maxPoints += graded.maxPoints;
    breakdownMap[catKey].maxScore += graded.maxPoints;
    rawPoints += graded.earnedPoints;
    breakdownMap[catKey].score += graded.earnedPoints;

    if (!graded.answered) {
      unanswered += 1;
    } else if (graded.isCorrect) {
      correctAnswers += 1;
      breakdownMap[catKey].correct += 1;
    } else {
      incorrectAnswers += 1;
    }
  });

  const totalCount = questions.length;
  const percentage =
    totalCount === 0 || maxPoints === 0
      ? 0
      : Math.round((rawPoints / maxPoints) * 100);

  const safeElapsed = Math.max(0, Math.round(timeTaken));
  const hasExplicitDurations = Boolean(
    questionDurationsSec &&
      questionDurationsSec.some((d) => Number(d) > 0),
  );
  const globalAvgSec =
    totalCount > 0 ? Math.round(safeElapsed / totalCount) : 0;

  const categoryBreakdown: CategoryBreakdownItem[] = Object.entries(
    breakdownMap,
  ).map(([type, stat]) => ({
    type,
    correct: stat.correct,
    total: stat.total,
    score: stat.score,
    maxScore: stat.maxScore,
    percentage:
      stat.maxScore > 0 ? Math.round((stat.score / stat.maxScore) * 100) : 0,
    avgSeconds:
      stat.total > 0
        ? hasExplicitDurations
          ? Math.round(stat.durationSum / stat.total)
          : globalAvgSec
        : 0,
  }));

  const sortedForFocus = [...categoryBreakdown].sort((a, b) => {
    if (a.percentage !== b.percentage) return a.percentage - b.percentage;
    return (b.avgSeconds ?? 0) - (a.avgSeconds ?? 0);
  });
  const focusTopic = sortedForFocus[0]?.type;

  const safeTotalLimit = Math.max(0, Math.round(totalTime));
  const targetSecondsPerQuestion =
    totalCount > 0 && safeTotalLimit > 0
      ? Math.round(safeTotalLimit / totalCount)
      : 60;

  const officialSummary = computeOfficialScoreSummary(
    quizName,
    questions,
    userAnswers,
    options,
  );

  return {
    score: percentage,
    rawPoints,
    maxPoints,
    isSJT,
    questions,
    userAnswers,
    flaggedIndices,
    timeTaken: safeElapsed,
    totalTime: safeTotalLimit,
    correctAnswers,
    incorrectAnswers,
    unanswered,
    source,
    quizName,
    categoryBreakdown,
    questionDurationsSec,
    targetSecondsPerQuestion,
    focusTopic,
    officialSummary,
    ...(options?.cpnsQuotaTrack ? { cpnsQuotaTrack: options.cpnsQuotaTrack } : {}),
    ...(options?.cpnsSensoryNetra ? { cpnsSensoryNetra: true } : {}),
  };
}
