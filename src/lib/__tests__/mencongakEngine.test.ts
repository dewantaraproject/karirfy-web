import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  evaluateMencongakSession,
  generateDiagnosticBatch,
  generateMencongakBatch,
  generateMencongakItem,
  getMencongakProgressKey,
  loadMencongakProgress,
  loadMencongakWeakItems,
  MENCONGAK_ANCHOR_TABLES,
  MENCONGAK_BASE_OPERATIONS,
  MENCONGAK_LEVELS,
  MENCONGAK_OPERATIONS,
  MENCONGAK_OPERATION_GUIDES,
  MENCONGAK_STORAGE_KEY,
  MENCONGAK_WEAK_STORAGE_KEY,
  recordMencongakMistakes,
  resolveMencongakWeakItem,
  saveMencongakSessionProgress,
  type MencongakAnswerLog,
  type MencongakLevel,
  type MencongakOperation,
} from "../mencongakEngine";
import { clearAllLocalUserSessionData, KIPRAH_STORAGE_KEYS } from "../sessionCleanup";

function factorialInt(n: number): number {
  let acc = 1;
  for (let i = 2; i <= n; i += 1) acc *= i;
  return acc;
}

function evaluatePromptExpr(expr: string): number {
  const clean = expr.replace(/(\d)\.(\d{3})/g, "$1$2").trim();
  if (/^\d+\s*\u00d7\s*\d+$/.test(clean)) {
    const [a, b] = clean.split("\u00d7").map((s) => Number(s.trim()));
    return a * b;
  }
  if (/^\d+\s*\u00f7\s*\d+$/.test(clean)) {
    const [a, b] = clean.split("\u00f7").map((s) => Number(s.trim()));
    return a / b;
  }
  if (/^\d+\^2$/.test(clean)) {
    const n = Number(clean.replace("^2", ""));
    return n * n;
  }
  const mixedPct = clean.match(/^(\d+)\s+(\d+)\/(\d+)%\s*\u00d7\s*(\d+)$/);
  if (mixedPct) {
    const whole = Number(mixedPct[1]);
    const num = Number(mixedPct[2]);
    const den = Number(mixedPct[3]);
    const base = Number(mixedPct[4]);
    return ((whole * den + num) * base) / (den * 100);
  }
  const simplePct = clean.match(/^(\d+(?:,\d+)?)%\s*\u00d7\s*(\d+)$/);
  if (simplePct) {
    const rawPct = simplePct[1];
    const decLen = rawPct.includes(",") ? rawPct.split(",")[1].length : 0;
    const pctInt = Number(rawPct.replace(",", ""));
    const base = Number(simplePct[2]);
    return (pctInt * base) / (100 * 10 ** decLen);
  }
  const expChain = clean.match(/^(\d+)\^(\d+)\s*\u00d7\s*(\d+)\^(\d+)\s*\u00f7\s*(\d+)\^(\d+)$/);
  if (expChain) {
    return (
      (Number(expChain[1]) ** Number(expChain[2]) * Number(expChain[3]) ** Number(expChain[4])) /
      Number(expChain[5]) ** Number(expChain[6])
    );
  }
  const expDiv = clean.match(/^(\d+)\^(\d+)\s*\u00f7\s*(\d+)\^(\d+)$/);
  if (expDiv) {
    return Number(expDiv[1]) ** Number(expDiv[2]) / Number(expDiv[3]) ** Number(expDiv[4]);
  }
  const expNested = clean.match(/^\((\d+)\^(\d+)\)\^(\d+)$/);
  if (expNested) {
    return (Number(expNested[1]) ** Number(expNested[2])) ** Number(expNested[3]);
  }
  const expFrac = clean.match(/^(\d+)\^\((\d+)\/(\d+)\)$/);
  if (expFrac) {
    const base = Number(expFrac[1]);
    const p = Number(expFrac[2]);
    const q = Number(expFrac[3]);
    const root = Math.round(base ** (1 / q));
    return root ** p;
  }
  const powSimple = clean.match(/^(\d+)\^(\d+)$/);
  if (powSimple) {
    return Number(powSimple[1]) ** Number(powSimple[2]);
  }
  const algDist = clean.match(/^(\d+)\s*\u00d7\s*(\d+)\s*([+-])\s*(\d+)\s*\u00d7\s*(\d+)$/);
  if (algDist) {
    const left = Number(algDist[1]) * Number(algDist[2]);
    const right = Number(algDist[4]) * Number(algDist[5]);
    return algDist[3] === "+" ? left + right : left - right;
  }
  const algDiffSq = clean.match(/^(\d+)\^2\s*-\s*(\d+)\^2$/);
  if (algDiffSq) {
    const a = Number(algDiffSq[1]);
    const b = Number(algDiffSq[2]);
    return a * a - b * b;
  }
  const algDiffSqDiv = clean.match(/^\((\d+)\^2\s*-\s*(\d+)\^2\)\s*\u00f7\s*(\d+)$/);
  if (algDiffSqDiv) {
    const a = Number(algDiffSqDiv[1]);
    const b = Number(algDiffSqDiv[2]);
    return (a * a - b * b) / Number(algDiffSqDiv[3]);
  }
  const alg4ab = clean.match(/^\((\d+)\s*\+\s*(\d+)\)\^2\s*-\s*\((\d+)\s*-\s*(\d+)\)\^2$/);
  if (alg4ab) {
    const sumSq = (Number(alg4ab[1]) + Number(alg4ab[2])) ** 2;
    const diffSq = (Number(alg4ab[3]) - Number(alg4ab[4])) ** 2;
    return sumSq - diffSq;
  }
  if (/^\d+!$/.test(clean)) {
    return factorialInt(Number(clean.replace("!", "")));
  }
  const fDiv = clean.match(/^(\d+)!\s*\u00f7\s*(\d+)!$/);
  if (fDiv) {
    return factorialInt(Number(fDiv[1])) / factorialInt(Number(fDiv[2]));
  }
  const fPlusMinus = clean.match(/^(\d+)!\s*([+-])\s*(\d+)!$/);
  if (fPlusMinus) {
    const a = factorialInt(Number(fPlusMinus[1]));
    const b = factorialInt(Number(fPlusMinus[3]));
    return fPlusMinus[2] === "+" ? a + b : a - b;
  }
  const fCombo = clean.match(/^(\d+)!\s*\u00f7\s*\((\d+)!\s*\u00d7\s*(\d+)!\)$/);
  if (fCombo) {
    return (
      factorialInt(Number(fCombo[1])) /
      (factorialInt(Number(fCombo[2])) * factorialInt(Number(fCombo[3])))
    );
  }
  if (/^\u221a\d+$/.test(clean)) {
    return Math.round(Math.sqrt(Number(clean.slice(1))));
  }
  if (/^\u221b\d+$/.test(clean)) {
    return Math.round(Math.cbrt(Number(clean.slice(1))));
  }
  const rootSum = clean.match(/^\u221a(\d+)\s*([+-])\s*\u221a(\d+)$/);
  if (rootSum) {
    const a = Math.round(Math.sqrt(Number(rootSum[1])));
    const b = Math.round(Math.sqrt(Number(rootSum[3])));
    return rootSum[2] === "+" ? a + b : a - b;
  }
  throw new Error(`Unsupported Mencongak prompt expression: ${expr}`);
}

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.has(key) ? store.get(key)! : null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, String(value));
    },
  };
}

