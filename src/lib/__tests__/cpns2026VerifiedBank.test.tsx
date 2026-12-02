import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { describe, expect, it } from "vitest";
import {
  ASSESSMENT_CATEGORIES,
  EXERCISE_DOMAINS,
  TOTAL_EXERCISE_TOPICS,
  getOrderedExerciseDomains,
  getPrimaryDomainKeysForGoal,
} from "../../data/curriculum";
import {
  ALL_CPNS_2026_VERIFIED_QUESTIONS,
  CPNS_2026_VERIFIED_BANK_BY_TYPE,
} from "../../data/questionBank/cpns2026VerifiedBank";
import { CPNS_2026_QUESTIONS } from "../../data/questionBank/cpns2026Questions";
import {
  TIU_QUANTITATIVE_COMPARE_QUESTIONS,
  TIU_QUANT_TRUTH_CHECKS,
} from "../../data/questionBank/tiuQuantitativeCompare";
import {
  TIU_FIGURAL_SPATIAL_QUESTIONS,
  solveCubeNetOpposites,
} from "../../data/questionBank/tiuFiguralSpatial";
import { fetchQuizQuestions, pickTryoutPackageSlice } from "../questionService";
import { getSkdSubtestKey } from "../quizGrading";
import { QuestionVisual } from "../../components/quiz/QuestionVisual";

describe("Exam-first 9-domain curriculum architecture", () => {
  it("organizes 44 unique topics across 9 exam-first domains with track-aware ordering", () => {
    expect(EXERCISE_DOMAINS.length).toBe(9);
    expect(TOTAL_EXERCISE_TOPICS).toBe(44);

    const seenTypes = new Set<string>();
    for (const dom of EXERCISE_DOMAINS) {
      for (const topic of dom.topics) {
        const key = topic.type.toLowerCase();
        expect(seenTypes.has(key)).toBe(false);
        seenTypes.add(key);
      }
    }

    expect(getOrderedExerciseDomains("CPNS").slice(0, 3).map((d) => d.key)).toEqual([
      "CPNS_TWK",
      "CPNS_TIU",
      "CPNS_TKP",
    ]);
    expect(getOrderedExerciseDomains("BUMN")[0].key).toBe("BUMN_AKHLAK");
    expect(getOrderedExerciseDomains("Beasiswa LPDP")[0].key).toBe("LPDP_Scholastic");
    expect(getOrderedExerciseDomains("Bank Indonesia")[0].key).toBe("PCPM_BI");
    expect(getPrimaryDomainKeysForGoal("CPNS")).toEqual(["CPNS_TWK", "CPNS_TIU", "CPNS_TKP"]);
  });

  it("maps every new CPNS topic to the right SKD subtest bucket", () => {
    expect(getSkdSubtestKey("TWK Integritas")).toBe("TWK");
    expect(getSkdSubtestKey("TIU Perbandingan Kuantitatif")).toBe("TIU");
    expect(getSkdSubtestKey("TIU Figural Spasial")).toBe("TIU");
    expect(getSkdSubtestKey("TKP Anti-Radikalisme")).toBe("TKP");
    expect(getSkdSubtestKey("TKP TIK & Layanan Digital")).toBe("TKP");
    expect(getSkdSubtestKey("Core Values AKHLAK")).toBeNull();
  });
});

