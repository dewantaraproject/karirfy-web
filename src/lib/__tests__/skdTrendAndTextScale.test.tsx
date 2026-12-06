import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, describe, expect, it, vi } from "vitest";
import { ThemeProvider, useTheme } from "../../contexts/ThemeContext";
import { SkdScoreTrendCard } from "../../components/dashboard/SkdScoreTrendCard";
import {
  MODULE_PROGRESS_STORAGE_KEY,
  loadModuleProgress,
  setModuleReaderFontSize,
} from "../moduleProgressService";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import { buildSkdTryoutTrend, getSkdQuotaThresholds } from "../statsAnalytics";
import { EMPTY_PREPARATION, type PreparationState } from "../studyPreparation";
import { mergePreparationStates } from "../studyVaultSyncService";
import type { SkdTryoutHistoryEntry } from "../../types";

vi.mock("recharts", async () => {
  const actual = await vi.importActual<typeof import("recharts")>("recharts");
  return {
    ...actual,
    ResponsiveContainer: ({ children }: { children: React.ReactNode }) => (
      <div data-testid="recharts-box" style={{ width: 600, height: 220 }}>
        {children}
      </div>
    ),
  };
});

afterEach(() => {
  localStorage.clear();
  delete document.documentElement.dataset.textScale;
  delete document.documentElement.dataset.quizFont;
});

function ThemeScaleProbe() {
  const { textScale, setTextScale, cycleTextScale } = useTheme();
  return (
    <div>
      <span data-testid="scale-val">{textScale}</span>
      <button type="button" data-testid="set-lg" onClick={() => setTextScale("lg")}>
        LG
      </button>
      <button type="button" data-testid="cycle-btn" onClick={cycleTextScale}>
        Cycle
      </button>
    </div>
  );
}

describe("ThemeContext Unified Global Text Scaling", () => {
  it("syncs dataset.textScale, localStorage, and MODULE_PROGRESS_EVENT without mutating moduleProgress on mount", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <ThemeProvider>
          <ThemeScaleProbe />
        </ThemeProvider>,
      );
    });

    expect(container.querySelector('[data-testid="scale-val"]')?.textContent).toBe("md");
    expect(document.documentElement.dataset.textScale).toBe("md");
    expect(document.documentElement.dataset.quizFont).toBe("md");
    expect(localStorage.getItem(MODULE_PROGRESS_STORAGE_KEY)).toBeNull();

    act(() => {
      (container.querySelector('[data-testid="set-lg"]') as HTMLButtonElement).click();
    });

    expect(container.querySelector('[data-testid="scale-val"]')?.textContent).toBe("lg");
    expect(document.documentElement.dataset.textScale).toBe("lg");
    expect(document.documentElement.dataset.quizFont).toBe("lg");
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.quizFontSize)).toBe("lg");
    expect(loadModuleProgress().readerFontSize).toBe("lg");

    act(() => {
      setModuleReaderFontSize("sm");
    });

    expect(container.querySelector('[data-testid="scale-val"]')?.textContent).toBe("sm");
    expect(document.documentElement.dataset.textScale).toBe("sm");

    act(() => {
      (container.querySelector('[data-testid="cycle-btn"]') as HTMLButtonElement).click();
    });

    expect(container.querySelector('[data-testid="scale-val"]')?.textContent).toBe("md");
    expect(loadModuleProgress().readerFontSize).toBe("md");

    act(() => {
      root.unmount();
    });
    container.remove();
  });
});

