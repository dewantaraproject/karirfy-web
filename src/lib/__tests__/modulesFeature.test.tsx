import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider, useKarirfyData } from "../../contexts/KarirfyDataContext";
import { EXERCISE_DOMAINS } from "../../data/curriculum";
import {
  LEARNING_MODULE_COUNT,
  LEARNING_MODULE_PHASES,
  LEARNING_MODULES_META,
  loadAllLearningModules,
  loadLearningModuleById,
} from "../../data/modules";
import {
  loadModuleProgress,
  markModuleCompleted,
  mergeModuleProgressStates,
  MODULE_PROGRESS_EVENT,
  MODULE_PROGRESS_STORAGE_KEY,
  recordModuleQuizScore,
  saveModuleProgress,
  setModuleLastViewed,
  setModuleReaderFontSize,
  toggleModuleBookmark,
  toggleModuleCompleted,
  type ModuleProgressState,
} from "../moduleProgressService";
import {
  findPrimaryModuleForMistake,
  findRecommendedModulesForTopic,
} from "../moduleRemediation";
import {
  EMPTY_PREPARATION,
  loadPreparation,
  savePreparation,
  type PreparationState,
} from "../studyPreparation";
import {
  mergePreparationStates,
  pullStudyVault,
  pushStudyVault,
  setStudyVaultOwner,
  VAULT_DIRTY_EVENT,
  VAULT_PULLED_EVENT,
} from "../studyVaultSyncService";
import { supabase } from "../supabase";
import { loadSavedQuestions } from "../mistakeBankService";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import {
  FormulaDisplay,
  ModuleRichMarkdown,
  renderInlineMarkdown,
} from "../../components/modules/ModuleRichMarkdown";
import { ModuleDiagramFrame } from "../../components/modules/ModuleDiagramFrame";
import { ModuleDrillArena } from "../../components/modules/ModuleDrillArena";
import { ModulesCatalogView } from "../../components/modules/ModulesCatalogView";
import { ModuleReaderModal } from "../../components/modules/ModuleReaderModal";
import { PHASE7_MODULES } from "../../data/modules/phase7SkdTwk";
import { PHASE8_FIGURAL_MODULES } from "../../data/modules/phase8SkdTiuFigural";
import { PHASE8_VERBAL_NUM_MODULES } from "../../data/modules/phase8SkdTiuVerbalNum";
import { PHASE9_MODULES } from "../../data/modules/phase9SkdTkp";
import { Sidebar } from "../../components/layout/Sidebar";
import { WebQuizResults } from "../../components/quiz/WebQuizResults";
import type { ModuleDiagramKind } from "../../types/modules";
import type { QuizResultPayload } from "../../types";

const EXPECTED_MODULE_IDS = [
  "mod-01-operasi-hitung",
  "mod-02-pecahan-desimal",
  "mod-03-persentase-diskon",
  "mod-04-pangkat-akar",
  "mod-05-perbandingan",
  "mod-06-jarak-kecepatan-waktu",
  "mod-07-laju-kerja-pipa",
  "mod-08-statistika-rata-rata",
  "mod-09-aljabar-linear",
  "mod-10-deret-pola",
  "mod-11-perbandingan-xy",
  "mod-12-peluang-kombinatorika",
  "mod-13-silogisme-kuantor",
  "mod-14-logika-proposisi",
  "mod-15-penalaran-analitis",
  "mod-16-figural-spasial",
  "mod-17-pancasila-nasionalisme",
  "mod-18-uud-ketatanegaraan",
  "mod-19-integritas-antikorupsi",
  "mod-20-bahasa-eyd-wacana",
  "mod-21-tkp-pelayanan-jejaring",
  "mod-22-tkp-tik-antiradikalisme",
  "mod-23-bumn-akhlak",
  "mod-24-strategi-cat-pacing",
  "mod-25-skd-twk-nasionalisme",
  "mod-26-skd-twk-integritas",
  "mod-27-skd-twk-konsensus",
  "mod-28-skd-twk-belanegara",
  "mod-29-skd-twk-bahasa",
  "mod-30-skd-tiu-silogisme",
  "mod-31-skd-tiu-induktif-argumen",
  "mod-32-skd-tiu-analitis-urutan-jadwal",
  "mod-33-skd-tiu-analitis-bundar-kategori",
  "mod-34-skd-tiu-berhitung-setara",
  "mod-35-skd-tiu-deret-angka",
  "mod-36-skd-tiu-matriks-tabel-angka",
  "mod-37-skd-tiu-perbandingan-kuantitatif",
  "mod-38-skd-tiu-kecukupan-data",
  "mod-39-skd-tiu-soal-cerita-tabel-optimal",
  "mod-40-skd-tiu-figural-matriks",
  "mod-41-skd-tiu-figural-serial",
  "mod-42-skd-tiu-figural-analogi",
  "mod-37-skd-tkp-pelayanan",
  "mod-38-skd-tkp-jejaring",
  "mod-39-skd-tkp-sosbud",
  "mod-40-skd-tkp-profesionalisme",
  "mod-41-skd-tkp-tik",
  "mod-42-skd-tkp-antiradikalisme",
] as const;

const FOUNDATION_DIAGRAM_KINDS: ModuleDiagramKind[] = [
  "order-of-ops",
  "fraction-bar",
  "percent-chain",
  "exponent-rules",
  "ratio-scale",
  "jkw-triangle",
  "work-rate-bar",
  "weighted-mean",
  "balance-scale",
  "number-series",
  "xy-compare",
  "prob-tree",
  "venn-syllogism",
  "logic-implication",
  "circular-seating",
  "spatial-cube-rot",
  "pancasila-pillars",
  "uud-hierarchy",
  "integrity-decision",
  "eyd-sentence-xray",
  "tkp-score-ladder",
  "tkp-digital-shield",
  "akhlak-hex",
  "cat-pacing-timeline",
];

const SKD_WALKTHROUGH_DIAGRAM_KINDS: ModuleDiagramKind[] = [
  "figural-matrix-3x3",
  "figural-serial-analogy",
  "numeric-matrix-3x3",
  "inductive-pattern-map",
  "quantitative-3var-scale",
  "tkp-dilemma-matrix",
  "argument-strength-map",
  "data-sufficiency-tree",
  "table-optimization-grid",
];

const ALL_DIAGRAM_KINDS: ModuleDiagramKind[] = [
  ...FOUNDATION_DIAGRAM_KINDS,
  ...SKD_WALKTHROUGH_DIAGRAM_KINDS,
];

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
});

const activeUnmounts: Array<() => void> = [];