describe("Strictly verified CPNS 2026 & BUMN AKHLAK bank (475 items)", () => {
  it("enforces universal structural, zero-dash, zero-overclaim, and explanation quality gates", () => {
    expect(ALL_CPNS_2026_VERIFIED_QUESTIONS.length).toBe(475);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["TWK Integritas"].length).toBe(75);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["TKP Anti-Radikalisme"].length).toBe(75);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["TKP TIK & Layanan Digital"].length).toBe(75);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["Core Values AKHLAK"].length).toBe(100);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["TIU Perbandingan Kuantitatif"].length).toBe(75);
    expect(CPNS_2026_VERIFIED_BANK_BY_TYPE["TIU Figural Spasial"].length).toBe(75);

    const seenIds = new Set<string>();
    const seenQuestions = new Set<string>();
    for (const q of ALL_CPNS_2026_VERIFIED_QUESTIONS) {
      expect(seenIds.has(q.id)).toBe(false);
      seenIds.add(q.id);
      const qNorm = `${q.question.trim().toLowerCase()}::${JSON.stringify(q.visual ?? null)}`;
      expect(seenQuestions.has(qNorm), `Duplicate stem+visual on ${q.id}`).toBe(false);
      seenQuestions.add(qNorm);

      expect(q.options.length).toBe(5);
      expect(q.options.map((o) => o.id)).toEqual(["a", "b", "c", "d", "e"]);
      expect(new Set(q.options.map((o) => o.text.trim())).size).toBe(5);
      expect(q.options.some((o) => o.id === q.correct)).toBe(true);

      const discussion = q.discussion ?? "";
      expect(discussion.length).toBeGreaterThanOrEqual(80);

      const fullText = `${q.question} ${q.options.map((o) => o.text).join(" ")} ${discussion}`;
      expect(fullText).not.toMatch(/[\u2013\u2014]/);
      expect(fullText).not.toMatch(/\b(Wait|TODO|FIXME)\b/);
      expect(fullText).not.toMatch(/\b(cek rubrik|ubah opsi|tunggu,)\b/i);
      expect(fullText).not.toMatch(/Soal Asli|CAT BKN Resmi/i);
    }
  });

  it("mathematically proves 100% of TIU Perbandingan Kuantitatif items (25/25)", () => {
    for (const q of TIU_QUANTITATIVE_COMPARE_QUESTIONS) {
      const verifier = TIU_QUANT_TRUTH_CHECKS[q.id];
      expect(verifier, `Missing math verifier for ${q.id}`).toBeDefined();
      expect(verifier(), `Math mismatch on ${q.id}`).toBe(q.correct);
    }
  });

  it("psychometrically verifies all 55 weighted TKP & AKHLAK items have unique 1..5 scores matching discussion", () => {
    const weightedTypes = [
      "TKP Anti-Radikalisme",
      "TKP TIK & Layanan Digital",
      "Core Values AKHLAK",
    ];
    for (const type of weightedTypes) {
      for (const q of CPNS_2026_VERIFIED_BANK_BY_TYPE[type]) {
        expect(q.scores, `Missing scores on ${q.id}`).toBeDefined();
        const scoreVals = ["a", "b", "c", "d", "e"].map((k) => q.scores![k]).sort((x, y) => x - y);
        expect(scoreVals, `Scores must be permutation 1..5 on ${q.id}`).toEqual([1, 2, 3, 4, 5]);
        expect(q.scores![q.correct], `Correct key must carry score 5 on ${q.id}`).toBe(5);
        expect(q.discussion).toContain(`Poin 5 (${q.correct.toUpperCase()})`);
      }
    }
  });

  it("geometrically verifies all 38 Figural Odd-One-Out items and 3D-folds all 37 Cube Nets", () => {
    const oddItems = TIU_FIGURAL_SPATIAL_QUESTIONS.filter(
      (q) => q.visual?.kind === "figural-odd-one",
    );
    const cubeItems = TIU_FIGURAL_SPATIAL_QUESTIONS.filter(
      (q) => q.visual?.kind === "figural-cube-net",
    );
    expect(oddItems.length).toBe(38);
    expect(cubeItems.length).toBe(37);

    // 1. Verify each Odd-One-Out has exactly 1 unique outlier matching q.correct
    for (const q of oddItems) {
      const visual = q.visual!;
      if (visual.kind !== "figural-odd-one") continue;
      expect(visual.panels.map((p) => p.label)).toEqual(["A", "B", "C", "D", "E"]);
      const firstMotif = visual.panels[0].motif;
      let oddLabels: string[] = [];

      if (firstMotif === "l-hook" || firstMotif === "flag-arrow" || firstMotif === "t-notch") {
        oddLabels = visual.panels.filter((p) => Boolean(p.mirrored)).map((p) => p.label);
      } else if (firstMotif === "polygon-dots") {
        const diffs = visual.panels.map((p) => (p.sides ?? 0) - (p.dots ?? 0));
        const counts = new Map<number, number>();
        diffs.forEach((d) => counts.set(d, (counts.get(d) ?? 0) + 1));
        const majorityDiff = [...counts.entries()].find(([, c]) => c === 4)?.[0];
        if (majorityDiff !== undefined) {
          oddLabels = visual.panels
            .filter((p) => (p.sides ?? 0) - (p.dots ?? 0) !== majorityDiff)
            .map((p) => p.label);
        } else {
          // Parity rule: (sides + dots) % 2
          const parities = visual.panels.map((p) => ((p.sides ?? 0) + (p.dots ?? 0)) % 2);
          const pCounts = new Map<number, number>();
          parities.forEach((par) => pCounts.set(par, (pCounts.get(par) ?? 0) + 1));
          const majParity = [...pCounts.entries()].find(([, c]) => c === 4)?.[0];
          expect(majParity, `Ambiguous polygon-dots rule on ${q.id}`).toBeDefined();
          oddLabels = visual.panels
            .filter((p) => ((p.sides ?? 0) + (p.dots ?? 0)) % 2 !== majParity)
            .map((p) => p.label);
        }
      } else if (firstMotif === "dual-markers") {
        const deltas = visual.panels.map(
          (p) => ((p.secondaryPos ?? 0) - (p.primaryPos ?? 0) + 4) % 4,
        );
        const dCounts = new Map<number, number>();
        deltas.forEach((d) => dCounts.set(d, (dCounts.get(d) ?? 0) + 1));
        const majDelta = [...dCounts.entries()].find(([, c]) => c === 4)?.[0];
        expect(majDelta, `Ambiguous dual-markers rule on ${q.id}`).toBeDefined();
        oddLabels = visual.panels
          .filter((p) => ((p.secondaryPos ?? 0) - (p.primaryPos ?? 0) + 4) % 4 !== majDelta)
          .map((p) => p.label);
      }

      expect(oddLabels.length, `Expected exactly 1 outlier on ${q.id}`).toBe(1);
      expect(oddLabels[0].toLowerCase(), `Wrong answer key on ${q.id}`).toBe(q.correct);
    }

    // 2. Fold every Cube Net in 3D and assert opposite-face truth
    for (const q of cubeItems) {
      const visual = q.visual!;
      if (visual.kind !== "figural-cube-net") continue;
      const opposites = solveCubeNetOpposites(visual.cells);
      expect(opposites.size).toBe(6);

      const correctText = q.options.find((o) => o.id === q.correct)!.text;
      if (visual.highlightFace) {
        expect(correctText).toBe(`Sisi ${opposites.get(visual.highlightFace)}`);
      } else {
        // Non-adjacent pair question: exactly 1 option is an opposite pair and it must be q.correct
        const oppositeOptionIds = q.options
          .filter((opt) => {
            const m = opt.text.match(/^Sisi (\S+) dan Sisi (\S+)$/);
            if (!m) return false;
            return opposites.get(m[1]) === m[2];
          })
          .map((o) => o.id);
        expect(oppositeOptionIds, `Expected exactly 1 opposite pair on ${q.id}`).toEqual([q.correct]);
      }
    }
  });

  it("fetches verified exercises cleanly via fetchQuizQuestions and renders new Figural SVG components", async () => {
    for (const topicType of Object.keys(CPNS_2026_VERIFIED_BANK_BY_TYPE)) {
      const qs = await fetchQuizQuestions({
        category: topicType,
        title: topicType,
        totalQuestions: 10,
        timeLimit: 10,
        source: "exercise",
      });
      expect(qs.length).toBe(10);
      expect(qs.every((q) => q.type === topicType)).toBe(true);
    }

    const oddSample = TIU_FIGURAL_SPATIAL_QUESTIONS.find((q) => q.visual?.kind === "figural-odd-one")!;
    const cubeSample = TIU_FIGURAL_SPATIAL_QUESTIONS.find((q) => q.visual?.kind === "figural-cube-net")!;

    (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
    const host1 = document.createElement("div");
    document.body.appendChild(host1);
    const root1 = createRoot(host1);
    await act(async () => {
      root1.render(<QuestionVisual question={oddSample} theme="dark" />);
    });
    expect(host1.textContent).toContain("A");
    expect(host1.textContent).toContain("E");
    expect(host1.querySelectorAll("svg.q-fig-svg").length).toBe(5);
    await act(async () => {
      root1.unmount();
    });
    host1.remove();

    const host2 = document.createElement("div");
    document.body.appendChild(host2);
    const root2 = createRoot(host2);
    await act(async () => {
      root2.render(<QuestionVisual question={cubeSample} theme="light" />);
    });
    expect(host2.textContent).toContain("Fokus");
    expect(host2.querySelectorAll(".q-cube-cell").length).toBe(6);
    await act(async () => {
      root2.unmount();
    });
    host2.remove();
  }, 15_000);

  it("defines 8 disjoint 110-question SKD CPNS Tryout packages with zero overlap across verified banks", () => {
    const govt = ASSESSMENT_CATEGORIES.find((c) => c.key === "Government_BUMN");
    const packages = [1, 2, 3, 4, 5, 6, 7, 8].map((idx) =>
      govt?.batteries.find((b) => b.tryoutPackageIndex === idx),
    );
    expect(packages.every(Boolean)).toBe(true);

    for (const pkg of packages) {
      expect(pkg!.defaultQuestions).toBe(110);
      expect(pkg!.defaultMinutes).toBe(100);
      const quotas = pkg!.categoryQuotas!;
      const total = Object.values(quotas).reduce((s, n) => s + n, 0);
      expect(total).toBe(110);

      let twk = 0;
      let tiu = 0;
      let tkp = 0;
      for (const [cat, qCount] of Object.entries(quotas)) {
        const sub = getSkdSubtestKey(cat);
        if (sub === "TWK") twk += qCount;
        if (sub === "TIU") tiu += qCount;
        if (sub === "TKP") tkp += qCount;
      }
      expect({ twk, tiu, tkp }).toEqual({ twk: 30, tiu: 35, tkp: 45 });
    }

    // Verify 0 overlap across Paket 1..8 on every expanded verified CPNS 2026 bank (880 unique questions!)
    const quotas = packages[0]!.categoryQuotas!;
    for (const type of [
      "TWK Integritas",
      "TIU Perbandingan Kuantitatif",
      "TIU Figural Spasial",
      "TKP Anti-Radikalisme",
      "TKP TIK & Layanan Digital",
    ]) {
      const bank = CPNS_2026_VERIFIED_BANK_BY_TYPE[type];
      const quota = quotas[type];
      expect(bank.length).toBeGreaterThanOrEqual(quota * 8);
      const allPicked = [1, 2, 3, 4, 5, 6, 7, 8].flatMap((idx) =>
        pickTryoutPackageSlice(bank, quota, idx).map((q) => q.id),
      );
      expect(new Set(allPicked).size, `Overlap found across Paket 1-8 for ${type}`).toBe(quota * 8);
    }

    // Ensure internal verification label never leaks into user-facing curriculum descriptions
    for (const dom of EXERCISE_DOMAINS) {
      for (const topic of dom.topics) {
        expect(`${topic.title} ${topic.desc}`).not.toMatch(/terverifikasi/i);
      }
    }
    for (const cat of ASSESSMENT_CATEGORIES) {
      for (const b of cat.batteries) {
        expect(`${b.title} ${b.desc}`).not.toMatch(/terverifikasi/i);
      }
    }
  });

  it("enforces CI psychometric & HOTS anti-bias gates across TWK/TKP/AKHLAK verified banks and cpns26_bi_01..22", () => {
    const CARICATURE_PHRASES = [
      "diam-diam",
      "tanpa laporan",
      "tanpa melapor",
      "secara keseluruhan",
      "mengabaikan",
      "tidak peduli",
      "menolak mentah",
      "pura-pura",
      "menghapus semua",
    ];
    const EM_EN_DASH_RE = /[\u2013\u2014]/;

    interface PsychometricItem {
      id: string;
      category?: string;
      question: string;
      options: { id: string; text: string }[];
      correct: string;
      scores?: Record<string, number>;
      discussion?: string;
    }

    const extractDiscussionCitations = (discussion: string) => {
      const found: { score: number; letter: string; match: string }[] = [];
      for (const m of discussion.matchAll(/\bpoin\s+([1-5])\s*\(\s*([A-Ea-e])\s*\)/gi)) {
        found.push({ score: Number(m[1]), letter: m[2].toLowerCase(), match: m[0] });
      }
      for (const m of discussion.matchAll(
        /\b(?:opsi|pilihan|jawaban)\s+([A-Ea-e])\s*\(\s*(?:poin\s+)?([1-5])(?:\s*(?:poin|pt))?\s*\)/gi,
      )) {
        found.push({ score: Number(m[2]), letter: m[1].toLowerCase(), match: m[0] });
      }
      for (const m of discussion.matchAll(
        /\bpoin\s+([1-5])\s*:\s*(?:(?:opsi|pilihan)\s+)?([A-E])\b/gi,
      )) {
        found.push({ score: Number(m[1]), letter: m[2].toLowerCase(), match: m[0] });
      }
      return found;
    };

    const assertPsychometricGates = (label: string, items: PsychometricItem[], isWeighted: boolean) => {
      expect(items.length, `${label} must not be empty`).toBeGreaterThan(0);

      let strictLongestCount = 0;
      const itemAvgRatios: number[] = [];
      const outlierAvg: string[] = [];
      const outlierMax: string[] = [];
      const caricatureHits: string[] = [];
      const dashHits: string[] = [];
      const citationMismatches: string[] = [];
      const len5List: number[] = [];
      const len4List: number[] = [];
      let s5LongerThanS4 = 0;
      let s5S4Pairs = 0;

      for (const q of items) {
        const textFields = [
          q.question,
          q.category ?? "",
          q.discussion ?? "",
          ...q.options.map((o) => o.text),
        ];
        if (textFields.some((t) => EM_EN_DASH_RE.test(t))) {
          dashHits.push(q.id);
        }

        const corrOpt = q.options.find((o) => o.id.toLowerCase() === q.correct.toLowerCase());
        expect(corrOpt, `${label} ${q.id} missing correct option`).toBeDefined();

        const distractors = q.options.filter((o) =>
          isWeighted && q.scores ? q.scores[o.id] < 5 : o.id.toLowerCase() !== q.correct.toLowerCase(),
        );
        expect(distractors.length, `${label} ${q.id} missing distractors`).toBeGreaterThan(0);

        const corrLen = corrOpt!.text.length;
        const distLens = distractors.map((d) => d.text.length);
        const avgDistLen = distLens.reduce((a, b) => a + b, 0) / distLens.length;
        const maxDistLen = Math.max(...distLens);

        if (corrLen > maxDistLen) strictLongestCount += 1;

        const avgRatio = corrLen / avgDistLen;
        itemAvgRatios.push(avgRatio);
        if (avgRatio > 1.45) {
          outlierAvg.push(`${q.id}(${avgRatio.toFixed(2)}x)`);
        }

        const maxRatio = corrLen / maxDistLen;
        if (maxRatio > 1.25) {
          outlierMax.push(`${q.id}(${maxRatio.toFixed(2)}x)`);
        }

        for (const d of distractors) {
          const lower = d.text.toLowerCase();
          for (const phrase of CARICATURE_PHRASES) {
            if (lower.includes(phrase)) {
              caricatureHits.push(`${q.id}.${d.id}("${phrase}")`);
            }
          }
        }

        if (isWeighted) {
          expect(q.scores, `${label} ${q.id} missing scores`).toBeDefined();
          const scores = q.scores!;
          const opt5 = q.options.find((o) => scores[o.id] === 5);
          const opt4 = q.options.find((o) => scores[o.id] === 4);
          if (opt5) len5List.push(opt5.text.length);
          if (opt4) len4List.push(opt4.text.length);
          if (opt5 && opt4) {
            s5S4Pairs += 1;
            if (opt5.text.length > opt4.text.length) s5LongerThanS4 += 1;
          }

          const cites = extractDiscussionCitations(q.discussion ?? "");
          for (const c of cites) {
            if (scores[c.letter] !== c.score) {
              citationMismatches.push(`${q.id}("${c.match}" vs scores[${c.letter}]=${scores[c.letter]})`);
            }
          }
        }
      }

      const strictLongestPct = (strictLongestCount / items.length) * 100;
      const avgLenRatio = itemAvgRatios.reduce((a, b) => a + b, 0) / itemAvgRatios.length;

      expect(dashHits, `${label}: em/en dashes found`).toEqual([]);
      expect(caricatureHits, `${label}: banned caricature phrases found`).toEqual([]);
      expect(outlierAvg, `${label}: items with corrLen/avgDistLen > 1.45`).toEqual([]);
      expect(outlierMax, `${label}: items with corrLen/maxDistLen > 1.25`).toEqual([]);
      expect(strictLongestPct, `${label}: strictLongestIsCorrectPct <= 35%`).toBeLessThanOrEqual(35);
      expect(avgLenRatio, `${label}: avgLenRatio >= 0.85`).toBeGreaterThanOrEqual(0.85);
      expect(avgLenRatio, `${label}: avgLenRatio <= 1.18`).toBeLessThanOrEqual(1.18);

      if (isWeighted) {
        const meanLen5 = len5List.reduce((a, b) => a + b, 0) / len5List.length;
        const meanLen4 = len4List.reduce((a, b) => a + b, 0) / len4List.length;
        const ratio54 = meanLen5 / meanLen4;
        const pct5Gt4 = (s5LongerThanS4 / s5S4Pairs) * 100;

        expect(ratio54, `${label}: meanLen(5)/meanLen(4) <= 1.20`).toBeLessThanOrEqual(1.2);
        expect(pct5Gt4, `${label}: score5 > score4 <= 60%`).toBeLessThanOrEqual(60);
        expect(citationMismatches, `${label}: Poin [1-5] discussion sync mismatches`).toEqual([]);
      }
    };

    const cpns26Bi = CPNS_2026_QUESTIONS.filter((q) => /^cpns26_bi_\d+$/.test(q.id));
    expect(cpns26Bi.length).toBe(22);

    assertPsychometricGates("TWK Integritas", CPNS_2026_VERIFIED_BANK_BY_TYPE["TWK Integritas"], false);
    assertPsychometricGates("TKP Anti-Radikalisme", CPNS_2026_VERIFIED_BANK_BY_TYPE["TKP Anti-Radikalisme"], true);
    assertPsychometricGates("TKP TIK & Layanan Digital", CPNS_2026_VERIFIED_BANK_BY_TYPE["TKP TIK & Layanan Digital"], true);
    assertPsychometricGates("Core Values AKHLAK", CPNS_2026_VERIFIED_BANK_BY_TYPE["Core Values AKHLAK"], true);
    assertPsychometricGates("Bahasa Indonesia (cpns26_bi_01..22)", cpns26Bi, false);
  });

  it("enforces TKP Blind Connector-Bot anti-formula gate on TKP Anti-Radikalisme (75), TKP TIK & Layanan Digital (75), and Core Values AKHLAK (100)", () => {
    const EM_EN_DASH_RE = /[\u2013\u2014]/;
    const TKP_BOT_CONNECTOR_RE = /\b(lalu|dan|serta|sekaligus|sambil|kemudian|disertai)\b/gi;
    const TKP_BOT_BUZZWORD_RE =
      /\b(proaktif|berkoordinasi|koordinasi|transparan|transparansi|akuntabel|akuntabilitas|kolaboratif|kolaborasi|inklusif|solutif|solusi|evaluasi|profesional|objektif|empati|santun|integritas|berintegritas|sinergi|harmonis|adaptif|inovatif|konstruktif|komunikatif|humanis|sistematis|berkelanjutan|berdialog|dialog|kebinekaan|kebhinekaan|resmi|sop)\b/gi;
    const TKP_TRIPLE_CONNECTOR_RE = /\b(lalu|dan|serta|sekaligus)\b/i;
    const TKP_CLAUSE_SPLIT_RE = /,|(?:\b(?:lalu|dan|serta|sekaligus|sambil|kemudian|disertai)\b)/i;
    const TKP_ACTION_CLAUSE_RE =
      /\b(?:me[a-z]{3,}|ber[a-z]{3,}|di[a-z]{3,}|per[a-z]{3,}|ajak|arahkan|bantu|beri|berikan|buat|cari|catat|cek|dampingi|dengar|diskusikan|evaluasi|fasilitasi|hargai|jaga|jadwalkan|jelaskan|kirim|klarifikasi|konfirmasi|koordinasikan|lakukan|lapor|laporkan|luruskan|minta|pastikan|pilih|prioritaskan|rancang|sampaikan|sepakati|siapkan|simpan|susun|tahan|tawarkan|tegur|terima|tetap|tindak|tolak|tunjukkan|ubah|ukur|undang|usulkan|validasi|verifikasi)\b/i;

    const normalizeWs = (s: string) => s.replace(/\s+/g, " ").trim();
    const fnv1a32 = (input: string) => {
      let h = 0x811c9dc5;
      for (let i = 0; i < input.length; i += 1) {
        h ^= input.charCodeAt(i);
        h = Math.imul(h, 0x01000193);
      }
      return h >>> 0;
    };
    const isTripleActionOption = (text: string) => {
      const commas = (text.match(/,/g) || []).length;
      if (commas >= 2) return true;
      if (commas >= 1 && TKP_TRIPLE_CONNECTOR_RE.test(text)) {
        const clauses = text
          .split(TKP_CLAUSE_SPLIT_RE)
          .map((c) => c.trim())
          .filter(Boolean);
        return clauses.filter((c) => TKP_ACTION_CLAUSE_RE.test(c)).length >= 3;
      }
      return false;
    };
    const scoreOptionBlindTkp = (text: string) => {
      const commas = (text.match(/,/g) || []).length;
      const connectors = (text.match(TKP_BOT_CONNECTOR_RE) || []).length;
      const buzzwords = (text.match(TKP_BOT_BUZZWORD_RE) || []).length;
      return {
        score: commas * 2.0 + connectors * 1.5 + buzzwords * 1.0,
        commas,
        connectors,
        buzzwords,
        tieHash: fnv1a32(normalizeWs(text).toLowerCase()),
      };
    };

    const blindBotSpecs = [
      { topic: "TKP Anti-Radikalisme", expectedCount: 75 },
      { topic: "TKP TIK & Layanan Digital", expectedCount: 75 },
      { topic: "Core Values AKHLAK", expectedCount: 100 },
    ] as const;

    for (const { topic, expectedCount } of blindBotSpecs) {
      const items = CPNS_2026_VERIFIED_BANK_BY_TYPE[topic];
      expect(items.length, `${topic} must have ${expectedCount} items`).toBe(expectedCount);

      let evaluatedCount = 0;
      let pointsSum = 0;
      let botP5Count = 0;
      let p5TripleCount = 0;
      let p4TripleCount = 0;
      let len5Sum = 0;
      let len4Sum = 0;
      let pairCount = 0;
      const dashHits: string[] = [];

      for (const q of items) {
        const texts = [q.question, q.category ?? "", q.discussion ?? "", ...q.options.map((o) => o.text)];
        if (texts.some((t) => EM_EN_DASH_RE.test(t))) dashHits.push(q.id);

        const scores = q.scores!;
        const candidates = q.options
          .map((o) => ({ id: o.id.toLowerCase(), text: o.text, pt: scores[o.id.toLowerCase()] }))
          .sort((a, b) => a.id.localeCompare(b.id));
        expect(candidates.length).toBe(5);

        evaluatedCount += 1;
        let best = candidates[0];
        let bestMeta = scoreOptionBlindTkp(best.text);
        for (let j = 1; j < candidates.length; j += 1) {
          const cand = candidates[j];
          const meta = scoreOptionBlindTkp(cand.text);
          if (
            meta.score > bestMeta.score ||
            (meta.score === bestMeta.score && meta.commas > bestMeta.commas) ||
            (meta.score === bestMeta.score &&
              meta.commas === bestMeta.commas &&
              meta.connectors > bestMeta.connectors) ||
            (meta.score === bestMeta.score &&
              meta.commas === bestMeta.commas &&
              meta.connectors === bestMeta.connectors &&
              meta.buzzwords > bestMeta.buzzwords) ||
            (meta.score === bestMeta.score &&
              meta.commas === bestMeta.commas &&
              meta.connectors === bestMeta.connectors &&
              meta.buzzwords === bestMeta.buzzwords &&
              meta.tieHash < bestMeta.tieHash)
          ) {
            best = cand;
            bestMeta = meta;
          }
        }

        pointsSum += best.pt;
        if (best.pt === 5) botP5Count += 1;

        const opt5 = candidates.find((o) => o.pt === 5)!;
        const opt4 = candidates.find((o) => o.pt === 4)!;
        if (isTripleActionOption(opt5.text)) p5TripleCount += 1;
        if (isTripleActionOption(opt4.text)) p4TripleCount += 1;
        len5Sum += opt5.text.length;
        len4Sum += opt4.text.length;
        pairCount += 1;
      }

      const botNorm225 = (pointsSum / evaluatedCount) * 45;
      const botP5AccPct = (botP5Count / evaluatedCount) * 100;
      const tripleActionGapPct = ((p5TripleCount - p4TripleCount) / pairCount) * 100;
      const ratio54 = len5Sum / len4Sum;

      expect(dashHits, `${topic}: em/en dashes found`).toEqual([]);
      expect(botNorm225, `${topic}: Bot/225 must be < 160`).toBeLessThan(160);
      expect(botP5AccPct, `${topic}: BotP5% must be <= 35%`).toBeLessThanOrEqual(35);
      expect(tripleActionGapPct, `${topic}: TrpGap% must be <= 20%`).toBeLessThanOrEqual(20);
      expect(ratio54, `${topic}: 5/4Rat must be <= 1.20`).toBeLessThanOrEqual(1.2);
    }
  });
});