describe("buildSkdTryoutTrend & Vault Sync Merge", () => {
  it("evaluates BKN passing grade thresholds for umum, cumlaude_diaspora, and disabilitas_papua", () => {
    expect(getSkdQuotaThresholds("umum")).toEqual({ twk: 65, tiu: 80, tkp: 166, total: 311 });
    expect(getSkdQuotaThresholds("cumlaude_diaspora")).toEqual({
      twk: 0,
      tiu: 85,
      tkp: 0,
      total: 311,
    });
    expect(getSkdQuotaThresholds("disabilitas_papua")).toEqual({
      twk: 0,
      tiu: 60,
      tkp: 0,
      total: 286,
    });

    const entries: SkdTryoutHistoryEntry[] = [
      {
        id: "to-1",
        dateISO: "2026-12-01T08:00:00Z",
        title: "Tryout SKD CPNS Paket 1 (110 Soal)",
        twk: 95,
        tiu: 110,
        tkp: 175,
        total: 380,
        quotaTrack: "umum",
        passed: true,
        source: "official",
        updatedAt: "2026-12-01T08:00:00Z",
      },
      {
        id: "to-2",
        dateISO: "2026-12-04T08:00:00Z",
        title: "Tryout SKD CPNS Paket 2 (110 Soal)",
        twk: 60,
        tiu: 135,
        tkp: 195,
        total: 390,
        quotaTrack: "umum",
        passed: false,
        source: "official",
        updatedAt: "2026-12-04T08:00:00Z",
      },
    ];

    const umumTrend = buildSkdTryoutTrend({ skdHistory: entries, quotaTrack: "umum" });
    expect(umumTrend.points).toHaveLength(2);
    expect(umumTrend.points[0].passed).toBe(true);
    expect(umumTrend.points[1].passed).toBe(false);
    expect(umumTrend.bestTotal).toBe(390);
    expect(umumTrend.deltaTotal).toBe(10);
    expect(umumTrend.passCount).toBe(1);
    expect(umumTrend.passRate).toBe(50);

    const cumlaudeTrend = buildSkdTryoutTrend({
      skdHistory: entries,
      quotaTrack: "cumlaude_diaspora",
    });
    expect(cumlaudeTrend.points[1].passed).toBe(true);
    expect(cumlaudeTrend.passCount).toBe(2);
  });

  it("backfills from multi-subtest topicSessions and deduplicates against persisted skdHistory", () => {
    const trend = buildSkdTryoutTrend({
      skdHistory: [
        {
          id: "to-official",
          dateISO: "2026-12-05T10:00:00Z",
          title: "Tryout SKD CPNS Paket 1",
          twk: 100,
          tiu: 125,
          tkp: 185,
          total: 410,
          quotaTrack: "umum",
          passed: true,
          source: "official",
          updatedAt: "2026-12-05T10:00:00Z",
        },
      ],
      topicSessions: [
        {
          id: "to-official",
          date: "2026-12-05T10:00:00Z",
          topics: [
            { type: "National Foundation", correct: 20, total: 30, earnedPoints: 100, maxPoints: 150 },
            { type: "Quantitative Reasoning", correct: 25, total: 35, earnedPoints: 125, maxPoints: 175 },
            { type: "Situational Judgement", correct: 40, total: 45, earnedPoints: 185, maxPoints: 225 },
          ],
        },
        {
          id: "legacy-session",
          date: "2026-11-28T09:00:00Z",
          topics: [
            { type: "National Foundation", correct: 16, total: 30, earnedPoints: 80, maxPoints: 150 },
            { type: "Logical Reasoning", correct: 20, total: 35, earnedPoints: 100, maxPoints: 175 },
            { type: "Situational Judgement", correct: 35, total: 45, earnedPoints: 170, maxPoints: 225 },
          ],
        },
      ],
    });

    expect(trend.points).toHaveLength(2);
    expect(trend.points[0].id).toBe("legacy-session");
    expect(trend.points[0].total).toBe(350);
    expect(trend.points[1].id).toBe("to-official");
    expect(trend.deltaTotal).toBe(60);
  });

  it("merges skdHistory in mergePreparationStates by updatedAt and caps at 40 entries", () => {
    const localEntries: SkdTryoutHistoryEntry[] = Array.from({ length: 25 }, (_, i) => ({
      id: `loc-${i}`,
      dateISO: `2026-11-${String((i % 28) + 1).padStart(2, "0")}T10:00:00Z`,
      title: `Local ${i}`,
      twk: 80,
      tiu: 90,
      tkp: 170,
      total: 340,
      quotaTrack: "umum",
      passed: true,
      source: "official",
      updatedAt: `2026-11-${String((i % 28) + 1).padStart(2, "0")}T10:00:00Z`,
    }));

    const remoteEntries: SkdTryoutHistoryEntry[] = [
      {
        id: "loc-0",
        dateISO: "2026-12-06T12:00:00Z",
        title: "Updated Remote Zero",
        twk: 110,
        tiu: 140,
        tkp: 190,
        total: 440,
        quotaTrack: "umum",
        passed: true,
        source: "official",
        updatedAt: "2026-12-06T12:00:00Z",
      },
      ...Array.from({ length: 25 }, (_, i) => ({
        id: `rem-${i}`,
        dateISO: `2026-10-${String((i % 28) + 1).padStart(2, "0")}T10:00:00Z`,
        title: `Remote ${i}`,
        twk: 75,
        tiu: 85,
        tkp: 168,
        total: 328,
        quotaTrack: "umum" as const,
        passed: true,
        source: "official" as const,
        updatedAt: `2026-10-${String((i % 28) + 1).padStart(2, "0")}T10:00:00Z`,
      })),
    ];

    const localState: PreparationState = { ...EMPTY_PREPARATION, skdHistory: localEntries };
    const remoteState: PreparationState = { ...EMPTY_PREPARATION, skdHistory: remoteEntries };
    const merged = mergePreparationStates(localState, remoteState);

    expect(merged.skdHistory).toHaveLength(40);
    const updatedZero = merged.skdHistory?.find((item) => item.id === "loc-0");
    expect(updatedZero?.total).toBe(440);
    expect(updatedZero?.title).toBe("Updated Remote Zero");
  });
});

