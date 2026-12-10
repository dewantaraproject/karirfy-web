import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider, useKarirfyData } from "../../contexts/KarirfyDataContext";
import { MistakeBankView } from "../../components/mistakes/MistakeBankView";
import { QuestionDiscussion } from "../../components/quiz/QuestionDiscussion";
import { QuestionMatrix } from "../../components/quiz/QuestionMatrix";
import { QuestionStructuredStem } from "../../components/quiz/QuestionStructuredStem";
import { QuestionVisual } from "../../components/quiz/QuestionVisual";
import { RichMathText } from "../../components/quiz/RichMathText";
import { WebQuizResults } from "../../components/quiz/WebQuizResults";
import { WebQuizRunner } from "../../components/quiz/WebQuizRunner";
import { toLocalISO } from "../curriculumRoadmap";
import { saveSavedQuestions } from "../mistakeBankService";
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

const PROMPT_ROUTE_GUDANG: QuestionItem = {
  id: "upg-route-gudang",
  type: "Verbal Reasoning",
  category: "TIU Verbal - Penalaran Analitis Rute & Jalur",
  question:
    "Distribusi logistik antargudang melayani lima titik (K, L, M, N, P): jalur dua arah K ↔ L dan M ↔ N; jalur satu arah L → M, M → P, N → P, K → N, dan P → L. Kurir berangkat dari Gudang K menuju Gudang P dengan syarat maksimal 3 segmen, wajib melewati Gudang M, dan tidak boleh melewati Gudang N. Lintasan manakah yang memenuhi seluruh syarat?",
  options: [
    { id: "a", text: "K → L → M → P" },
    { id: "b", text: "K → N → M → P" },
    { id: "c", text: "K → M → P" },
    { id: "d", text: "K → L → P" },
    { id: "e", text: "K → N → P" },
  ],
  correct: "a",
  discussion:
    "1. Dari Gudang K tersedia K → L dan K → N. Karena N dilarang, langkah pertama wajib K → L.\n2. Lintasan sah adalah K → L → M → P.",
};

const PROMPT_DERET_PECAHAN: QuestionItem = {
  id: "upg-deret-pecahan",
  type: "Quantitative Reasoning",
  category: "TIU Numerik - Deret Pecahan",
  question:
    "Tentukan pecahan yang paling tepat untuk melanjutkan barisan berikut:\n2/3, 5/7, 10/13, 17/21, 26/31, ...",
  options: [
    { id: "a", text: "35/41" },
    { id: "b", text: "36/43" },
    { id: "c", text: "37/41" },
    { id: "d", text: "39/43" },
    { id: "e", text: "37/43" },
  ],
  correct: "e",
  discussion:
    "1. Pembilang bertambah +3, +5, +7, +9, +11 sehingga 26 + 11 = 37.\n2. Penyebut bertambah +4, +6, +8, +10, +12 sehingga 31 + 12 = 43. Kunci 37/43.",
};

const PROMPT_TABEL_UNIT: QuestionItem = {
  id: "upg-tabel-unit",
  type: "Quantitative Reasoning",
  category: "TIU Numerik - Tabel Pernyataan",
  question:
    "Perhatikan rekap kinerja empat unit layanan berikut:\nUnit | Pagu (Rp juta) | Realisasi (Rp juta) | Berkas Selesai\nU1 | 200 | 180 | 360\nU2 | 250 | 200 | 500\nU3 | 150 | 135 | 270\nU4 | 300 | 270 | 600\nTinjaulah empat pernyataan berikut:\n(I) Persentase realisasi anggaran U2 adalah yang terendah.\n(II) Biaya rata-rata per berkas selesai pada U2 adalah yang paling efisien.\n(III) Total realisasi anggaran U1 dan U3 lebih kecil dari pagu U4.\n(IV) Selisih pagu dan realisasi terbesar berada pada unit U4.\nManakah kombinasi pernyataan yang benar berdasarkan tabel tersebut?",
  options: [
    { id: "a", text: "Pernyataan (I), (II), dan (III) saja." },
    { id: "b", text: "Pernyataan (I) dan (IV) saja." },
    { id: "c", text: "Pernyataan (II), (III), dan (IV) saja." },
    { id: "d", text: "Pernyataan (I) dan (II) saja." },
    { id: "e", text: "Semua pernyataan (I), (II), (III), dan (IV) benar." },
  ],
  correct: "d",
  discussion:
    "1. Realisasi U2 = 200/250 = 80% paling rendah (BENAR).\n2. Biaya per berkas U2 = 0,40 jt paling efisien (BENAR).",
};

