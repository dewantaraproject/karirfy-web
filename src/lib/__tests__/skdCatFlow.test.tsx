import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider, useKarirfyData } from "../../contexts/KarirfyDataContext";
import { WebQuizRunner } from "../../components/quiz/WebQuizRunner";
import { WebQuizResults } from "../../components/quiz/WebQuizResults";
import { QuestionDiscussion } from "../../components/quiz/QuestionDiscussion";
import { QuestionVisual } from "../../components/quiz/QuestionVisual";
import { visualExerciseBank } from "../../data/questionBank/visualExercises";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import type { QuestionItem } from "../../types";

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
  if (typeof globalThis.ResizeObserver === "undefined") {
    globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
    };
  }
  window.HTMLElement.prototype.scrollTo = () => {};
});

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

const SAMPLE_SKD_QUESTIONS: QuestionItem[] = [
  {
    id: "skd-twk-1",
    type: "National Foundation",
    category: "TWK - Integritas",
    question: "Contoh soal TWK integritas ASN dalam pengadaan publik.",
    options: [
      { id: "a", text: "Opsi A" },
      { id: "b", text: "Opsi B" },
      { id: "c", text: "Opsi C" },
      { id: "d", text: "Opsi D" },
      { id: "e", text: "Opsi E" },
    ],
    correct: "b",
    discussion: "Penjelasan TWK integritas.",
  },
  {
    id: "skd-tiu-1",
    type: "Abstract Reasoning",
    category: "Figural - Matriks 3x3",
    question: "Contoh soal TIU figural.",
    options: [
      { id: "a", text: "Gambar A" },
      { id: "b", text: "Gambar B" },
      { id: "c", text: "Gambar C" },
      { id: "d", text: "Gambar D" },
      { id: "e", text: "Gambar E" },
    ],
    correct: "a",
    discussion: "Penjelasan TIU figural.",
  },
  {
    id: "skd-tkp-1",
    type: "Work Personality",
    category: "TKP - Pelayanan Publik",
    question: "Contoh soal TKP pelayanan publik 1.",
    options: [
      { id: "a", text: "Tindakan 3 poin" },
      { id: "b", text: "Tindakan 5 poin terbaik" },
      { id: "c", text: "Tindakan 1 poin terendah" },
      { id: "d", text: "Tindakan 4 poin baik" },
      { id: "e", text: "Tindakan 2 poin kurang" },
    ],
    correct: "b",
    scores: { b: 5, d: 4, a: 3, e: 2, c: 1 },
    discussion: "Penjelasan bobot TKP pelayanan publik.",
  },
  {
    id: "skd-tkp-2",
    type: "Situational Judgement",
    category: "TKP - Anti Radikalisme",
    question: "Contoh soal TKP anti radikalisme 2.",
    options: [
      { id: "a", text: "Opsi 1" },
      { id: "b", text: "Opsi 2" },
      { id: "c", text: "Opsi 3" },
      { id: "d", text: "Opsi 4" },
      { id: "e", text: "Opsi 5" },
    ],
    correct: "c",
    scores: { c: 5, a: 4, d: 3, b: 2, e: 1 },
    discussion: "Penjelasan bobot TKP anti radikalisme.",
  },
];

const SkdHarness: React.FC = () => {
  const { startQuizSession } = useKarirfyData();
  return (
    <div>
      <button
        type="button"
        data-testid="launch-skd"
        onClick={() =>
          startQuizSession({
            category: "Simulasi Penuh SKD CPNS (110 Soal)",
            title: "Simulasi Penuh SKD CPNS (110 Soal)",
            totalQuestions: SAMPLE_SKD_QUESTIONS.length,
            timeLimit: 100,
            source: "exercise",
            isDailySprint: true,
            customQuestions: SAMPLE_SKD_QUESTIONS,
            cpnsQuotaTrack: "umum",
          })
        }
      >
        Launch SKD
      </button>
      <WebQuizRunner />
      <WebQuizResults />
    </div>
  );
};