afterEach(() => {
  while (activeUnmounts.length > 0) {
    const unmount = activeUnmounts.pop();
    unmount?.();
  }
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

function mountUi(ui: React.ReactElement, withProviders = false) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  let unmounted = false;
  const unmount = () => {
    if (unmounted) return;
    unmounted = true;
    act(() => root.unmount());
    container.remove();
  };
  activeUnmounts.push(unmount);
  act(() => {
    root.render(
      withProviders ? (
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>{ui}</KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>
      ) : (
        ui
      ),
    );
  });
  return {
    container,
    rerender: (nextUi: React.ReactElement) => {
      act(() => {
        root.render(
          withProviders ? (
            <ThemeProvider>
              <AuthProvider>
                <KarirfyDataProvider>{nextUi}</KarirfyDataProvider>
              </AuthProvider>
            </ThemeProvider>
          ) : (
            nextUi
          ),
        );
      });
    },
    unmount,
  };
}

function clickElement(el: Element | null | undefined) {
  expect(el).toBeTruthy();
  act(() => {
    el!.dispatchEvent(new MouseEvent("click", { bubbles: true, cancelable: true }));
  });
}

function setInputValue(input: HTMLInputElement, value: string) {
  const setter = Object.getOwnPropertyDescriptor(
    window.HTMLInputElement.prototype,
    "value",
  )?.set;
  act(() => {
    setter?.call(input, value);
    input.dispatchEvent(new Event("input", { bubbles: true }));
    input.dispatchEvent(new Event("change", { bubbles: true }));
  });
}

async function waitForCondition(check: () => boolean, maxAttempts = 40) {
  for (let i = 0; i < maxAttempts; i += 1) {
    if (check()) return;
    await act(async () => {
      await new Promise((resolve) => setTimeout(resolve, 15));
    });
  }
  expect(check()).toBe(true);
}

function collectStrings(value: unknown, bucket: string[] = []): string[] {
  if (typeof value === "string") {
    bucket.push(value);
  } else if (Array.isArray(value)) {
    for (const item of value) collectStrings(item, bucket);
  } else if (value && typeof value === "object") {
    for (const entry of Object.values(value)) collectStrings(entry, bucket);
  }
  return bucket;
}

describe("Modul Belajar data integrity across all 48 modules", () => {
  it("aligns all 9 phases, 48 metadata entries, lazy loaders, 33 diagrams, MCQs, c-sapphire TIU tone, and EXERCISE_DOMAINS with zero em/en dashes", async () => {
    expect(LEARNING_MODULE_COUNT).toBe(48);
    expect(LEARNING_MODULE_PHASES).toHaveLength(9);
    expect(LEARNING_MODULES_META).toHaveLength(48);
    expect(LEARNING_MODULES_META.map((m) => m.id)).toEqual([...EXPECTED_MODULE_IDS]);

    expect(LEARNING_MODULE_PHASES.find((p) => p.phaseNumber === 4)?.tone).toBe("c-sapphire");
    expect(LEARNING_MODULE_PHASES.find((p) => p.phaseNumber === 8)?.tone).toBe("c-sapphire");

    // Zero forbidden em dashes (U+2014) or en dashes (U+2013) in phase & metadata registry
    for (const str of [
      ...collectStrings(LEARNING_MODULE_PHASES),
      ...collectStrings(LEARNING_MODULES_META),
    ]) {
      expect(str.includes("\u2014"), `Em dash found in registry: ${str.slice(0, 80)}`).toBe(false);
      expect(str.includes("\u2013"), `En dash found in registry: ${str.slice(0, 80)}`).toBe(false);
    }

    const validExerciseTypes = new Set(
      EXERCISE_DOMAINS.flatMap((domain) => domain.topics.map((t) => t.type)),
    );

    const phaseModuleIds = LEARNING_MODULE_PHASES.flatMap((p) => p.moduleIds);
    expect(phaseModuleIds).toEqual([...EXPECTED_MODULE_IDS]);
    for (const phase of LEARNING_MODULE_PHASES) {
      if (phase.phaseNumber <= 6) {
        expect(phase.moduleIds).toHaveLength(4);
      } else {
        expect(phase.moduleIds.length).toBeGreaterThanOrEqual(5);
      }
      expect(validExerciseTypes.has(phase.linkedExerciseType)).toBe(true);
    }

    const allModules = await loadAllLearningModules();
    expect(allModules).toHaveLength(48);
    expect(allModules.map((m) => m.id)).toEqual([...EXPECTED_MODULE_IDS]);

    const seenDiagramKinds = new Set<ModuleDiagramKind>();
    const globalOptionCounts = [0, 0, 0, 0];
    const phaseOptionCounts: Record<number, number[]> = {};

    for (let idx = 0; idx < allModules.length; idx += 1) {
      const mod = allModules[idx];
      const meta = LEARNING_MODULES_META[idx];

      // Core metadata alignment between index and lazy phase module
      expect(mod.id).toBe(meta.id);
      expect(mod.moduleNumber).toBe(meta.moduleNumber);
      expect(mod.phaseNumber).toBe(meta.phaseNumber);
      expect(mod.phaseName).toBe(meta.phaseName);
      expect(mod.tone).toBe(meta.tone);
      expect(mod.title).toBe(meta.title);
      expect(mod.levelBadge).toBe(meta.levelBadge);
      expect(mod.estimatedMinutes).toBe(meta.estimatedMinutes);
      expect(mod.linkedExerciseType).toBe(meta.linkedExerciseType);
      if (mod.phaseNumber >= 5) {
        expect(mod.subtitle).toBe(meta.subtitle);
        expect(mod.tags, `Tags mismatch between index.ts and module on ${mod.id}`).toEqual(meta.tags);
      }

      // Exercise domain linkage
      expect(
        validExerciseTypes.has(mod.linkedExerciseType),
        `Invalid linkedExerciseType "${mod.linkedExerciseType}" on ${mod.id}`,
      ).toBe(true);

      // Lazy load by ID matches
      const byId = await loadLearningModuleById(mod.id);
      expect(byId?.id).toBe(mod.id);

      // Pedagogical structure
      expect(mod.mentalModelIntro.trim().length).toBeGreaterThan(80);
      expect(mod.goldenRules.length).toBeGreaterThanOrEqual(3);
      if (mod.phaseNumber === 8) {
        // TIU (Fase 8) mengikuti kerangka runtut: kamus, jenis soal, metode, contoh, rangkuman.
        expect(mod.sections.length).toBeGreaterThanOrEqual(6);
        expect(mod.sections.map((s) => s.stepNumber)).toEqual(
          mod.sections.map((_, i) => String(i + 1).padStart(2, "0")),
        );
      } else {
        expect(mod.sections).toHaveLength(4);
        expect(mod.sections.map((s) => s.stepNumber)).toEqual(["01", "02", "03", "04"]);
      }

      let totalExamples = 0;
      for (const sec of mod.sections) {
        expect(sec.title.trim().length).toBeGreaterThan(3);
        expect(sec.explanation.trim().length).toBeGreaterThan(40);
        if (mod.phaseNumber !== 8 || sec.formula) {
          expect(sec.formula?.includes("|")).toBe(true);
        }
        totalExamples += sec.examples?.length ?? 0;
        if (sec.diagram) {
          seenDiagramKinds.add(sec.diagram.kind);
        }
      }
      expect(totalExamples, `Too few worked examples on ${mod.id}`).toBeGreaterThanOrEqual(4);

      expect(mod.strategyLadder.basic.trim().length).toBeGreaterThan(20);
      expect(mod.strategyLadder.standard.trim().length).toBeGreaterThan(20);
      expect(mod.strategyLadder.shortcut.trim().length).toBeGreaterThan(20);
      expect(mod.strategyLadder.analysis.trim().length).toBeGreaterThan(20);
      expect(mod.decisionTree.length).toBeGreaterThanOrEqual(2);
      expect(mod.examBridge.cpnsApplication.trim().length).toBeGreaterThan(20);
      expect(mod.examBridge.bumnApplication.trim().length).toBeGreaterThan(20);
      expect(mod.examBridge.lpdpScoringImpact.trim().length).toBeGreaterThan(20);

      // MCQs: 5 each, 4 unique options, verbatim correctAnswer, balanced distribution
      expect(mod.questions, `Expected 5 MCQs on ${mod.id}`).toHaveLength(5);
      const qIds = new Set<string>();
      const modOptCounts = [0, 0, 0, 0];
      const modOptIndices: number[] = [];
      for (const q of mod.questions) {
        expect(qIds.has(q.id)).toBe(false);
        qIds.add(q.id);
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size, `Duplicate options in ${q.id}`).toBe(4);
        expect(
          q.options.includes(q.correctAnswer),
          `correctAnswer "${q.correctAnswer}" missing in options of ${q.id}`,
        ).toBe(true);
        const ansIdx = q.options.indexOf(q.correctAnswer);
        globalOptionCounts[ansIdx] += 1;
        modOptCounts[ansIdx] += 1;
        modOptIndices.push(ansIdx);
        phaseOptionCounts[mod.phaseNumber] ??= [0, 0, 0, 0];
        phaseOptionCounts[mod.phaseNumber][ansIdx] += 1;
        expect(q.explanation.trim().length).toBeGreaterThan(20);
      }
      expect(
        modOptCounts.filter((c) => c > 0).length,
        `Too little answer key variety in ${mod.id}`,
      ).toBeGreaterThanOrEqual(3);
      expect(Math.max(...modOptCounts), `Skewed option count in ${mod.id}`).toBeLessThanOrEqual(2);
      for (let qPos = 1; qPos < modOptIndices.length; qPos += 1) {
        expect(
          modOptIndices[qPos],
          `Adjacent identical answer key in ${mod.id}`,
        ).not.toBe(modOptIndices[qPos - 1]);
      }

      // Error spotting tasks: 2 each
      expect(mod.errorSpottingTasks, `Expected 2 errorSpottingTasks on ${mod.id}`).toHaveLength(2);
      for (const errTask of mod.errorSpottingTasks) {
        expect(errTask.flawedWork.trim().length).toBeGreaterThan(5);
        expect(errTask.correctedWork.trim().length).toBeGreaterThan(5);
        expect(errTask.reason.trim().length).toBeGreaterThan(10);
      }

      // Zero forbidden em dashes (U+2014) and en dashes (U+2013) anywhere in module copy
      const allStrings = collectStrings(mod);
      for (const str of allStrings) {
        expect(str.includes("\u2014"), `Em dash found in ${mod.id}: ${str.slice(0, 80)}`).toBe(
          false,
        );
        expect(str.includes("\u2013"), `En dash found in ${mod.id}: ${str.slice(0, 80)}`).toBe(
          false,
        );
      }
    }

    // All 33 interactive diagram kinds (24 foundation + 9 SKD walkthrough) are actively used across 48 modules
    for (const kind of ALL_DIAGRAM_KINDS) {
      expect(seenDiagramKinds.has(kind), `Unused diagram kind: ${kind}`).toBe(true);
    }

    // Balanced global (20%-30% per option A-D) & per-phase option distribution
    for (const c of globalOptionCounts) {
      expect(c).toBeGreaterThanOrEqual(48);
      expect(c).toBeLessThanOrEqual(72);
    }
    for (const [phaseNum, counts] of Object.entries(phaseOptionCounts)) {
      const totalInPhase = counts.reduce((sum, n) => sum + n, 0);
      for (const c of counts) {
        expect(c / totalInPhase, `Phase ${phaseNum} option skew: ${counts.join("/")}`).toBeLessThanOrEqual(0.36);
      }
    }

    // Invalid ID returns null cleanly
    expect(await loadLearningModuleById("mod-99-tidak-ada")).toBeNull();
  });
});