const PROMPT_PQR_AKAR: QuestionItem = {
  id: "upg-pqr-akar",
  type: "TIU Perbandingan Kuantitatif",
  category: "TIU Numerik - Perbandingan Kuantitatif 3 Data",
  question:
    "Diketahui tiga bilangan P = akar(18) + akar(8), Q = akar(50), dan R = akar(26) + 2. Manakah hubungan yang tepat di antara P, Q, dan R?",
  options: [
    { id: "a", text: "R < P = Q" },
    { id: "b", text: "P < Q < R" },
    { id: "c", text: "P = Q = R" },
    { id: "d", text: "Q < P < R" },
    { id: "e", text: "P = Q < R" },
  ],
  correct: "e",
  discussion:
    "1. Sederhanakan P: akar(18) + akar(8) = 3 akar(2) + 2 akar(2) = 5 akar(2) = akar(50) = Q.\n2. R^2 = (akar(26) + 2)^2 = 30 + 4 akar(26) > 50 = Q^2, jadi P = Q < R.",
};

const PROMPT_TABEL_ARMADA: QuestionItem = {
  id: "upg-tabel-armada",
  type: "TIU Perbandingan Kuantitatif",
  category: "TIU Numerik - Kombinasi Optimal",
  question:
    "Panitia logistik harus mengirim minimal 150 kotak bantuan dengan pilihan armada berikut:\nArmada | Kapasitas (kotak) | Biaya Sewa | Stok Maksimal\nTruk | 60 | Rp900.000 | 2 unit\nVan | 40 | Rp650.000 | 4 unit\nMobil Box | 25 | Rp470.000 | 4 unit\nKombinasi armada manakah yang memenuhi kebutuhan minimal 150 kotak dengan total biaya sewa paling murah?",
  options: [
    { id: "a", text: "1 Truk, 1 Van, dan 2 Mobil Box" },
    { id: "b", text: "2 Truk dan 1 Van" },
    { id: "c", text: "4 Van tanpa Truk dan Mobil Box" },
    { id: "d", text: "1 Truk, 2 Van, dan 1 Mobil Box" },
    { id: "e", text: "2 Van dan 3 Mobil Box" },
  ],
  correct: "b",
  discussion:
    "1. 2 Truk + 1 Van memberi kapasitas 160 kotak dengan total biaya Rp2.450.000.",
};

const PROMPT_MATRIX_3X3: QuestionItem = {
  id: "upg-matrix-3x3",
  type: "Numerical Matrix",
  category: "TIU Numerik - Matriks Angka 3x3",
  question: "Perhatikan pola bilangan pada matriks 3x3 berikut. Tentukan nilai yang hilang:",
  matrixData: [
    [4, 5, 20],
    [6, 3, 18],
    [7, 8, "?"],
  ],
  options: [
    { id: "a", text: "48" },
    { id: "b", text: "52" },
    { id: "c", text: "56" },
    { id: "d", text: "64" },
    { id: "e", text: "72" },
  ],
  correct: "c",
  discussion: "Setiap baris berlaku kolom 1 x kolom 2 = kolom 3. Maka 7 x 8 = 56.",
};

const PROMPT_TABEL_POLA_QMARK: QuestionItem = {
  id: "upg-tabel-qmark",
  type: "Quantitative Reasoning",
  category: "TIU Numerik - Pola Bilangan Tabel",
  question:
    "Perhatikan tabel pola bilangan berikut:\nX | Y | Z\n4 | 5 | 23\n7 | 2 | 20\n6 | 4 | 24\n8 | 3 | ?\nNilai pengganti (?) adalah ...",
  options: [
    { id: "a", text: "22" },
    { id: "b", text: "23" },
    { id: "c", text: "24" },
    { id: "d", text: "27" },
    { id: "e", text: "25" },
  ],
  correct: "e",
  discussion: "Z = 2X + 3Y = 2(8) + 3(3) = 25.",
};