describe("SkdScoreTrendCard UI", () => {
  it("defaults to Tryout SKD (550) for CPNS, triggers CTA when empty, and switches tabs cleanly", () => {
    const onStartSkdTryout = vi.fn();
    const onStartExercise = vi.fn();
    const emptyTrend = buildSkdTryoutTrend({ quotaTrack: "umum" });

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <SkdScoreTrendCard
          compact
          skdTrend={emptyTrend}
          trajectory={[]}
          careerGoal="CPNS"
          onStartSkdTryout={onStartSkdTryout}
          onStartExercise={onStartExercise}
        />,
      );
    });

    expect(container.textContent).toContain("Tren Skor Tryout SKD CPNS");
    expect(container.textContent).toContain("Mulai Tryout SKD Paket 1");

    const ctaBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Mulai Tryout SKD Paket 1"),
    ) as HTMLButtonElement;
    act(() => {
      ctaBtn.click();
    });
    expect(onStartSkdTryout).toHaveBeenCalledTimes(1);

    const populatedTrend = buildSkdTryoutTrend({
      quotaTrack: "umum",
      skdHistory: [
        {
          id: "s1",
          dateISO: "2026-12-01T10:00:00Z",
          title: "Paket 1",
          twk: 85,
          tiu: 105,
          tkp: 170,
          total: 360,
          quotaTrack: "umum",
          passed: true,
          source: "official",
          updatedAt: "2026-12-01T10:00:00Z",
        },
        {
          id: "s2",
          dateISO: "2026-12-04T10:00:00Z",
          title: "Paket 2",
          twk: 95,
          tiu: 110,
          tkp: 175,
          total: 380,
          quotaTrack: "umum",
          passed: true,
          source: "official",
          updatedAt: "2026-12-04T10:00:00Z",
        },
      ],
    });

    act(() => {
      root.render(
        <SkdScoreTrendCard
          skdTrend={populatedTrend}
          trajectory={[
            {
              id: "t1",
              label: "S1",
              title: "Wawasan Kebangsaan",
              dateLabel: "4 Des",
              score: 80,
              correct: 8,
              total: 10,
              secPerQuestion: 35,
              attemptType: "exercise",
            },
          ]}
          careerGoal="CPNS"
          onStartSkdTryout={onStartSkdTryout}
          onStartExercise={onStartExercise}
        />,
      );
    });

    expect(container.textContent).toContain("380/550");
    expect(container.textContent).toContain("+20");
    expect(container.textContent).toContain("2/2 (100%)");

    const subtestBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Subtes"),
    ) as HTMLButtonElement;
    act(() => {
      subtestBtn.click();
    });
    expect(subtestBtn.getAttribute("aria-pressed")).toBe("true");

    const allSessionsTab = Array.from(container.querySelectorAll('[role="tab"]')).find((btn) =>
      btn.textContent?.includes("Semua Sesi (%)"),
    ) as HTMLButtonElement;
    act(() => {
      allSessionsTab.click();
    });
    expect(container.textContent).toContain("Tren Skor Semua Sesi");

    act(() => {
      root.unmount();
    });
    container.remove();
  });
});