describe("ModuleProgressService persistence", () => {
  it("handles toggle, idempotent mark complete, best score max/clamping, last viewed, and font size", () => {
    const initial = loadModuleProgress();
    expect(initial).toEqual({
      completedModuleIds: [],
      bookmarkedModuleIds: [],
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
    });

    const afterToggleOn = toggleModuleCompleted("mod-01-operasi-hitung");
    expect(afterToggleOn.completedModuleIds).toEqual(["mod-01-operasi-hitung"]);

    const afterToggleOff = toggleModuleCompleted("mod-01-operasi-hitung");
    expect(afterToggleOff.completedModuleIds).toEqual([]);

    const afterMark1 = markModuleCompleted("mod-02-pecahan-desimal");
    const afterMark2 = markModuleCompleted("mod-02-pecahan-desimal");
    expect(afterMark1.completedModuleIds).toEqual(["mod-02-pecahan-desimal"]);
    expect(afterMark2.completedModuleIds).toEqual(["mod-02-pecahan-desimal"]);

    recordModuleQuizScore("mod-02-pecahan-desimal", 80);
    const afterLowerScore = recordModuleQuizScore("mod-02-pecahan-desimal", 40);
    expect(afterLowerScore.bestScores["mod-02-pecahan-desimal"]).toBe(80);
    const afterClampedScore = recordModuleQuizScore("mod-02-pecahan-desimal", 135);
    expect(afterClampedScore.bestScores["mod-02-pecahan-desimal"]).toBe(100);

    setModuleLastViewed("mod-05-perbandingan");
    setModuleReaderFontSize("lg");

    const raw = localStorage.getItem(MODULE_PROGRESS_STORAGE_KEY);
    expect(raw).toBeTruthy();
    const reloaded = loadModuleProgress();
    expect(reloaded.lastViewedModuleId).toBe("mod-05-perbandingan");
    expect(reloaded.readerFontSize).toBe("lg");
    expect(reloaded.completedModuleIds).toEqual(["mod-02-pecahan-desimal"]);
    expect(reloaded.bestScores["mod-02-pecahan-desimal"]).toBe(100);
    expect(reloaded.completedMeta?.["mod-01-operasi-hitung"]?.done).toBe(false);
    expect(reloaded.completedMeta?.["mod-02-pecahan-desimal"]?.done).toBe(true);
    expect(reloaded.updatedAt).toBeTruthy();
  });

  it("merges module progress across devices with LWW unmark, max bestScores, and newer metadata", () => {
    const local: ModuleProgressState = {
      completedModuleIds: ["mod-01-operasi-hitung", "mod-03-persentase-diskon"],
      completedMeta: {
        "mod-01-operasi-hitung": { done: true, updatedAt: "2026-12-01T08:00:00.000Z" },
        "mod-03-persentase-diskon": { done: true, updatedAt: "2026-12-01T08:30:00.000Z" },
      },
      lastViewedModuleId: "mod-03-persentase-diskon",
      bestScores: {
        "mod-01-operasi-hitung": 80,
        "mod-03-persentase-diskon": 60,
      },
      readerFontSize: "md",
      updatedAt: "2026-12-01T08:30:00.000Z",
    };

    const remote: ModuleProgressState = {
      completedModuleIds: ["mod-02-pecahan-desimal"],
      completedMeta: {
        "mod-01-operasi-hitung": { done: false, updatedAt: "2026-12-01T09:00:00.000Z" },
        "mod-02-pecahan-desimal": { done: true, updatedAt: "2026-12-01T09:05:00.000Z" },
      },
      lastViewedModuleId: "mod-02-pecahan-desimal",
      bestScores: {
        "mod-01-operasi-hitung": 60,
        "mod-02-pecahan-desimal": 100,
        "mod-03-persentase-diskon": 95,
      },
      readerFontSize: "lg",
      updatedAt: "2026-12-01T09:05:00.000Z",
    };

    const merged = mergeModuleProgressStates(local, remote);
    // Remote newer unmark overrides local done on mod-01, while mod-02 & mod-03 merge cleanly
    expect(merged.completedModuleIds).toEqual([
      "mod-02-pecahan-desimal",
      "mod-03-persentase-diskon",
    ]);
    expect(merged.completedMeta?.["mod-01-operasi-hitung"]).toEqual({
      done: false,
      updatedAt: "2026-12-01T09:00:00.000Z",
    });
    expect(merged.completedMeta?.["mod-02-pecahan-desimal"]?.done).toBe(true);
    expect(merged.completedMeta?.["mod-03-persentase-diskon"]?.done).toBe(true);
    // Per-module max bestScores never downgrades a higher score
    expect(merged.bestScores).toEqual({
      "mod-01-operasi-hitung": 80,
      "mod-02-pecahan-desimal": 100,
      "mod-03-persentase-diskon": 95,
    });
    // Newer remote lastViewedModuleId, readerFontSize, and updatedAt win
    expect(merged.lastViewedModuleId).toBe("mod-02-pecahan-desimal");
    expect(merged.readerFontSize).toBe("lg");
    expect(merged.updatedAt).toBe("2026-12-01T09:05:00.000Z");

    // Never overwrite a non-null lastViewedModuleId with null from a newer remote state
    const newerWithNullView = mergeModuleProgressStates(merged, {
      ...merged,
      lastViewedModuleId: null,
      readerFontSize: "sm",
      updatedAt: "2026-12-01T10:00:00.000Z",
    });
    expect(newerWithNullView.lastViewedModuleId).toBe("mod-02-pecahan-desimal");
    expect(newerWithNullView.readerFontSize).toBe("sm");
    expect(newerWithNullView.updatedAt).toBe("2026-12-01T10:00:00.000Z");

    // Legacy completedModuleIds fallback when one or neither side has completedMeta
    const legacyUnion = mergeModuleProgressStates(
      {
        completedModuleIds: ["mod-04-pangkat-akar"],
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
      },
      {
        completedModuleIds: ["mod-05-perbandingan"],
        lastViewedModuleId: "mod-05-perbandingan",
        bestScores: {},
        readerFontSize: "md",
      },
    );
    expect(legacyUnion.completedModuleIds).toEqual([
      "mod-04-pangkat-akar",
      "mod-05-perbandingan",
    ]);
    expect(legacyUnion.lastViewedModuleId).toBe("mod-05-perbandingan");

    // Newer legacy state updatedAt overrides older done=false meta when present in legacy completedModuleIds
    const newerLegacyWins = mergeModuleProgressStates(
      {
        completedModuleIds: [],
        completedMeta: {
          "mod-06-jarak-kecepatan-waktu": { done: false, updatedAt: "2026-12-01T07:00:00.000Z" },
        },
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
        updatedAt: "2026-12-01T07:00:00.000Z",
      },
      {
        completedModuleIds: ["mod-06-jarak-kecepatan-waktu"],
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
        updatedAt: "2026-12-01T08:00:00.000Z",
      },
    );
    expect(newerLegacyWins.completedModuleIds).toEqual(["mod-06-jarak-kecepatan-waktu"]);
  });

  it("emits karirfy:vault-dirty on non-silent saveModuleProgress and skips it when silent", () => {
    const onVaultDirty = vi.fn();
    const onProgressUpdated = vi.fn();
    window.addEventListener(VAULT_DIRTY_EVENT, onVaultDirty);
    window.addEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);

    try {
      saveModuleProgress({
        completedModuleIds: ["mod-01-operasi-hitung"],
        lastViewedModuleId: "mod-01-operasi-hitung",
        bestScores: { "mod-01-operasi-hitung": 80 },
        readerFontSize: "md",
      });
      expect(onProgressUpdated).toHaveBeenCalledTimes(1);
      expect(onVaultDirty).toHaveBeenCalledTimes(1);
      expect(loadModuleProgress().updatedAt).toBeTruthy();

      saveModuleProgress(
        {
          completedModuleIds: ["mod-01-operasi-hitung", "mod-02-pecahan-desimal"],
          lastViewedModuleId: "mod-02-pecahan-desimal",
          bestScores: { "mod-01-operasi-hitung": 80 },
          readerFontSize: "lg",
          updatedAt: "2026-12-01T11:00:00.000Z",
        },
        { silent: true },
      );
      expect(onProgressUpdated).toHaveBeenCalledTimes(2);
      expect(onVaultDirty).toHaveBeenCalledTimes(1);
      expect(loadModuleProgress().updatedAt).toBe("2026-12-01T11:00:00.000Z");
    } finally {
      window.removeEventListener(VAULT_DIRTY_EVENT, onVaultDirty);
      window.removeEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);
    }
  });

  it("preserves and merges moduleProgress inside Study Preparation state", () => {
    const localPrep: PreparationState = {
      ...EMPTY_PREPARATION,
      moduleProgress: {
        completedModuleIds: ["mod-01-operasi-hitung"],
        completedMeta: {
          "mod-01-operasi-hitung": { done: true, updatedAt: "2026-12-01T08:00:00.000Z" },
        },
        lastViewedModuleId: "mod-01-operasi-hitung",
        bestScores: { "mod-01-operasi-hitung": 80 },
        readerFontSize: "md",
        updatedAt: "2026-12-01T08:00:00.000Z",
      },
    };
    savePreparation(localPrep);
    expect(loadPreparation().moduleProgress).toEqual(localPrep.moduleProgress);

    const remotePrep: Partial<PreparationState> = {
      plans: {},
      skills: {},
      targets: {},
      stage: {},
      moduleProgress: {
        completedModuleIds: ["mod-17-pancasila-nasionalisme"],
        completedMeta: {
          "mod-17-pancasila-nasionalisme": { done: true, updatedAt: "2026-12-01T09:30:00.000Z" },
        },
        lastViewedModuleId: "mod-17-pancasila-nasionalisme",
        bestScores: { "mod-01-operasi-hitung": 100, "mod-17-pancasila-nasionalisme": 80 },
        readerFontSize: "lg",
        updatedAt: "2026-12-01T09:30:00.000Z",
      },
    };

    const mergedPrep = mergePreparationStates(localPrep, remotePrep);
    expect(mergedPrep.moduleProgress?.completedModuleIds).toEqual([
      "mod-01-operasi-hitung",
      "mod-17-pancasila-nasionalisme",
    ]);
    expect(mergedPrep.moduleProgress?.bestScores).toEqual({
      "mod-01-operasi-hitung": 100,
      "mod-17-pancasila-nasionalisme": 80,
    });
    expect(mergedPrep.moduleProgress?.lastViewedModuleId).toBe("mod-17-pancasila-nasionalisme");
    expect(mergedPrep.moduleProgress?.readerFontSize).toBe("lg");

    // Remote-only moduleProgress is preserved when local preparation has none yet
    const remoteOnlyMerged = mergePreparationStates(EMPTY_PREPARATION, remotePrep);
    expect(remoteOnlyMerged.moduleProgress?.completedModuleIds).toEqual([
      "mod-17-pancasila-nasionalisme",
    ]);
    expect(remoteOnlyMerged.moduleProgress?.readerFontSize).toBe("lg");
  });

  it("embeds moduleProgress in pushStudyVault and silently merges cloud moduleProgress in pullStudyVault", async () => {
    const userId = "user-vault-mod-test";
    setStudyVaultOwner(userId);
    const capturedUpsertPayloads: Array<Record<string, unknown>> = [];
    const remoteRow = {
      user_id: userId,
      cv_collection: null,
      cv_updated_at: null,
      study_preparation: {
        ...EMPTY_PREPARATION,
        moduleProgress: {
          completedModuleIds: ["mod-02-pecahan-desimal"],
          completedMeta: {
            "mod-01-operasi-hitung": { done: false, updatedAt: "2099-01-01T12:00:00.000Z" },
            "mod-02-pecahan-desimal": { done: true, updatedAt: "2099-01-01T12:00:00.000Z" },
          },
          bookmarkedModuleIds: ["mod-23-bumn-akhlak"],
          bookmarkedMeta: {
            "mod-01-operasi-hitung": { saved: false, updatedAt: "2099-01-01T12:00:00.000Z" },
            "mod-23-bumn-akhlak": { saved: true, updatedAt: "2099-01-01T12:00:00.000Z" },
          },
          lastViewedModuleId: "mod-02-pecahan-desimal",
          bestScores: { "mod-02-pecahan-desimal": 100 },
          readerFontSize: "lg" as const,
          updatedAt: "2099-01-01T12:00:00.000Z",
        },
      },
      preparation_updated_at: "2099-01-01T12:00:00.000Z",
      star_studio: null,
      star_updated_at: null,
      saved_questions: null,
      saved_questions_updated_at: null,
    };

    const fromSpy = vi.spyOn(supabase, "from").mockImplementation(
      () =>
        ({
          upsert: (payload: Record<string, unknown>) => {
            capturedUpsertPayloads.push(payload);
            return {
              abortSignal: () => Promise.resolve({ error: null }),
            };
          },
          select: () => ({
            eq: () => ({
              abortSignal: () => ({
                maybeSingle: () => Promise.resolve({ data: remoteRow, error: null }),
              }),
            }),
          }),
        }) as unknown as ReturnType<typeof supabase.from>,
    );

    const onDirty = vi.fn();
    const onPulled = vi.fn();
    const onProgressUpdated = vi.fn();

    try {
      markModuleCompleted("mod-01-operasi-hitung");
      toggleModuleBookmark("mod-01-operasi-hitung");
      recordModuleQuizScore("mod-01-operasi-hitung", 80);

      const pushed = await pushStudyVault(userId);
      expect(pushed).toBe(true);
      const pushedPrep = capturedUpsertPayloads[0]?.study_preparation as PreparationState | undefined;
      expect(pushedPrep?.moduleProgress?.completedModuleIds).toEqual(["mod-01-operasi-hitung"]);
      expect(pushedPrep?.moduleProgress?.bookmarkedModuleIds).toEqual(["mod-01-operasi-hitung"]);
      expect(pushedPrep?.moduleProgress?.bestScores["mod-01-operasi-hitung"]).toBe(80);

      window.addEventListener(VAULT_DIRTY_EVENT, onDirty);
      window.addEventListener(VAULT_PULLED_EVENT, onPulled);
      window.addEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);

      const pulled = await pullStudyVault(userId);
      expect(pulled).toBe(true);
      expect(onDirty).not.toHaveBeenCalled();
      expect(onPulled).toHaveBeenCalledTimes(1);
      expect(onProgressUpdated).toHaveBeenCalledTimes(1);

      const mergedLocal = loadModuleProgress();
      expect(mergedLocal.completedModuleIds).toEqual(["mod-02-pecahan-desimal"]);
      expect(mergedLocal.bookmarkedModuleIds).toEqual(["mod-23-bumn-akhlak"]);
      expect(mergedLocal.bestScores).toEqual({
        "mod-01-operasi-hitung": 80,
        "mod-02-pecahan-desimal": 100,
      });
      expect(mergedLocal.lastViewedModuleId).toBe("mod-02-pecahan-desimal");
      expect(mergedLocal.readerFontSize).toBe("lg");
    } finally {
      window.removeEventListener(VAULT_DIRTY_EVENT, onDirty);
      window.removeEventListener(VAULT_PULLED_EVENT, onPulled);
      window.removeEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);
      fromSpy.mockRestore();
      setStudyVaultOwner(null);
    }
  });

  it("toggles module bookmarks, emits vault-dirty, and merges bookmarkedMeta with per-module LWW", async () => {
    const onVaultDirty = vi.fn();
    const onProgressUpdated = vi.fn();
    window.addEventListener(VAULT_DIRTY_EVENT, onVaultDirty);
    window.addEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);

    try {
      const saved = toggleModuleBookmark(" mod-06-jarak-kecepatan-waktu ");
      expect(saved.bookmarkedModuleIds).toEqual(["mod-06-jarak-kecepatan-waktu"]);
      expect(saved.bookmarkedMeta?.["mod-06-jarak-kecepatan-waktu"]?.saved).toBe(true);
      expect(saved.bookmarkedMeta?.["mod-06-jarak-kecepatan-waktu"]?.updatedAt).toBeTruthy();
      expect(onVaultDirty).toHaveBeenCalledTimes(1);
      expect(onProgressUpdated).toHaveBeenCalledTimes(1);

      const unsaved = toggleModuleBookmark("mod-06-jarak-kecepatan-waktu");
      expect(unsaved.bookmarkedModuleIds).toEqual([]);
      expect(unsaved.bookmarkedMeta?.["mod-06-jarak-kecepatan-waktu"]?.saved).toBe(false);
      expect(onVaultDirty).toHaveBeenCalledTimes(2);
      expect(loadModuleProgress().bookmarkedModuleIds).toEqual([]);
    } finally {
      window.removeEventListener(VAULT_DIRTY_EVENT, onVaultDirty);
      window.removeEventListener(MODULE_PROGRESS_EVENT, onProgressUpdated);
    }

    // Cross-device LWW merge for bookmarks
    const local: ModuleProgressState = {
      completedModuleIds: [],
      bookmarkedModuleIds: ["mod-03-persentase-diskon", "mod-06-jarak-kecepatan-waktu"],
      bookmarkedMeta: {
        "mod-03-persentase-diskon": { saved: true, updatedAt: "2026-12-01T08:00:00.000Z" },
        "mod-06-jarak-kecepatan-waktu": { saved: true, updatedAt: "2026-12-01T08:30:00.000Z" },
      },
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
      updatedAt: "2026-12-01T08:30:00.000Z",
    };

    const remote: ModuleProgressState = {
      completedModuleIds: [],
      bookmarkedModuleIds: ["mod-19-integritas-antikorupsi"],
      bookmarkedMeta: {
        "mod-03-persentase-diskon": { saved: false, updatedAt: "2026-12-01T09:15:00.000Z" },
        "mod-19-integritas-antikorupsi": { saved: true, updatedAt: "2026-12-01T09:20:00.000Z" },
      },
      lastViewedModuleId: null,
      bestScores: {},
      readerFontSize: "md",
      updatedAt: "2026-12-01T09:20:00.000Z",
    };

    const merged = mergeModuleProgressStates(local, remote);
    expect(merged.bookmarkedModuleIds).toEqual([
      "mod-06-jarak-kecepatan-waktu",
      "mod-19-integritas-antikorupsi",
    ]);
    expect(merged.bookmarkedMeta?.["mod-03-persentase-diskon"]).toEqual({
      saved: false,
      updatedAt: "2026-12-01T09:15:00.000Z",
    });
    expect(merged.bookmarkedMeta?.["mod-06-jarak-kecepatan-waktu"]?.saved).toBe(true);
    expect(merged.bookmarkedMeta?.["mod-19-integritas-antikorupsi"]?.saved).toBe(true);

    // Legacy fallback: newer remote state timestamp restores legacy bookmarkedModuleIds over older saved=false
    const legacyMerged = mergeModuleProgressStates(
      {
        completedModuleIds: [],
        bookmarkedModuleIds: [],
        bookmarkedMeta: {
          "mod-13-silogisme-kuantor": { saved: false, updatedAt: "2026-12-01T07:00:00.000Z" },
        },
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
        updatedAt: "2026-12-01T07:00:00.000Z",
      },
      {
        completedModuleIds: [],
        bookmarkedModuleIds: ["mod-13-silogisme-kuantor"],
        lastViewedModuleId: null,
        bestScores: {},
        readerFontSize: "md",
        updatedAt: "2026-12-01T08:00:00.000Z",
      },
    );
    expect(legacyMerged.bookmarkedModuleIds).toEqual(["mod-13-silogisme-kuantor"]);
  });
});