beforeEach(() => {
  if (typeof window === "undefined" || typeof localStorage === "undefined") {
    const mem = createMemoryStorage();
    vi.stubGlobal("localStorage", mem);
    vi.stubGlobal("window", { localStorage: mem });
  }
});

afterEach(() => {
  if (typeof localStorage !== "undefined") {
    localStorage.clear();
  }
  vi.unstubAllGlobals();
});

describe("Lab Mencongak pure engine & math integrity", () => {
  it("provides 9 operations, 3 levels, clean guides/anchors, and exact integer answers across 1,600+ items", () => {
    expect(MENCONGAK_OPERATIONS).toHaveLength(9);
    expect(MENCONGAK_LEVELS).toHaveLength(3);
    expect(MENCONGAK_ANCHOR_TABLES.cubes1to10).toHaveLength(10);
    expect(MENCONGAK_ANCHOR_TABLES.powersQuick.length).toBeGreaterThanOrEqual(14);
    expect(MENCONGAK_ANCHOR_TABLES.specialFractions.length).toBeGreaterThanOrEqual(16);

    for (const op of MENCONGAK_OPERATIONS) {
      expect(op.cardVariant).not.toBe("c-rose" as string);
      const guides = MENCONGAK_OPERATION_GUIDES[op.key];
      expect(guides.length, `Missing guides for ${op.key}`).toBeGreaterThanOrEqual(2);
      for (const rule of guides) {
        expect(rule.whyItWorks.trim().length, `Missing whyItWorks for ${rule.title}`).toBeGreaterThan(20);
        expect(rule.exampleProblem.trim().length).toBeGreaterThan(0);
        expect(rule.exampleAnswer.trim().length).toBeGreaterThan(0);
        expect(rule.steps.length, `Need >= 3 steps for ${rule.title}`).toBeGreaterThanOrEqual(3);
        expect(["digit-split", "flow-steps", "cancel-fraction", "ending-why"]).toContain(
          rule.visual.kind,
        );
        const stepsText = rule.steps.map((s) => `${s.detail} ${s.highlight ?? ""}`).join(" ");
        const text = `${rule.title} ${rule.whyItWorks} ${rule.formula} ${rule.example} ${rule.tip} ${rule.visual.caption} ${stepsText}`;
        expect(text).not.toMatch(/[\u2013\u2014]/);
        expect(text).not.toContain("akar(");
        expect(text).not.toContain("..15^2");
        expect(text).not.toContain("..10^3");
      }
    }

    const ops: MencongakOperation[] = [...MENCONGAK_BASE_OPERATIONS, "campuran"];
    const levels: MencongakLevel[] = ["dasar", "menengah", "lanjut"];

    for (const op of ops) {
      for (const lvl of levels) {
        const batch = generateMencongakBatch({
          operation: op,
          level: lvl,
          count: 60,
          seed: `unit-${op}-${lvl}`,
        });
        expect(batch).toHaveLength(60);
        for (let idx = 0; idx < batch.length; idx += 1) {
          const item = batch[idx];
          const expected = evaluatePromptExpr(item.promptExpr);
          expect(Number.isInteger(item.answer), `Non-integer answer on ${item.promptExpr}`).toBe(true);
          expect(item.answer).toBeGreaterThanOrEqual(1);
          expect(item.answer, `Mismatch on ${op}/${lvl}: ${item.promptExpr}`).toBe(expected);
          expect(item.trickTitle.trim().length).toBeGreaterThan(3);
          expect(item.trickSteps.length).toBeGreaterThanOrEqual(2);
          const allItemText = `${item.promptExpr} ${item.trickTitle} ${item.trickSteps.join(" ")}`;
          expect(allItemText).not.toMatch(/[\u2013\u2014]/);
          expect(allItemText).not.toContain("+ -");
          expect(allItemText).not.toContain("1! = 1! / 1");
          expect(allItemText).not.toContain("akar(");
          if (idx > 0) {
            expect(item.promptExpr).not.toBe(batch[idx - 1].promptExpr);
          }
        }
      }
    }
  });

  it("evaluates speed, diagnostic, weak-item bank, and cleans both storage keys on logout", () => {
    const diagBatch = generateDiagnosticBatch("diag-seed-1");
    expect(diagBatch).toHaveLength(16);
    for (const op of MENCONGAK_BASE_OPERATIONS) {
      expect(diagBatch.filter((item) => item.operation === op)).toHaveLength(2);
    }

    const fastItems = Array.from({ length: 6 }, (_, i) =>
      generateMencongakItem({
        operation: "kuadrat",
        level: "menengah",
        seed: `eval-fast-${i}`,
        id: `mc-f-${i}`,
      }),
    );

    const reflexLogs: MencongakAnswerLog[] = fastItems.map((item) => ({
      item,
      userAnswer: item.answer,
      correct: true,
      usedHint: false,
      skipped: false,
      timeMs: 3200,
    }));
    const reflexEval = evaluateMencongakSession({
      operation: "kuadrat",
      level: "menengah",
      mode: "sprint",
      logs: reflexLogs,
      durationSec: 20,
    });
    expect(reflexEval.accuracyPct).toBe(100);
    expect(reflexEval.masteryTier).toBe("refleks");
    expect(reflexEval.correctPerMinute).toBe(18);
    expect(reflexEval.maxStreak).toBe(6);
    expect(reflexEval.mistakes).toHaveLength(0);
    expect(reflexEval.weakestOperation).toBeNull();

    // Verify diagnostic weakestOperation detection + persistent weak bank lifecycle
    const diagLogs: MencongakAnswerLog[] = diagBatch.map((item) => {
      const failPersen = item.operation === "persen";
      return {
        item,
        userAnswer: failPersen ? item.answer + 1 : item.answer,
        correct: !failPersen,
        usedHint: false,
        skipped: false,
        timeMs: failPersen ? 9000 : 2500,
      };
    });
    const diagEval = evaluateMencongakSession({
      operation: "campuran",
      level: "menengah",
      mode: "latihan",
      logs: diagLogs,
      durationSec: 45,
    });
    expect(diagEval.weakestOperation).toBe("persen");

    recordMencongakMistakes(diagEval.mistakes);
    expect(loadMencongakWeakItems()).toHaveLength(2);
    resolveMencongakWeakItem(diagEval.mistakes[0].item.promptExpr);
    expect(loadMencongakWeakItems()).toHaveLength(1);
    expect(localStorage.getItem(MENCONGAK_WEAK_STORAGE_KEY)).toBeTruthy();

    const saved = saveMencongakSessionProgress(reflexEval);
    expect(saved.isNewBestRpm).toBe(true);
    expect(
      saved.progress[getMencongakProgressKey("kuadrat", "menengah")].masteryTier,
    ).toBe("refleks");
    expect(localStorage.getItem(MENCONGAK_STORAGE_KEY)).toBeTruthy();
    expect(KIPRAH_STORAGE_KEYS.mencongakProgress).toBe(MENCONGAK_STORAGE_KEY);
    expect(KIPRAH_STORAGE_KEYS.mencongakWeakBank).toBe(MENCONGAK_WEAK_STORAGE_KEY);

    clearAllLocalUserSessionData();
    expect(loadMencongakProgress()).toEqual({});
    expect(loadMencongakWeakItems()).toEqual([]);
  });
});