describe("CPNS SKD CAT runner, blank-TKP warning, results, and 5->1 TKP discussion UI", () => {
  it("renders TWK/TIU/TKP tabs, Indonesian subtest labels, blank-TKP submit warning, and full SKD results with 5->1 TKP ranking", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>
              <SkdHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    const launchBtn = container.querySelector('[data-testid="launch-skd"]') as HTMLButtonElement;
    await act(async () => {
      launchBtn.click();
    });

    // Q1 (TWK): Indonesian badge, +5/0 rule, and subtest navigation tabs in Peta Soal (SpatialPopupSheet portals to document.body)
    const runnerText = document.body.textContent || "";
    expect(runnerText).toContain("TWK · Pancasila & Pilar Negara");
    expect(runnerText).toContain("Benar +5 · Salah 0");
    expect(runnerText).toContain("TWK 0/1");
    expect(runnerText).toContain("TIU 0/1");
    expect(runnerText).toContain("TKP 0/2");

    // Answer Q1 (TWK) correctly -> option B
    const optB = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Opsi B"),
    );
    expect(optB).toBeTruthy();
    await act(async () => {
      optB!.click();
    });

    // Jump to Q3 (TKP) via number button "3"
    const btn3 = Array.from(document.body.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "3",
    );
    expect(btn3).toBeTruthy();
    await act(async () => {
      btn3!.click();
    });

    const tkpViewText = document.body.textContent || "";
    expect(tkpViewText).toContain("TKP · Pelayanan & Profesionalisme");
    expect(tkpViewText).toContain("Skala 1-5 · Kosong 0");

    // Pick option D (4 points) on TKP Q3, leave TKP Q4 blank!
    const optD = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Tindakan 4 poin baik"),
    );
    expect(optD).toBeTruthy();
    await act(async () => {
      optD!.click();
    });

    // Open submit confirmation modal
    const finishBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Selesaikan & Nilai"),
    );
    expect(finishBtn).toBeTruthy();
    await act(async () => {
      finishBtn!.click();
    });

    const modalText = document.body.textContent || "";
    expect(modalText).toContain("Masih ada 1 soal TKP yang belum dijawab");
    expect(modalText).toContain("bernilai 1 sampai 5 poin");

    // Submit session
    const confirmBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Ya, Nilai Sekarang"),
    );
    expect(confirmBtn).toBeTruthy();
    await act(async () => {
      confirmBtn!.click();
    });

    // Verify Results sheet: SKD subtests, tie-breaker scaleNote, tier benchmarks, and TKP pt badges
    const resultsText = document.body.textContent || "";
    expect(resultsText).toContain("TWK (1 soal)");
    expect(resultsText).toContain("TIU (1 soal)");
    expect(resultsText).toContain("TKP (2 soal)");
    expect(resultsText).toContain("TKP -> TIU -> TWK");
    expect(resultsText).toContain("Cum Laude/Diaspora");
    expect(resultsText).toContain("Disabilitas/Papua");
    expect(resultsText).toContain("4/5 pt");
    expect(resultsText).toContain("Kosong (0 pt)");

    act(() => root.unmount());
    container.remove();
  });

  it("renders QuestionDiscussion 5->1 weighted option ranking in descending point order with Pilihanmu badge", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<QuestionDiscussion question={SAMPLE_SKD_QUESTIONS[2]} userAnswer="d" />);
    });

    const text = container.textContent || "";
    expect(text).toContain("Urutan Bobot Opsi (Skala 5 ke 1)");
    expect(text).toContain("Pilihan Anda mendapat 4 dari 5 poin");
    expect(text).toContain("Pilihanmu");

    const ptsOrder = Array.from(container.querySelectorAll(".q-tkp-pts")).map((el) =>
      el.textContent?.trim(),
    );
    expect(ptsOrder).toEqual(["5 pt", "4 pt", "3 pt", "2 pt", "1 pt"]);

    act(() => root.unmount());
    container.remove();
  });

  it("renders all 7 Wave-2 interactive visual components cleanly across dark and light themes", () => {
    const samples = [
      ...visualExerciseBank["Aljabar"],
      ...visualExerciseBank["Penalaran Analitis & Data"],
    ];
    const targetKinds = [
      "number-pyramid",
      "function-machine",
      "step-pattern",
      "line-trend",
      "stacked-bars",
      "floor-plan",
      "matrix-heatmap",
    ] as const;

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    for (const kind of targetKinds) {
      const q = samples.find((item) => item.visual?.kind === kind);
      expect(q).toBeDefined();
      for (const theme of ["dark", "light"] as const) {
        act(() => {
          root.render(<QuestionVisual question={q!} theme={theme} />);
        });
        expect((container.textContent || "").trim().length).toBeGreaterThan(5);
      }
    }

    act(() => root.unmount());
    container.remove();
  });
});