describe("moduleRemediation keyword & topic matching", () => {
  it("matches all key Indonesian math, logic, TWK, TKP, AKHLAK, and CAT cues accurately", () => {
    const cases: Array<{ topic: string; text?: string; expectedId: string }> = [
      { topic: "Quantitative Reasoning", text: "Hitung operasi KABATAKU dan sifat distributif", expectedId: "mod-01-operasi-hitung" },
      { topic: "Quantitative Reasoning", text: "Bandingkan pecahan 3/4 dan desimal 0,75 dengan kali silang", expectedId: "mod-02-pecahan-desimal" },
      { topic: "Quantitative Reasoning", text: "Barang diberi diskon 20% dan untung 15% serta bunga tunggal", expectedId: "mod-03-persentase-diskon" },
      { topic: "Quantitative Reasoning", text: "Sederhanakan bentuk pangkat eksponen dan akar kuadrat", expectedId: "mod-04-pangkat-akar" },
      { topic: "TIU Perbandingan Kuantitatif", text: "Perbandingan berbalik nilai dan skala peta 1:500.000", expectedId: "mod-05-perbandingan" },
      { topic: "TIU Perbandingan Kuantitatif", text: "Dua mobil berpapasan pada kecepatan 60 km/jam dan jarak 180 km", expectedId: "mod-06-jarak-kecepatan-waktu" },
      { topic: "TIU Perbandingan Kuantitatif", text: "Pipa pengisian debit air dan 6 pekerja menyelesaikan tugas bersama", expectedId: "mod-07-laju-kerja-pipa" },
      { topic: "Penalaran Analitis & Data", text: "Tentukan rata-rata gabungan, median, dan modus dari grafik batang", expectedId: "mod-08-statistika-rata-rata" },
      { topic: "Aljabar", text: "Selesaikan persamaan linear SPLDV untuk menentukan umur ayah", expectedId: "mod-09-aljabar-linear" },
      { topic: "Quantitative Reasoning", text: "Tentukan suku berikutnya pada deret angka pola Fibonacci", expectedId: "mod-10-deret-pola" },
      { topic: "TIU Perbandingan Kuantitatif", text: "Tentukan hubungan X vs Y pada soal kecukupan data", expectedId: "mod-11-perbandingan-xy" },
      { topic: "TIU Perbandingan Kuantitatif", text: "Hitung peluang kombinasi dan permutasi dari himpunan panitia", expectedId: "mod-12-peluang-kombinatorika" },
      { topic: "Logical Reasoning", text: "Semua dosen meneliti. Sebagian peneliti adalah penulis. Tarik kesimpulan silogisme kuantor", expectedId: "mod-13-silogisme-kuantor" },
      { topic: "Logical Reasoning", text: "Kontraposisi dan modus tollens dari implikasi jika hujan maka dingin", expectedId: "mod-14-logika-proposisi" },
      { topic: "Penalaran Analitis & Data", text: "Enam peserta duduk mengelilingi meja bundar sesuai urutan jadwal", expectedId: "mod-15-penalaran-analitis" },
      { topic: "TIU Figural Spasial", text: "Identifikasi jaring kubus yang diputar rotasi 90 derajat bukan cermin", expectedId: "mod-16-figural-spasial" },
      { topic: "National Foundation", text: "Contoh pengamalan Pancasila sila ke-5 dan sikap bela negara", expectedId: "mod-17-pancasila-nasionalisme" },
      { topic: "Government & Public Administration", text: "Hierarki peraturan UUD 1945 serta kewenangan MK, MA, DPR, dan MPR", expectedId: "mod-18-uud-ketatanegaraan" },
      { topic: "TWK Integritas", text: "ASN wajib melaporkan gratifikasi ke KPK untuk mencegah korupsi dan menjaga netralitas", expectedId: "mod-19-integritas-antikorupsi" },
      { topic: "Bahasa Indonesia", text: "Perbaiki kata baku sesuai EYD V agar kalimat efektif dan gagasan utama jelas", expectedId: "mod-20-bahasa-eyd-wacana" },
      { topic: "Work Personality", text: "Sikap pelayanan publik ramah, kepekaan sosial budaya, jejaring, dan profesionalisme", expectedId: "mod-21-tkp-pelayanan-jejaring" },
      { topic: "TKP Anti-Radikalisme", text: "Menangkal hoaks SARA di grup kerja, keamanan siber SPBE, UU PDP, dan TTE", expectedId: "mod-22-tkp-tik-antiradikalisme" },
      { topic: "Core Values AKHLAK", text: "Nilai Amanah, Kompeten, Harmonis, Loyal, Adaptif, dan Kolaboratif BUMN", expectedId: "mod-23-bumn-akhlak" },
      { topic: "Situational Judgement", text: "Strategi pacing manajemen waktu CAT agar lulus passing grade", expectedId: "mod-24-strategi-cat-pacing" },
    ];

    for (const c of cases) {
      const primary = findPrimaryModuleForMistake(c.topic, c.text);
      expect(primary?.id, `Mismatch for topic="${c.topic}" text="${c.text}"`).toBe(c.expectedId);
    }

    // Exact-word boundary safety: "kali silang" must not match "sila", "catatan" must not match "cat"
    expect(
      findPrimaryModuleForMistake("Quantitative Reasoning", "Gunakan kali silang pada pecahan ini")?.id,
    ).toBe("mod-02-pecahan-desimal");

    // Linked exercise fallback when no questionText is provided
    const fallbackMods = findRecommendedModulesForTopic("Core Values AKHLAK", undefined, 2);
    expect(fallbackMods[0]?.id).toBe("mod-23-bumn-akhlak");

    // Legacy alias "Analisis Visual" resolves cleanly
    const legacyVisual = findRecommendedModulesForTopic("Analisis Visual", undefined, 2);
    expect(legacyVisual.map((m) => m.id)).toContain("mod-08-statistika-rata-rata");

    // Unrelated topic returns empty array / null
    expect(findRecommendedModulesForTopic("Grammar & Structure", "Choose the right tense")).toEqual([]);
    expect(findPrimaryModuleForMistake("Grammar & Structure", "Choose the right tense")).toBeNull();
  });
});

describe("ModuleRichMarkdown & FormulaDisplay interactive matrix", () => {
  it("preserves fractions like 3/4 intact without IPA parsing, renders math chips, arrows, and GFM tables", () => {
    const mdText = [
      "### Pecahan Dasar",
      "Nilai 3/4 sama dengan 0,75 dan `1/2 + 1/4 = 3/4` -> selalu utuh.",
      "",
      "| Pecahan | Desimal |",
      "| --- | --- |",
      "| 3/4 | 0,75 |",
      "| 5/8 | 0,625 |",
    ].join("\n");

    const mounted = mountUi(<ModuleRichMarkdown text={mdText} />);
    const html = mounted.container.innerHTML;
    expect(html).not.toContain("ipa-pill");
    expect(mounted.container.textContent).toContain("3/4");
    expect(mounted.container.textContent).toContain("→");
    expect(mounted.container.querySelectorAll("code.math-chip").length).toBe(1);
    expect(mounted.container.querySelector("table.md-table")).not.toBeNull();
    expect(mounted.container.querySelectorAll("tbody tr")).toHaveLength(2);

    // Inline helper also preserves plain fractions
    const inlineHost = mountUi(<p>{renderInlineMarkdown("Bandingkan 3/4 dan 7/8 <-> `3/4 < 7/8`")}</p>);
    expect(inlineHost.container.textContent).toContain("3/4 dan 7/8 ↔ 3/4 < 7/8");
    expect(inlineHost.container.querySelectorAll("code.math-chip")).toHaveLength(1);

    inlineHost.unmount();
    mounted.unmount();
  });

  it("glues short math-chips with adjacent punctuation inside .math-chip-wrap", () => {
    const mounted = mountUi(
      <p>
        {renderInlineMarkdown(
          "Nilai akhir `1.000`. Bagi `10`, lalu cek (`x = 5`) dan rumus panjang `a + b + c + d + e + f + g = 100`.",
        )}
      </p>,
    );

    const wraps = Array.from(mounted.container.querySelectorAll("span.math-chip-wrap"));
    expect(wraps).toHaveLength(3);
    expect(wraps[0].textContent).toBe("1.000.");
    expect(wraps[0].querySelector("code.math-chip")?.textContent).toBe("1.000");
    expect(wraps[1].textContent).toBe("10,");
    expect(wraps[1].querySelector("code.math-chip")?.textContent).toBe("10");
    expect(wraps[2].textContent).toBe("(x = 5)");
    expect(wraps[2].querySelector("code.math-chip")?.textContent).toBe("x = 5");

    const chips = Array.from(mounted.container.querySelectorAll("code.math-chip"));
    expect(chips).toHaveLength(4);
    expect(chips[3].parentElement?.className).not.toContain("math-chip-wrap");

    mounted.unmount();
  });

  it("updates active tile and focus panel when clicking tiles in FormulaDisplay interactiveMatrix", () => {
    const formula =
      "Jarak: `J = K × W` | Kecepatan: `K = J / W` | Waktu: `W = J / K` | Konversi: `× 5/18`";
    const mounted = mountUi(<FormulaDisplay text={formula} interactiveMatrix />);

    const tiles = mounted.container.querySelectorAll<HTMLButtonElement>('[role="option"].gm-tile');
    expect(tiles).toHaveLength(4);
    expect(tiles[0].getAttribute("aria-selected")).toBe("true");
    expect(mounted.container.querySelector(".gm-focus")?.textContent).toContain("Fokus: Jarak");
    expect(mounted.container.querySelector(".gm-focus__index")?.textContent).toBe("1/4");

    clickElement(tiles[2]);
    expect(tiles[0].getAttribute("aria-selected")).toBe("false");
    expect(tiles[2].getAttribute("aria-selected")).toBe("true");
    expect(tiles[2].className).toContain("gm-tile--active");
    expect(mounted.container.querySelector(".gm-focus")?.textContent).toContain("Fokus: Waktu");
    expect(mounted.container.querySelector(".gm-focus")?.textContent).toContain("W = J / K");
    expect(mounted.container.querySelector(".gm-focus__index")?.textContent).toBe("3/4");

    mounted.unmount();
  });
});

