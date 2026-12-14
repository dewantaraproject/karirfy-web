import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  evaluateMencongakSession,
  generateMencongakBatch,
  generateMencongakItem,
  getMencongakProgressKey,
  loadMencongakProgress,
  MENCONGAK_LEVELS,
  MENCONGAK_OPERATIONS,
  MENCONGAK_OPERATION_GUIDES,
  MENCONGAK_STORAGE_KEY,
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
  it("provides 6 operations, 3 levels, beginner cheat guides, and exact integer answers across 900+ items", () => {
    expect(MENCONGAK_OPERATIONS).toHaveLength(6);
    expect(MENCONGAK_LEVELS).toHaveLength(3);

    for (const op of MENCONGAK_OPERATIONS) {
      const guides = MENCONGAK_OPERATION_GUIDES[op.key];
      expect(guides.length, `Missing guides for ${op.key}`).toBeGreaterThanOrEqual(2);
      for (const rule of guides) {
        const text = `${rule.title} ${rule.formula} ${rule.example} ${rule.tip}`;
        expect(text).not.toMatch(/[\u2013\u2014]/);
      }
    }

    const ops: MencongakOperation[] = [
      "perkalian",
      "pembagian",
      "kuadrat",
      "faktorial",
      "akar",
      "campuran",
    ];
    const levels: MencongakLevel[] = ["dasar", "menengah", "lanjut"];

    for (const op of ops) {
      for (const lvl of levels) {
        const batch = generateMencongakBatch({
          operation: op,
          level: lvl,
          count: 55,
          seed: `unit-${op}-${lvl}`,
        });
        expect(batch).toHaveLength(55);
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
          if (idx > 0) {
            expect(item.promptExpr).not.toBe(batch[idx - 1].promptExpr);
          }
        }
      }
    }
  });

  it("evaluates speed, mastery tier, mistakes, and cleans local mastery on logout", () => {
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

    const saved = saveMencongakSessionProgress(reflexEval);
    expect(saved.isNewBestRpm).toBe(true);
    expect(
      saved.progress[getMencongakProgressKey("kuadrat", "menengah")].masteryTier,
    ).toBe("refleks");
    expect(localStorage.getItem(MENCONGAK_STORAGE_KEY)).toBeTruthy();
    expect(KIPRAH_STORAGE_KEYS.mencongakProgress).toBe(MENCONGAK_STORAGE_KEY);

    clearAllLocalUserSessionData();
    expect(loadMencongakProgress()).toEqual({});
  });
});