describe("Module-style Jewel Glass Quiz Visuals Upgrade", () => {
  it("renders all 5 screenshot stem structures with phase tones, zero duplicate raw pipes, crisp radicals/fractions, and route pills", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    // 1. Route Gudang K-L-M-N-P -> c-sapphire + SVG route graph + route pills
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_ROUTE_GUDANG} />);
    });
    const routeStem = container.querySelector(".qv-stem") as HTMLElement;
    expect(routeStem?.dataset.phaseTone).toBe("c-sapphire");
    const svg = container.querySelector("svg.qv-graph-svg");
    expect(svg).toBeTruthy();
    expect(svg?.getAttribute("viewBox")).toBe("0 0 360 220");
    expect(container.querySelectorAll(".qv-graph-node").length).toBe(5);
    expect(container.querySelector(".qv-gn-start")?.textContent).toBe("K");
    expect(container.querySelector(".qv-gn-goal")?.textContent).toBe("P");
    expect(container.querySelector(".qv-gn-must")?.textContent).toBe("M");
    expect(container.querySelector(".qv-gn-ban")?.textContent).toBe("N");
    expect(container.querySelectorAll("path.qv-graph-edge").length).toBeGreaterThanOrEqual(5);
    expect(container.querySelectorAll("marker").length).toBeGreaterThanOrEqual(1);
    expect(container.textContent).toContain("Maks. 3 segmen");
    expect(container.textContent).toContain("Wajib M");
    expect(container.textContent).toContain("Dilarang N");

    act(() => {
      root.render(<RichMathText text="K → L → M → P" allowRoutePills />);
    });
    const pills = Array.from(container.querySelectorAll(".q-route-pill")).map((el) => el.textContent);
    expect(pills).toEqual(["K", "L", "M", "P"]);

    // 2. Deret Pecahan 2/3, 5/7, 10/13, 17/21, 26/31, ... -> c-rose + stacked fractions + ? tile
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_DERET_PECAHAN} />);
    });
    expect((container.querySelector(".qv-stem") as HTMLElement)?.dataset.phaseTone).toBe("c-rose");
    const seqTiles = container.querySelectorAll(".qv-seq-tile");
    expect(seqTiles.length).toBe(6);
    expect(container.querySelectorAll(".qv-seq-tile .q-frac").length).toBe(5);
    expect(seqTiles[5]?.classList.contains("is-query")).toBe(true);
    expect(seqTiles[5]?.textContent?.trim()).toBe("?");

    // 3. Tabel Unit Pagu/Realisasi + Pernyataan (I)..(IV) -> c-dune + table + statements, zero raw pipes
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_TABEL_UNIT} />);
    });
    expect((container.querySelector(".qv-stem") as HTMLElement)?.dataset.phaseTone).toBe("c-dune");
    expect(container.querySelectorAll(".qv-table thead th").length).toBe(4);
    expect(container.querySelectorAll(".qv-table tbody tr").length).toBe(4);
    expect(container.querySelectorAll(".qv-stmt-row").length).toBe(4);
    expect(container.textContent).not.toContain("|");

    // 4. P/Q/R akar(18) + akar(8) -> c-mauve + 3 quantity cards + SVG radical hooks + discussion radicals
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_PQR_AKAR} />);
    });
    expect((container.querySelector(".qv-stem") as HTMLElement)?.dataset.phaseTone).toBe("c-mauve");
    const qCards = container.querySelectorAll(".qv-quant-card");
    expect(qCards.length).toBe(3);
    expect(Array.from(container.querySelectorAll(".qv-quant-badge")).map((el) => el.textContent)).toEqual([
      "P",
      "Q",
      "R",
    ]);
    expect(container.querySelectorAll(".q-radical .q-radicand").length).toBe(4);
    expect(container.querySelectorAll("svg.q-radical-hook").length).toBe(4);
    expect(container.textContent).not.toContain("akar(");

    act(() => {
      root.render(<QuestionDiscussion question={PROMPT_PQR_AKAR} userAnswer="e" />);
    });
    expect((container.querySelector(".question-discussion") as HTMLElement)?.dataset.phaseTone).toBe(
      "c-mauve",
    );
    expect(container.querySelectorAll(".q-radical .q-radicand").length).toBeGreaterThanOrEqual(4);
    expect(container.textContent).not.toContain("akar(");

    // 5. Tabel Armada Logistik -> c-dune + table + zero raw pipes
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_TABEL_ARMADA} />);
    });
    expect((container.querySelector(".qv-stem") as HTMLElement)?.dataset.phaseTone).toBe("c-dune");
    expect(container.querySelectorAll(".qv-table tbody tr").length).toBe(3);
    expect(container.textContent).toContain("Rp900.000");
    expect(container.textContent).not.toContain("|");

    // 6. Tabel pola bilangan `?` -> c-sapphire + .qv-qmark-chip
    act(() => {
      root.render(<QuestionStructuredStem question={PROMPT_TABEL_POLA_QMARK} />);
    });
    expect((container.querySelector(".qv-stem") as HTMLElement)?.dataset.phaseTone).toBe("c-sapphire");
    expect(container.querySelector(".qv-qmark-chip")?.textContent?.trim()).toBe("?");
    expect(container.textContent).not.toContain("|");

    act(() => root.unmount());
    container.remove();
  });

  it("renders centered Sapphire Jewel Glass 3x3 matrix and verifies CSS centering & mixed inline math", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<QuestionVisual question={PROMPT_MATRIX_3X3} theme="dark" />);
    });
    const matrixWrap = container.querySelector(".qv-matrix-wrap") as HTMLElement;
    expect(matrixWrap).toBeTruthy();
    expect(matrixWrap.dataset.phaseTone).toBe("c-sapphire");
    expect(container.querySelector("table.glass.matrix-grid")).toBeTruthy();
    expect(container.querySelectorAll(".matrix-grid .matrix-cell").length).toBe(9);
    expect(container.querySelector(".matrix-grid .matrix-cell.qmark")?.textContent?.trim()).toBe("?");

    act(() => {
      root.render(<QuestionMatrix rows={PROMPT_MATRIX_3X3.matrixData!} />);
    });
    expect((container.querySelector(".qv-matrix-wrap") as HTMLElement)?.dataset.phaseTone).toBe(
      "c-sapphire",
    );

    // Mixed fraction, nested radical, prefix radical, and exponent
    act(() => {
      root.render(<RichMathText text="4 1/3 + 12 akar(2) + akar(64 + 36) + x^2" />);
    });
    expect(container.querySelector(".q-frac-whole")?.textContent?.trim()).toBe("4");
    expect(container.querySelector(".q-frac-num")?.textContent?.trim()).toBe("1");
    expect(container.querySelector(".q-frac-den")?.textContent?.trim()).toBe("3");
    expect(container.querySelectorAll(".q-radical").length).toBe(2);
    expect(container.querySelector("svg.q-radical-hook path")?.getAttribute("vector-effect")).toBe(
      "non-scaling-stroke",
    );
    expect(container.querySelector(".q-radical-prefix")?.textContent).toBe("12");
    expect(container.querySelector("sup")?.textContent).toBe("²");

    // Dedicated formula spotlight renders cleanly without duplicating the full expression in .qv-prose
    act(() => {
      root.render(
        <QuestionStructuredStem
          question={{
            type: "Quantitative Reasoning",
            category: "TIU Numerik - Hitung Cepat",
            question:
              "Hitung hasil paling tepat dari [(1/(1x2) + 1/(2x3)) x 6] - akar(21 + akar(13 + akar(9))) = ...",
          }}
        />,
      );
    });
    expect(container.querySelector(".qv-prose")?.textContent).toBe("Hitung hasil paling tepat dari:");
    expect(container.querySelectorAll(".qv-formula-expr .q-radical").length).toBe(3);

    // Verify CSS rules center .matrix-grid and style .qv-stem / .q-radical
    const indexCss = fs.readFileSync(path.resolve(__dirname, "../../index.css"), "utf8");
    expect(indexCss).toMatch(/\.matrix-grid\s*\{[^}]*width:\s*auto;[^}]*margin:\s*14px auto;/s);
    const qvCss = fs.readFileSync(
      path.resolve(__dirname, "../../styles/questionVisual.css"),
      "utf8",
    );
    expect(qvCss).toContain(".qv-graph-svg");
    expect(qvCss).toContain("var(--phase-grad");
    expect(qvCss).toContain(".q-radicand");

    act(() => root.unmount());
    container.remove();
  });

  it("wires QuestionStructuredStem, route pills, split-pane layout, and 3x3 matrix cleanly inside WebQuizRunner and WebQuizResults", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const questions = [
      PROMPT_ROUTE_GUDANG,
      PROMPT_DERET_PECAHAN,
      PROMPT_TABEL_UNIT,
      PROMPT_PQR_AKAR,
      PROMPT_TABEL_ARMADA,
      PROMPT_MATRIX_3X3,
    ];

    const UpgradeHarness: React.FC = () => {
      const { startQuizSession } = useKarirfyData();
      return (
        <div>
          <button
            type="button"
            data-testid="launch-upgrade-quiz"
            onClick={() =>
              startQuizSession({
                category: "Latihan Visual TIU 2026",
                title: "Latihan Visual TIU 2026",
                totalQuestions: questions.length,
                timeLimit: 15,
                source: "exercise",
                customQuestions: questions,
              })
            }
          >
            Launch Upgrade Quiz
          </button>
          <WebQuizRunner />
          <WebQuizResults />
        </div>
      );
    };

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>
              <UpgradeHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    await act(async () => {
      (container.querySelector('[data-testid="launch-upgrade-quiz"]') as HTMLButtonElement).click();
    });

    // Q1: Route Gudang -> SVG graph + route option pills + split-pane layout
    expect(document.body.querySelector("svg.qv-graph-svg")).toBeTruthy();
    expect(
      document.body.querySelector(".grid.grid-cols-1.lg\\:grid-cols-\\[minmax\\(0\\,1\\.08fr\\)_minmax\\(0\\,0\\.92fr\\)\\]"),
    ).toBeTruthy();
    expect(document.body.querySelectorAll('[role="radiogroup"] .q-route-pill').length).toBeGreaterThanOrEqual(12);
    expect(document.body.querySelector('[role="radiogroup"]')?.getAttribute("data-phase-tone")).toBe(
      "c-sapphire",
    );

    const nextBtn = () =>
      Array.from(document.body.querySelectorAll("button")).find((b) =>
        b.textContent?.includes("Berikutnya"),
      ) as HTMLButtonElement;

    // Q2: Deret Pecahan
    await act(async () => nextBtn().click());
    expect(document.body.querySelectorAll(".qv-seq-tile").length).toBe(6);

    // Q3: Tabel Unit + Statements (zero raw pipes) + split-pane layout
    await act(async () => nextBtn().click());
    expect(document.body.querySelectorAll(".qv-table tbody tr").length).toBe(4);
    expect(document.body.querySelectorAll(".qv-stmt-row").length).toBe(4);
    expect(
      document.body.querySelector(".grid.grid-cols-1.lg\\:grid-cols-\\[minmax\\(0\\,1\\.08fr\\)_minmax\\(0\\,0\\.92fr\\)\\]"),
    ).toBeTruthy();

    // Q4: P/Q/R akar(18)
    await act(async () => nextBtn().click());
    expect(document.body.querySelectorAll(".qv-quant-card").length).toBe(3);
    expect(document.body.querySelectorAll(".q-radicand").length).toBeGreaterThanOrEqual(4);

    // Q5: Tabel Armada
    await act(async () => nextBtn().click());
    expect(document.body.querySelectorAll(".qv-table tbody tr").length).toBe(3);

    // Q6: Centered 3x3 Matrix
    await act(async () => nextBtn().click());
    expect(document.body.querySelector(".qv-matrix-wrap")).toBeTruthy();
    expect(document.body.querySelector("table.glass.matrix-grid")).toBeTruthy();

    // Finish session & verify WebQuizResults expanded review renders structured visual
    const finishBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Kumpulkan Jawaban"),
    ) as HTMLButtonElement;
    await act(async () => finishBtn.click());
    const confirmBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Ya, Nilai Sekarang"),
    ) as HTMLButtonElement;
    await act(async () => confirmBtn.click());

    expect(document.body.textContent).toContain("Pembahasan & Review");
    // Item 0 (Route Gudang) starts expanded in WebQuizResults
    expect(document.body.querySelector("svg.qv-graph-svg")).toBeTruthy();

    act(() => root.unmount());
    container.remove();
  });

  it("renders structured visuals and rich inline math in MistakeBankView when expanded", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const today = toLocalISO(new Date());
    saveSavedQuestions({
      [PROMPT_PQR_AKAR.id]: {
        id: PROMPT_PQR_AKAR.id,
        question: PROMPT_PQR_AKAR,
        isMistake: true,
        isBookmarked: false,
        lastUserAnswer: "a",
        failureReason: "wrong",
        wrongCount: 1,
        updatedAt: new Date().toISOString(),
        srsStage: 0,
        nextReviewAt: today,
      },
    });

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>
              <MistakeBankView embedded />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    // Collapsed card uses RichMathText (no raw akar(18))
    expect(container.querySelectorAll(".q-radicand").length).toBeGreaterThanOrEqual(4);
    expect(container.textContent).not.toContain("akar(");

    // Expand card -> renders QuestionStructuredStem (.qv-quant-card) and QuestionDiscussion
    const toggleBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Lihat Soal & Pembahasan"),
    ) as HTMLButtonElement;
    expect(toggleBtn).toBeTruthy();
    await act(async () => toggleBtn.click());

    expect(container.querySelectorAll(".qv-quant-card").length).toBe(3);
    expect(container.querySelector(".question-discussion")).toBeTruthy();

    act(() => root.unmount());
    container.remove();
  });
});