describe("ModuleDiagramFrame rendering & interactive states", () => {
  it("renders all 24 diagram kinds cleanly with responsive SVG viewBox", () => {
    for (const kind of ALL_DIAGRAM_KINDS) {
      const mounted = mountUi(
        <ModuleDiagramFrame
          diagram={{
            kind,
            title: `Judul Diagram ${kind}`,
            caption: `Keterangan ${kind}`,
          }}
        />,
      );
      const svg = mounted.container.querySelector("svg");
      expect(svg, `Missing <svg> for kind ${kind}`).not.toBeNull();
      expect(svg?.getAttribute("viewBox")).toBeTruthy();
      const html = mounted.container.innerHTML;
      const text = mounted.container.textContent || "";
      expect(html, `ASCII arrow found in ${kind}`).not.toContain(" -> ");
      expect(html, `Encoded ASCII arrow found in ${kind}`).not.toContain(" -&gt; ");
      expect(text, `ASCII arrow text found in ${kind}`).not.toContain(" -> ");
      expect(text, `ASCII double arrow text found in ${kind}`).not.toContain(" => ");
      expect(text, `ASCII equiv text found in ${kind}`).not.toContain(" === ");
      expect(text, `ASCII bidir arrow text found in ${kind}`).not.toContain("<->");
      const titleEl = Array.from(mounted.container.querySelectorAll("span")).find(
        (el) => el.textContent === `Judul Diagram ${kind}`,
      );
      expect(titleEl?.className).toContain("leading-snug");
      expect(titleEl?.className).not.toContain("truncate");
      expect(text).toContain(`Judul Diagram ${kind}`);
      expect(text).toContain(`Keterangan ${kind}`);
      mounted.unmount();
    }
  });

  it("supports interactive state switches across Wave 1 & all 8 Wave 2 diagrams", () => {
    // Wave 1: 1. jkw-triangle: toggle Menyusul
    const jkw = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "jkw-triangle", title: "Segitiga JKW" }}
      />,
    );
    const menyusulBtn = Array.from(jkw.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Menyusul"),
    );
    clickElement(menyusulBtn);
    expect(jkw.container.textContent).toContain("Menyusul");
    jkw.unmount();

    // Wave 1: 2. percent-chain: toggle Naik-Turun
    const pct = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "percent-chain", title: "Rantai Persen" }}
      />,
    );
    const naikTurunBtn = Array.from(pct.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Naik"),
    );
    clickElement(naikTurunBtn);
    expect(pct.container.textContent).toContain("99%");
    pct.unmount();

    // Wave 1: 3. venn-syllogism: click Tidak Ada tab
    const venn = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "venn-syllogism", title: "Venn Silogisme" }}
      />,
    );
    const tidakAdaBtn = Array.from(venn.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Tidak Ada"),
    );
    clickElement(tidakAdaBtn);
    expect(venn.container.textContent).toContain("Tidak Ada");
    venn.unmount();

    // Wave 1: 4. spatial-cube-rot: toggle to Jaring Kubus 3D
    const cube = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "spatial-cube-rot", title: "Spasial & Kubus" }}
      />,
    );
    const netBtn = Array.from(cube.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Jaring Kubus"),
    );
    clickElement(netBtn);
    expect(cube.container.textContent).toContain("1-Lompatan");
    cube.unmount();

    // Wave 2: 5. pancasila-pillars -> switch to Sila 5
    const panca = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "pancasila-pillars", title: "Peta 5 Sila Pancasila" }}
      />,
    );
    const sila5Btn = Array.from(panca.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Sila 5"),
    );
    clickElement(sila5Btn);
    expect(panca.container.textContent).toContain("Keadilan Sosial bagi Seluruh Rakyat");
    expect(panca.container.textContent).toContain("Kunci Sila 5");
    panca.unmount();

    // Wave 2: 6. uud-hierarchy -> switch to Uji Materi MK vs MA
    const uud = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "uud-hierarchy", title: "Hierarki UU 12/2011" }}
      />,
    );
    const reviewBtn = Array.from(uud.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Uji Materi MK vs MA"),
    );
    clickElement(reviewBtn);
    expect(uud.container.textContent).toContain("MAHKAMAH KONSTITUSI (MK)");
    expect(uud.container.textContent).toContain("MAHKAMAH AGUNG (MA)");
    uud.unmount();

    // Wave 2: 7. integrity-decision -> switch to 9 Nilai KPK
    const integ = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "integrity-decision", title: "Alur Gratifikasi & 9 Nilai" }}
      />,
    );
    const values9Btn = Array.from(integ.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("9 Nilai"),
    );
    clickElement(values9Btn);
    expect(integ.container.textContent).toContain("NILAI INTI (3)");
    expect(integ.container.textContent).toContain("NILAI SIKAP (3)");
    expect(integ.container.textContent).toContain("ETOS KERJA (3)");
    integ.unmount();

    // Wave 2: 8. eyd-sentence-xray -> switch to Letak Gagasan Utama
    const eyd = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "eyd-sentence-xray", title: "Pembedah EYD V" }}
      />,
    );
    const paraBtn = Array.from(eyd.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Letak Gagasan Utama"),
    );
    clickElement(paraBtn);
    expect(eyd.container.textContent).toContain("DEDUKTIF");
    expect(eyd.container.textContent).toContain("INDUKTIF");
    expect(eyd.container.textContent).toContain("CAMPURAN");
    eyd.unmount();

    // Wave 2: 9. tkp-score-ladder -> switch to Skor 3
    const tkp = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "tkp-score-ladder", title: "Tangga Skor TKP" }}
      />,
    );
    const skor3Btn = Array.from(tkp.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Skor 3",
    );
    clickElement(skor3Btn);
    expect(tkp.container.textContent).toContain("Formalistik Minimal");
    expect(tkp.container.textContent).toContain("PROFIL OPSI SKOR 3 / 5");
    tkp.unmount();

    // Wave 2: 10. tkp-digital-shield -> switch to TIK, SPBE & UU PDP
    const shield = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "tkp-digital-shield", title: "Protokol TKP Digital" }}
      />,
    );
    const digitalBtn = Array.from(shield.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("UU PDP"),
    );
    clickElement(digitalBtn);
    expect(shield.container.textContent).toContain("KEAMANAN SIBER");
    expect(shield.container.textContent).toContain("Verifikasi");
    shield.unmount();

    // Wave 2: 11. akhlak-hex -> switch to Kolaboratif
    const akhlak = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "akhlak-hex", title: "6 Pilar AKHLAK BUMN" }}
      />,
    );
    const kolabBtn = Array.from(akhlak.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Kolaboratif"),
    );
    clickElement(kolabBtn);
    expect(akhlak.container.textContent).toContain("KOLABORATIF VS HARMONIS");
    akhlak.unmount();

    // Wave 2: 12. cat-pacing-timeline -> switch to Review block
    const cat = mountUi(
      <ModuleDiagramFrame
        diagram={{ kind: "cat-pacing-timeline", title: "Linimasa SKD CAT" }}
      />,
    );
    const catRevBtn = Array.from(cat.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Review"),
    );
    clickElement(catRevBtn);
    expect(cat.container.textContent).toContain("REVIEW RAGU-RAGU");
    expect(cat.container.textContent).toContain("Buffer 8 menit terakhir");
    cat.unmount();
  });
});

describe("ModulesCatalogView & ModuleReaderModal end-to-end interactions", () => {
  it("renders 9 phases and 48 modules, filters by track/search/Fase/status, and opens reader modal", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    markModuleCompleted("mod-01-operasi-hitung");

    const mounted = mountUi(<ModulesCatalogView />, true);

    expect(mounted.container.textContent).toContain("Modul Belajar Karirfy");
    expect(mounted.container.textContent).toContain("Progres Kurikulum: 1/48 Modul (2%)");
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(48);

    // Track switcher filter: Kurikulum Fondasi (24) vs Bedah Tryout SKD (24) vs Semua (48)
    const fondasiBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Kurikulum Fondasi",
    );
    clickElement(fondasiBtn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(24);

    const bedahBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Bedah Tryout SKD",
    );
    clickElement(bedahBtn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(24);
    expect(mounted.container.textContent).toContain("TIU · Figural Penalaran Matriks 3x3");
    expect(mounted.container.textContent).toContain("TKP · Pelayanan Publik & Solusi Cepat");

    const allTrackBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Semua (48)",
    );
    clickElement(allTrackBtn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(48);

    // Search filtering (Wave 1 + Wave 2 + SKD Walkthrough keywords)
    const searchInput = mounted.container.querySelector<HTMLInputElement>(
      'input[aria-label="Cari modul belajar"]',
    );
    expect(searchInput).not.toBeNull();
    setInputValue(searchInput!, "silogisme");
    expect(mounted.container.querySelectorAll("button.roadmap-module-card").length).toBeGreaterThanOrEqual(4);
    expect(mounted.container.textContent).toContain("Silogisme Kategorik");

    setInputValue(searchInput!, "kategorik");
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(1);
    expect(mounted.container.textContent).toContain("Silogisme Kategorik");

    setInputValue(searchInput!, "pancasila");
    expect(mounted.container.querySelectorAll("button.roadmap-module-card").length).toBeGreaterThanOrEqual(2);
    expect(mounted.container.textContent).toContain("Pengamalan Pancasila, Nasionalisme & Bela Negara");
    expect(mounted.container.textContent).toContain("TWK · Nasionalisme & Pengamalan Pancasila");

    setInputValue(searchInput!, "korporasi");
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(1);
    expect(mounted.container.textContent).toContain("Core Values AKHLAK BUMN & Dilema Korporasi");

    // Non-matching search shows empty state & reset restores all 48
    setInputValue(searchInput!, "kata-yang-tidak-ada-xyz");
    expect(mounted.container.textContent).toContain("Tidak ada modul yang cocok");
    const resetBtn = Array.from(mounted.container.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Reset semua filter"),
    );
    clickElement(resetBtn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(48);

    // Phase filter: Fase 3 -> 4 modules
    const fase3Btn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Fase 3",
    );
    clickElement(fase3Btn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(4);
    expect(mounted.container.textContent).toContain("Aljabar Dasar, Persamaan Linear & SPLDV");

    // Phase filter: Fase 5 -> 4 TWK modules
    const fase5Btn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Fase 5",
    );
    clickElement(fase5Btn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(4);
    expect(mounted.container.textContent).toContain("Pengamalan Pancasila, Nasionalisme & Bela Negara");
    expect(mounted.container.textContent).toContain("Bahasa Indonesia EYD V, Kalimat Efektif & Gagasan Utama");

    // Phase filter: Fase 6 -> 4 TKP/AKHLAK/CAT modules
    const fase6Btn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Fase 6",
    );
    clickElement(fase6Btn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(4);
    expect(mounted.container.textContent).toContain("Core Values AKHLAK BUMN & Dilema Korporasi");
    expect(mounted.container.textContent).toContain("Manajemen Waktu CAT, Pacing 54 Detik & Strategi Lulus PG");

    // Reset back to Semua Fase, then test Status filter "Selesai" -> 1 module
    const semuaFaseBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Semua Fase",
    );
    clickElement(semuaFaseBtn);
    const selesaiBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Selesai",
    );
    clickElement(selesaiBtn);
    expect(mounted.container.querySelectorAll("button.roadmap-module-card")).toHaveLength(1);

    // Click card to open ModuleReaderModal
    const card = mounted.container.querySelector("button.roadmap-module-card");
    clickElement(card);

    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );
    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain("Urutan Operasi, Sifat Bilangan & Hitung Cepat");

    mounted.unmount();
  });

  it("opens Phase 5 TWK and Phase 6 TKP/AKHLAK modules in ModuleReaderModal with interactive Wave 2 diagrams", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    const Wave2ReaderHarness: React.FC<{ initialModuleId: string }> = ({ initialModuleId }) => {
      const [moduleId, setModuleId] = React.useState(initialModuleId);
      const [progress, setProgress] = React.useState(() => loadModuleProgress());
      return (
        <ModuleReaderModal
          open={true}
          moduleId={moduleId}
          onClose={() => {}}
          onSelectModuleId={setModuleId}
          onLaunchExercise={() => {}}
          progress={progress}
          onProgressChange={setProgress}
        />
      );
    };

    // Open Phase 5 module (mod-17-pancasila-nasionalisme)
    const mountedP5 = mountUi(<Wave2ReaderHarness initialModuleId="mod-17-pancasila-nasionalisme" />, true);
    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );
    const p5Dialog = document.body.querySelector('[role="dialog"]')!;
    expect(p5Dialog.textContent).toContain("Pengamalan Pancasila, Nasionalisme & Bela Negara");
    expect(p5Dialog.querySelector('[data-diagram-kind="pancasila-pillars"]')).not.toBeNull();
    expect(p5Dialog.querySelector(`button[aria-label="Pilih Modul Belajar (${LEARNING_MODULE_COUNT} Modul)"]`)).not.toBeNull();
    mountedP5.unmount();

    // Open Phase 6 module (mod-23-bumn-akhlak)
    const mountedP6 = mountUi(<Wave2ReaderHarness initialModuleId="mod-23-bumn-akhlak" />, true);
    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );
    const p6Dialog = document.body.querySelector('[role="dialog"]')!;
    expect(p6Dialog.textContent).toContain("Core Values AKHLAK BUMN & Dilema Korporasi");
    expect(p6Dialog.querySelector('[data-diagram-kind="akhlak-hex"]')).not.toBeNull();
    const tab2 = Array.from(p6Dialog.querySelectorAll('[role="tab"]')).find((b) =>
      (b.textContent || "").includes("Analisis & Penerapan"),
    );
    clickElement(tab2);
    expect(p6Dialog.textContent).toContain("CPNS SKD (TWK, TIU & TKP)");
    expect(p6Dialog.textContent).toContain("Rekrutmen BUMN (TKD & AKHLAK)");
    mountedP6.unmount();
  });

  it("supports 3 tabs, Mode Uji Diri hide/reveal, quiz scoring + Mistake Bank logging, and contains zero US/UK or audio controls", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const mod01 = await loadLearningModuleById("mod-01-operasi-hitung");
    expect(mod01).not.toBeNull();

    const onClose = vi.fn();
    const onLaunchExercise = vi.fn();

    const ReaderHarness: React.FC = () => {
      const [progress, setProgress] = React.useState(() => loadModuleProgress());
      return (
        <ModuleReaderModal
          open={true}
          moduleId="mod-01-operasi-hitung"
          onClose={onClose}
          onSelectModuleId={() => {}}
          onLaunchExercise={onLaunchExercise}
          progress={progress}
          onProgressChange={setProgress}
        />
      );
    };

    const mounted = mountUi(<ReaderHarness />, true);

    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );

    const dialog = document.body.querySelector('[role="dialog"]')!;
    expect(dialog).not.toBeNull();

    // Assert zero US/UK toggle or audio playback buttons
    const dialogText = dialog.textContent || "";
    expect(dialogText).not.toContain("Dengar Judul");
    expect(dialogText).not.toContain("Terjemahan");
    const allButtons = Array.from(dialog.querySelectorAll("button"));
    for (const btn of allButtons) {
      const label = `${btn.textContent || ""} ${btn.getAttribute("aria-label") || ""}`.toLowerCase();
      expect(label).not.toMatch(/\b(us|uk|audio|dengar|suara|speech)\b/);
    }

    // Tab 1: Mode Uji Diri hides worked example answers & per-card reveal restores one
    expect(dialog.textContent).toContain("Jawaban:");
    const selfTestBtn = allButtons.find((b) =>
      (b.textContent || "").includes("Mode Uji Diri"),
    );
    clickElement(selfTestBtn);
    expect(dialog.textContent).toContain("Mode Uji Diri aktif");
    expect(dialog.textContent).toContain("Kerjakan terlebih dahulu di kertas coretan");

    const revealFirstBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Lihat Pembahasan"),
    );
    clickElement(revealFirstBtn);
    expect(dialog.textContent).toContain("Jawaban:");
    expect(dialog.textContent).toContain("Sembunyikan");

    // Toggle back to Tampilkan Pembahasan
    const showAllBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Tampilkan Pembahasan"),
    );
    clickElement(showAllBtn);
    expect(dialog.textContent).not.toContain("Mode Uji Diri aktif");

    // Tab 2: Analisis & Penerapan
    const tab2Btn = Array.from(dialog.querySelectorAll('[role="tab"]')).find((b) =>
      (b.textContent || "").includes("Analisis & Penerapan"),
    );
    clickElement(tab2Btn);
    expect(dialog.textContent).toContain("Tangga Strategi Penyelesaian");
    expect(dialog.textContent).toContain("Pohon Keputusan Cepat");
    expect(dialog.textContent).toContain("Penerapan di Ujian Karirfy");

    // Tab 3: Soal & Pembahasan
    const tab3Btn = Array.from(dialog.querySelectorAll('[role="tab"]')).find((b) =>
      (b.textContent || "").includes("Soal & Pembahasan"),
    );
    clickElement(tab3Btn);
    expect(dialog.textContent).toContain("Bedah Kesalahan Umum");

    // Submit 1 wrong answer (Q1) and 4 correct answers (Q2..Q5) -> 80% score + 1 mistake logged
    const questions = mod01!.questions;
    for (let i = 0; i < questions.length; i += 1) {
      const q = questions[i];
      const chosenText =
        i === 0
          ? q.options.find((opt) => opt !== q.correctAnswer)!
          : q.correctAnswer;
      const optionIdx = q.options.indexOf(chosenText);
      const letter = ["A", "B", "C", "D"][optionIdx];
      const qCards = Array.from(dialog.querySelectorAll(".apple-card")).filter((card) =>
        (card.textContent || "").includes(`Soal ${i + 1} ·`),
      );
      expect(qCards.length).toBeGreaterThan(0);
      const optionBtn = Array.from(qCards[0].querySelectorAll("button")).find((btn) =>
        (btn.textContent || "").trim().startsWith(`${letter}.`),
      );
      clickElement(optionBtn);
    }

    // Score card appears with 4 / 5 Benar (80%), bestScores persisted, module auto-completed
    expect(dialog.textContent).toContain("4 / 5 Benar (80%)");
    const persistedProgress = loadModuleProgress();
    expect(persistedProgress.bestScores["mod-01-operasi-hitung"]).toBe(80);
    expect(persistedProgress.completedModuleIds).toContain("mod-01-operasi-hitung");

    // Wrong answer was logged into Karirfy Mistake Bank SRS
    const savedMistakes = Object.values(loadSavedQuestions());
    const logged = savedMistakes.find(
      (entry) => entry.question.id === `mod-mod-01-operasi-hitung-${questions[0].id}`,
    );
    expect(logged).toBeDefined();
    expect(logged?.isMistake).toBe(true);
    expect(logged?.failureReason).toBe("wrong");
    expect(logged?.wrongCount).toBe(1);

    // Bedah Kesalahan Umum toggle reveals correctedWork
    const revealFixBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Lihat Pembetulan"),
    );
    clickElement(revealFixBtn);
    expect(dialog.textContent).toContain("Tutup");

    // Aa font size cycle updates class & persists
    const fontBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.getAttribute("aria-label") || "").includes("Ubah ukuran teks bacaan"),
    );
    expect(dialog.querySelector(".reading-scale-md")).not.toBeNull();
    clickElement(fontBtn);
    expect(dialog.querySelector(".reading-scale-lg")).not.toBeNull();
    expect(loadModuleProgress().readerFontSize).toBe("lg");

    // Open nested Module Selector -> Escape closes selector first, then second Escape closes reader
    const selectorTrigger = dialog.querySelector(`button[aria-label="Pilih Modul Belajar (${LEARNING_MODULE_COUNT} Modul)"]`);
    clickElement(selectorTrigger);
    expect(
      document.body.querySelector('[role="dialog"][aria-label="Katalog Modul Belajar Karirfy"]'),
    ).not.toBeNull();

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(
      document.body.querySelector('[role="dialog"][aria-label="Katalog Modul Belajar Karirfy"]'),
    ).toBeNull();
    expect(onClose).not.toHaveBeenCalled();

    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(onClose).toHaveBeenCalledTimes(1);

    mounted.unmount();
  });

  it("supports bookmark toggle in ModuleReaderModal and Favorit filtering in ModulesCatalogView", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const mounted = mountUi(<ModulesCatalogView />, true);

    // Open Modul 06 and click Favorit
    const mod06Card = Array.from(
      mounted.container.querySelectorAll("button.roadmap-module-card"),
    ).find((b) => (b.textContent || "").includes("Berpapasan & Menyusul"));
    expect(mod06Card).toBeDefined();
    clickElement(mod06Card);

    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const bookmarkBtn = dialog.querySelector<HTMLButtonElement>(
      'button[aria-label="Simpan modul ke favorit"]',
    );
    expect(bookmarkBtn).not.toBeNull();
    expect(bookmarkBtn?.textContent).toContain("Favorit");
    clickElement(bookmarkBtn);

    const savedBtn = dialog.querySelector<HTMLButtonElement>(
      'button[aria-label="Hapus modul dari favorit"]',
    );
    expect(savedBtn).not.toBeNull();
    expect(savedBtn?.textContent).toContain("Tersimpan");
    expect(loadModuleProgress().bookmarkedModuleIds).toEqual(["mod-06-jarak-kecepatan-waktu"]);

    // Close modal and test Favorit (1) filter in catalog
    const closeBtn = dialog.querySelector<HTMLButtonElement>('button[aria-label="Tutup modul"]');
    clickElement(closeBtn);

    const favoritFilterBtn = Array.from(mounted.container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Favorit (1)",
    );
    expect(favoritFilterBtn).toBeDefined();
    clickElement(favoritFilterBtn);

    const filteredCards = mounted.container.querySelectorAll("button.roadmap-module-card");
    expect(filteredCards).toHaveLength(1);
    expect(filteredCards[0].textContent).toContain("Berpapasan & Menyusul");
    expect(filteredCards[0].querySelector('[aria-label="Tersimpan di Favorit"]')).not.toBeNull();

    mounted.unmount();
  });

  it("places Modul Belajar inside Workstation group right above Rencana & Agenda in Sidebar and renders Smart Remediation in WebQuizResults", () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    const sidebarMounted = mountUi(
      <MemoryRouter>
        <Sidebar
          activeTab="dashboard"
          onSelectTab={() => {}}
          onOpenTrackSwitcher={() => {}}
        />
      </MemoryRouter>,
      true,
    );

    const navGroups = Array.from(sidebarMounted.container.querySelectorAll("nav > div"));
    const workstationGroup = navGroups.find((g) => (g.textContent || "").includes("Workstation"));
    const pustakaGroup = navGroups.find((g) => (g.textContent || "").includes("Pustaka"));
    expect(workstationGroup).toBeDefined();
    expect(pustakaGroup).toBeDefined();
    expect(pustakaGroup?.textContent).not.toContain("Modul Belajar");

    const workstationButtons = Array.from(workstationGroup?.querySelectorAll("button") ?? []).map(
      (b) => b.textContent?.trim() || "",
    );
    expect(workstationButtons[0]).toBe("Ringkasan");
    expect(workstationButtons[1]).toBe(`Modul Belajar (${LEARNING_MODULE_COUNT})`);
    expect(workstationButtons[2]).toBe("Rencana & Agenda");

    const pustakaButtons = Array.from(pustakaGroup?.querySelectorAll("button") ?? []).map(
      (b) => b.textContent?.trim() || "",
    );
    expect(pustakaButtons).toEqual(["Pustaka Artifact"]);
    sidebarMounted.unmount();

    const onOpenModule = vi.fn();
    const sampleResult: QuizResultPayload = {
      score: 50,
      rawPoints: 1,
      maxPoints: 2,
      isSJT: false,
      questions: [
        {
          id: "q-jkw-1",
          question: "Dua mobil saling berpapasan dengan kecepatan 60 km/jam dan 40 km/jam pada jarak 200 km.",
          options: [
            { id: "A", text: "1 jam" },
            { id: "B", text: "2 jam" },
          ],
          correct: "B",
          type: "TIU Perbandingan Kuantitatif",
        },
        {
          id: "q-jkw-2",
          question: "Kereta A menyusul kereta B pada kecepatan 80 km/jam.",
          options: [
            { id: "A", text: "2 jam" },
            { id: "B", text: "3 jam" },
          ],
          correct: "A",
          type: "TIU Perbandingan Kuantitatif",
        },
      ],
      userAnswers: ["A", "A"],
      flaggedIndices: [],
      timeTaken: 95,
      totalTime: 300,
      correctAnswers: 1,
      incorrectAnswers: 1,
      unanswered: 0,
      source: "exercise",
      quizName: "TIU Numerik: Perbandingan X vs Y",
      categoryBreakdown: [
        {
          type: "TIU Perbandingan Kuantitatif",
          correct: 1,
          total: 2,
          score: 1,
          maxScore: 2,
          percentage: 50,
        },
      ],
    };

    const ResultsHarness: React.FC = () => {
      const { openQuizResult } = useKarirfyData();
      React.useEffect(() => {
        openQuizResult(sampleResult);
      }, [openQuizResult]);
      return <WebQuizResults onOpenModule={onOpenModule} />;
    };

    const resultsMounted = mountUi(<ResultsHarness />, true);
    const resultsDialog = document.body.querySelector('[role="dialog"]');
    expect(resultsDialog).not.toBeNull();
    expect(resultsDialog?.textContent).toContain("Pelajari Modul Terkait");

    const remediationBtn = Array.from(resultsDialog?.querySelectorAll("button") ?? []).find((b) =>
      (b.textContent || "").includes("Modul 06:"),
    );
    expect(remediationBtn).toBeDefined();
    clickElement(remediationBtn);
    expect(onOpenModule).toHaveBeenCalledWith("mod-06-jarak-kecepatan-waktu");

    resultsMounted.unmount();
  });

  it("tracks reader scroll progress with reset on tab/module change and filters selector via quick-search", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    const Harness: React.FC = () => {
      const [moduleId, setModuleId] = React.useState("mod-01-operasi-hitung");
      const [progress, setProgress] = React.useState(() => loadModuleProgress());
      return (
        <ModuleReaderModal
          open={true}
          moduleId={moduleId}
          onClose={() => {}}
          onSelectModuleId={setModuleId}
          progress={progress}
          onProgressChange={setProgress}
        />
      );
    };

    const mounted = mountUi(<Harness />, true);
    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Prolog Modul"),
      ),
    );

    const dialog = document.body.querySelector('[role="dialog"]')!;
    const progressFill = Array.from(dialog.querySelectorAll<HTMLDivElement>("div")).find((el) =>
      el.style.background.includes("--phase-grad"),
    );
    expect(progressFill).toBeDefined();
    expect(progressFill?.style.width).toBe("0%");

    const scrollPaper = dialog.querySelector<HTMLDivElement>(".slab-scroll");
    expect(scrollPaper).not.toBeNull();
    Object.defineProperty(scrollPaper!, "scrollHeight", { value: 1000, configurable: true });
    Object.defineProperty(scrollPaper!, "clientHeight", { value: 200, configurable: true });
    Object.defineProperty(scrollPaper!, "scrollTop", { value: 400, writable: true, configurable: true });
    act(() => {
      scrollPaper!.dispatchEvent(new Event("scroll", { bubbles: true }));
    });
    expect(progressFill?.style.width).toBe("50%");

    // Switching tab resets scroll reading progress to 0%
    const tab2 = Array.from(dialog.querySelectorAll('[role="tab"]')).find((b) =>
      (b.textContent || "").includes("Analisis & Penerapan"),
    );
    clickElement(tab2);
    expect(progressFill?.style.width).toBe("0%");

    // Scroll again then switch module via selector quick-search
    scrollPaper!.scrollTop = 600;
    act(() => {
      scrollPaper!.dispatchEvent(new Event("scroll", { bubbles: true }));
    });
    expect(progressFill?.style.width).toBe("75%");

    const selectorTrigger = dialog.querySelector(`button[aria-label="Pilih Modul Belajar (${LEARNING_MODULE_COUNT} Modul)"]`);
    clickElement(selectorTrigger);

    const getSelector = () =>
      document.body.querySelector('[role="dialog"][aria-label="Katalog Modul Belajar Karirfy"]')!;
    expect(getSelector()).not.toBeNull();

    const searchInput = getSelector().querySelector<HTMLInputElement>('input[role="searchbox"]');
    expect(searchInput).not.toBeNull();
    expect(searchInput?.type).toBe("text");
    expect(searchInput?.getAttribute("inputmode")).toBe("search");
    expect(searchInput?.getAttribute("enterkeyhint")).toBe("search");
    expect(getSelector().querySelector('button[aria-label="Hapus pencarian"]')).toBeNull();

    // Filter by tag/title ("AKHLAK")
    setInputValue(searchInput!, "AKHLAK");
    expect(getSelector().textContent).toContain("Core Values AKHLAK BUMN");
    expect(getSelector().textContent).not.toContain("Urutan Operasi");
    const clearBtn = getSelector().querySelector<HTMLButtonElement>('button[aria-label="Hapus pencarian"]');
    expect(clearBtn).not.toBeNull();
    clickElement(clearBtn);
    expect(getSelector().textContent).toContain("Urutan Operasi");
    expect(getSelector().querySelector('button[aria-label="Hapus pencarian"]')).toBeNull();

    // Filter by zero-padded module number ("06") and select module -> resets progress and clears query
    setInputValue(searchInput!, "06");
    expect(getSelector().textContent).toContain("Berpapasan & Menyusul");
    const mod06Btn = Array.from(getSelector().querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Berpapasan & Menyusul"),
    );
    clickElement(mod06Btn);

    await waitForCondition(() =>
      Boolean(
        document.body
          .querySelector('[role="dialog"]')
          ?.textContent?.includes("Berpapasan & Menyusul"),
      ),
    );
    expect(progressFill?.style.width).toBe("0%");

    // Reopening selector shows cleared search query
    clickElement(dialog.querySelector(`button[aria-label="Pilih Modul Belajar (${LEARNING_MODULE_COUNT} Modul)"]`));
    const reopenedInput = getSelector().querySelector<HTMLInputElement>('input[role="searchbox"]');
    expect(reopenedInput?.value).toBe("");

    mounted.unmount();
  });

  it("renders all 9 interactive SKD diagram kinds and responds to mode toggles cleanly", () => {
    const extraKinds: Array<{ kind: ModuleDiagramKind; tabText: string; expectedText: string }> = [
      { kind: "figural-matrix-3x3", tabText: "XOR", expectedText: "XOR" },
      { kind: "figural-serial-analogy", tabText: "Sudut Rotasi", expectedText: "+135" },
      { kind: "numeric-matrix-3x3", tabText: "Digit Satuan", expectedText: "34" },
      { kind: "inductive-pattern-map", tabText: "Analogi", expectedText: "Kota B" },
      { kind: "quantitative-3var-scale", tabText: "Negatif", expectedText: "2,25" },
      { kind: "tkp-dilemma-matrix", tabText: "Skor 4", expectedText: "Eskalasi Pasif" },
      { kind: "argument-strength-map", tabText: "Memperlemah", expectedText: "penyebab lain" },
      { kind: "data-sufficiency-tree", tabText: "Gabung", expectedText: "a = +5" },
      { kind: "table-optimization-grid", tabText: "Optimal", expectedText: "Paket B" },
    ];

    for (const item of extraKinds) {
      const m = mountUi(
        <ModuleDiagramFrame diagram={{ kind: item.kind, title: `Diagram ${item.kind}` }} />,
      );
      expect(m.container.querySelector("svg")?.getAttribute("viewBox")).toBeTruthy();
      const tab = Array.from(m.container.querySelectorAll('[role="tab"]')).find((el) =>
        (el.textContent || "").includes(item.tabText),
      );
      expect(tab).toBeDefined();
      clickElement(tab);
      expect(m.container.textContent).toContain(item.expectedText);
      m.unmount();
    }
  });

  it("supports Rapid Drilling Mode with wrong-card retry queue until 100% mastered and completion persistence", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const mod01 = await loadLearningModuleById("mod-01-operasi-hitung");
    expect(mod01).not.toBeNull();
    const totalCards = mod01!.questions.length;

    const Harness: React.FC = () => {
      const [progress, setProgress] = React.useState(() => loadModuleProgress());
      return (
        <ModuleReaderModal
          open={true}
          moduleId="mod-01-operasi-hitung"
          onClose={() => {}}
          onSelectModuleId={() => {}}
          progress={progress}
          onProgressChange={setProgress}
        />
      );
    };

    const mounted = mountUi(<Harness />, true);
    await waitForCondition(() =>
      Boolean(document.body.querySelector('[role="dialog"]')?.textContent?.includes("Prolog Modul")),
    );

    const dialog = document.body.querySelector('[role="dialog"]')!;
    const tab3 = Array.from(dialog.querySelectorAll('[role="tab"]')).find((b) =>
      (b.textContent || "").includes("Pembahasan"),
    );
    clickElement(tab3);

    const drillBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Mode Drilling Cepat"),
    );
    expect(drillBtn).toBeDefined();
    clickElement(drillBtn);
    expect(dialog.textContent).toContain("Rapid Drilling Active Recall");

    const stripMd = (s: string) => s.replace(/[`*_]/g, "").trim();

    // Answer card 1 wrongly once to test retry re-queue
    const q1 = mod01!.questions[0];
    const wrongOpt = q1.options.find((o) => o !== q1.correctAnswer)!;
    const wrongBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes(stripMd(wrongOpt)),
    );
    expect(wrongBtn).toBeDefined();
    clickElement(wrongBtn);
    expect(dialog.textContent).toContain("antrean akhir");

    const nextAfterWrong = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Kartu Berikutnya"),
    );
    clickElement(nextAfterWrong);

    // Master remaining queue (initial remaining + 1 requeued card = totalCards)
    for (let step = 0; step < totalCards + 2; step += 1) {
      if (dialog.textContent?.includes("Drilling Selesai")) break;
      const matchedQ = mod01!.questions.find(
        (cand) =>
          dialog.textContent?.includes(stripMd(cand.question).slice(0, 24)) &&
          dialog.textContent?.includes(stripMd(cand.correctAnswer)),
      );
      expect(matchedQ).toBeDefined();
      const corrBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
        (b.textContent || "").includes(stripMd(matchedQ!.correctAnswer)),
      );
      expect(corrBtn).toBeDefined();
      clickElement(corrBtn);
      const advBtn = Array.from(dialog.querySelectorAll("button")).find(
        (b) =>
          (b.textContent || "").includes("Kartu Berikutnya") ||
          (b.textContent || "").includes("Lihat Hasil Drilling"),
      );
      clickElement(advBtn);
    }

    expect(dialog.textContent).toContain("Drilling Selesai");
    expect(dialog.textContent).toContain(`${totalCards}/${totalCards} Mastered`);
    expect(loadModuleProgress().completedModuleIds).toContain("mod-01-operasi-hitung");

    mounted.unmount();
  });
});

describe("SKD Walkthrough Paket 1 & TIU Fokus (24 Modules, 132 Examples, 12 SVGs, 46 TKP Rubrics)", () => {
  it("verifies all 24 walkthrough modules (mod-25..48 numbering), 132 worked examples, 12 Figural SVGs, 46 TKP 5->1 rubrics, zero ASCII arrows, anti-spoiler UI, and mixed-deck drilling", async () => {
    const validExerciseTypes = new Set(
      EXERCISE_DOMAINS.flatMap((domain) => domain.topics.map((t) => t.type)),
    );
    const walkthroughMods = [
      ...PHASE7_MODULES,
      ...PHASE8_VERBAL_NUM_MODULES,
      ...PHASE8_FIGURAL_MODULES,
      ...PHASE9_MODULES,
    ];
    expect(walkthroughMods).toHaveLength(24);
    expect(walkthroughMods.map((m) => m.moduleNumber)).toEqual(
      Array.from({ length: 24 }, (_, i) => 25 + i),
    );

    const expectedCountsByModule: Record<string, number> = {
      "mod-25-skd-twk-nasionalisme": 6,
      "mod-26-skd-twk-integritas": 6,
      "mod-27-skd-twk-konsensus": 6,
      "mod-28-skd-twk-belanegara": 6,
      "mod-29-skd-twk-bahasa": 6,
      "mod-30-skd-tiu-silogisme": 5,
      "mod-31-skd-tiu-induktif-argumen": 6,
      "mod-32-skd-tiu-analitis-urutan-jadwal": 4,
      "mod-33-skd-tiu-analitis-bundar-kategori": 4,
      "mod-34-skd-tiu-berhitung-setara": 4,
      "mod-35-skd-tiu-deret-angka": 4,
      "mod-36-skd-tiu-matriks-tabel-angka": 4,
      "mod-37-skd-tiu-perbandingan-kuantitatif": 4,
      "mod-38-skd-tiu-kecukupan-data": 4,
      "mod-39-skd-tiu-soal-cerita-tabel-optimal": 5,
      "mod-40-skd-tiu-figural-matriks": 4,
      "mod-41-skd-tiu-figural-serial": 4,
      "mod-42-skd-tiu-figural-analogi": 4,
      "mod-37-skd-tkp-pelayanan": 10,
      "mod-38-skd-tkp-jejaring": 6,
      "mod-39-skd-tkp-sosbud": 4,
      "mod-40-skd-tkp-profesionalisme": 11,
      "mod-41-skd-tkp-tik": 8,
      "mod-42-skd-tkp-antiradikalisme": 7,
    };

    let twkExamples = 0;
    let tiuVerbalNumExamples = 0;
    let tiuFiguralSvgExamples = 0;
    let tkpRubricExamples = 0;

    for (const mod of walkthroughMods) {
      expect(mod.track).toBe("skd_walkthrough");
      expect(validExerciseTypes.has(mod.linkedExerciseType)).toBe(true);
      if (mod.phaseNumber === 8) {
        expect(mod.tone).toBe("c-sapphire");
      }
      if (mod.phaseNumber === 8) {
        expect(mod.sections.length).toBeGreaterThanOrEqual(6);
        expect(mod.sections.map((s) => s.stepNumber)).toEqual(
          mod.sections.map((_, i) => String(i + 1).padStart(2, "0")),
        );
      } else {
        expect(mod.sections.map((s) => s.stepNumber)).toEqual(["01", "02", "03", "04"]);
      }
      expect(mod.questions).toHaveLength(5);
      expect(mod.errorSpottingTasks).toHaveLength(2);

      let modExamples = 0;
      for (const sec of mod.sections) {
        if (mod.phaseNumber !== 8 || sec.formula) {
          expect(sec.formula?.includes("|")).toBe(true);
        }
        for (const ex of sec.examples ?? []) {
          modExamples += 1;
          expect(ex.sourceBadge).toBeTruthy();
          expect(ex.timeTargetSec).toBeGreaterThan(0);
          expect(ex.options).toHaveLength(5);
          const correctOpts = (ex.options ?? []).filter((o) => o.isCorrect);
          expect(correctOpts).toHaveLength(1);
          const distractors = (ex.options ?? []).filter((o) => !o.isCorrect);
          expect(distractors.every((d) => Boolean(d.trapReason?.trim()))).toBe(true);

          if (mod.phaseNumber === 7) twkExamples += 1;
          if (mod.phaseNumber === 8 && mod.moduleNumber <= 39) tiuVerbalNumExamples += 1;
          if (mod.phaseNumber === 8 && mod.moduleNumber >= 40) {
            expect(ex.imageUrl?.startsWith("data:image/svg+xml")).toBe(true);
            tiuFiguralSvgExamples += 1;
          }
          if (mod.phaseNumber === 9) {
            const scores = (ex.options ?? []).map((o) => o.score ?? 0).sort((a, b) => a - b);
            expect(scores).toEqual([1, 2, 3, 4, 5]);
            tkpRubricExamples += 1;
          }
        }
      }
      expect(modExamples).toBe(expectedCountsByModule[mod.id]);

      for (const q of mod.questions) {
        expect(q.options).toHaveLength(4);
        expect(new Set(q.options).size).toBe(4);
        expect(q.options.includes(q.correctAnswer)).toBe(true);
      }

      for (const str of collectStrings(mod)) {
        expect(str.includes("\u2014")).toBe(false);
        expect(str.includes("\u2013")).toBe(false);
        expect(str.includes(" -> ")).toBe(false);
      }
    }

    expect(twkExamples).toBe(30);
    expect(tiuVerbalNumExamples).toBe(44);
    expect(tiuFiguralSvgExamples).toBe(12);
    expect(tkpRubricExamples).toBe(46);
    expect(twkExamples + tiuVerbalNumExamples + tiuFiguralSvgExamples + tkpRubricExamples).toBe(132);

    // ModuleReaderModal renders SVG images and Mode Uji Diri hides spoilers on mod-40
    const Harness: React.FC = () => {
      const [progress, setProgress] = React.useState(() => loadModuleProgress());
      return (
        <ModuleReaderModal
          open={true}
          moduleId="mod-40-skd-tiu-figural-matriks"
          onClose={() => {}}
          onSelectModuleId={() => {}}
          progress={progress}
          onProgressChange={setProgress}
        />
      );
    };
    const readerMounted = mountUi(<Harness />, true);
    await waitForCondition(() => {
      const text = document.body.querySelector('[role="dialog"]')?.textContent ?? "";
      return text.includes("Prolog Modul") && text.includes("TIU · Figural Penalaran Matriks 3x3");
    });
    const dialog = document.body.querySelector('[role="dialog"]')!;
    const svgImgs = Array.from(dialog.querySelectorAll("img")).filter((img) =>
      (img.getAttribute("src") || "").startsWith("data:image/svg+xml"),
    );
    expect(svgImgs.length).toBeGreaterThanOrEqual(4);

    const selfTestBtn = Array.from(dialog.querySelectorAll("button")).find((b) =>
      (b.textContent || "").includes("Mode Uji Diri"),
    );
    expect(selfTestBtn).toBeDefined();
    clickElement(selfTestBtn);
    expect(dialog.textContent).toContain("Lihat Pembahasan");
    expect(dialog.textContent).not.toContain("Audit opsi:");
    const revealBtns = Array.from(dialog.querySelectorAll("button")).filter(
      (b) => b.textContent?.trim() === "Lihat Pembahasan",
    );
    expect(revealBtns.length).toBeGreaterThan(0);
    clickElement(revealBtns[0]);
    expect(dialog.textContent).toContain("Audit opsi:");
    readerMounted.unmount();

    // Verify ModuleDrillArena mixed-deck counts across mod-25 (11), mod-40 (9 + SVG), mod-37 TKP (15)
    for (const [modObj, expectedTotal, heroTone] of [
      [PHASE7_MODULES[0], 11, "c-crimson"],
      [PHASE8_FIGURAL_MODULES[0], 9, "c-sapphire"],
      [PHASE9_MODULES[0], 15, "c-rose"],
    ] as const) {
      const dm = mountUi(
        <ModuleDrillArena
          module={modObj}
          heroTone={heroTone}
          theme="dark"
          onRecordMistake={() => {}}
          onCompleteMastery={() => {}}
          onExitDrill={() => {}}
        />,
      );
      expect(dm.container.textContent).toContain(`0/${expectedTotal} Dikuasai`);
      expect(dm.container.textContent).toContain(`Sisa ${expectedTotal}`);
      const mixBtn = Array.from(dm.container.querySelectorAll("button")).find((b) =>
        (b.textContent || "").includes("Deck: Kuis + Soal Bedah"),
      );
      clickElement(mixBtn);
      expect(dm.container.textContent).toContain("0/5 Dikuasai");
      expect(dm.container.textContent).toContain("Sisa 5");
      dm.unmount();
    }
  });

  it("routes new SKD 2026 TIU topics cleanly via moduleRemediation and enforces Modules color purity & SVG text bounds across all 33 diagrams", () => {
    expect(
      findPrimaryModuleForMistake("Verbal Reasoning", "Pernyataan manakah yang paling memperkuat argumen peneliti?")?.id,
    ).toBe("mod-31-skd-tiu-induktif-argumen");
    expect(
      findPrimaryModuleForMistake("TIU Perbandingan Kuantitatif", "Putuskan kecukupan data pernyataan (1) dan (2)")?.id,
    ).toBe("mod-38-skd-tiu-kecukupan-data");
    expect(
      findPrimaryModuleForMistake("Aljabar", "Hitung kombinasi optimal dari tabel pernyataan paket katering")?.id,
    ).toBe("mod-39-skd-tiu-soal-cerita-tabel-optimal");

    // Guard 1: Zero bright chromatic Tailwind utility classes or neon hex colors inside src/components/modules/*.tsx
    const modulesDir = path.resolve(process.cwd(), "src/components/modules");
    const tsxFiles = fs.readdirSync(modulesDir).filter((f) => f.endsWith(".tsx"));
    expect(tsxFiles.length).toBeGreaterThanOrEqual(5);
    const forbiddenColorRe =
      /\b(?:bg|text|border|fill|stroke)-(?:red|rose|emerald|green|amber|yellow|orange|sky|blue|cyan|violet|purple|indigo|pink|teal|lime)-\d+|#(?:fb7185|34d399|38bdf8|a78bfa)\b/i;

    for (const fileName of tsxFiles) {
      const content = fs.readFileSync(path.join(modulesDir, fileName), "utf8");
      const match = content.match(forbiddenColorRe);
      expect(match, `Bright off-theme color "${match?.[0]}" found in ${fileName}`).toBeNull();
    }

    // Guard 2: Zero gradient CSS tokens inside SVG fill/stroke & zero SVG text horizontal overflows across all 33 diagrams
    for (const kind of ALL_DIAGRAM_KINDS) {
      const mounted = mountUi(
        <ModuleDiagramFrame diagram={{ kind, title: `Audit ${kind}` }} />,
      );

      const inspectSvg = () => {
        const svg = mounted.container.querySelector("svg");
        expect(svg, `Missing <svg> on ${kind}`).not.toBeNull();
        const vbRaw = svg!.getAttribute("viewBox") || "";
        const vbParts = vbRaw.split(/\s+/).map(Number);
        expect(vbParts).toHaveLength(4);
        const vbW = vbParts[2];
        expect(vbW).toBeGreaterThan(0);

        for (const shape of Array.from(svg!.querySelectorAll("rect, circle, path, polygon, ellipse"))) {
          const fillAttr = shape.getAttribute("fill") || "";
          expect(fillAttr.startsWith("var(--phase-soft"), `Gradient fill in SVG on ${kind}: ${fillAttr}`).toBe(false);
        }

        for (const textEl of Array.from(svg!.querySelectorAll("text"))) {
          const txt = (textEl.textContent || "").replace(/\s+/g, " ").trim();
          if (!txt) continue;
          const xAttr = textEl.getAttribute("x");
          if (xAttr === null) continue;
          const x = Number(xAttr);
          if (Number.isNaN(x)) continue;
          expect(x, `Text x < 0 on ${kind}: "${txt}"`).toBeGreaterThanOrEqual(0);
          expect(x, `Text x > viewBox width on ${kind}: "${txt}"`).toBeLessThanOrEqual(vbW);

          const xform = `${textEl.getAttribute("transform") || ""} ${textEl.parentElement?.getAttribute("transform") || ""}`;
          if (xform.includes("rotate(")) continue;

          const fsAttr = Number(textEl.getAttribute("font-size") || textEl.style.fontSize || "12") || 12;
          const ta = textEl.getAttribute("text-anchor") || "start";
          const estW = txt.length * fsAttr * 0.54;
          if (ta === "start") {
            expect(x + estW, `Start text overflow on ${kind} (vb=${vbW}, x=${x}, fs=${fsAttr}): "${txt}"`).toBeLessThanOrEqual(vbW + 12);
          } else if (ta === "middle") {
            expect(x - estW / 2, `Middle left overflow on ${kind}: "${txt}"`).toBeGreaterThanOrEqual(-12);
            expect(x + estW / 2, `Middle right overflow on ${kind}: "${txt}"`).toBeLessThanOrEqual(vbW + 12);
          }
        }
      };

      inspectSvg();
      const tabs = Array.from(mounted.container.querySelectorAll('[role="tab"]'));
      for (const tab of tabs) {
        clickElement(tab);
        inspectSvg();
      }
      mounted.unmount();
    }
  });
});
