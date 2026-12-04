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
    expect(runnerText).toContain("TWK · Nasionalisme & Empat Konsensus");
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
    expect(tkpViewText).toContain("TKP · Pelayanan & Sosial Budaya");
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

  it("supports Mode Belajar instant feedback, option strikethrough, collapsible scratchpad, split-pane passage, pace pill, and TBS subtest tabs", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const longPassage =
      "Dalam dua tahun terakhir, pemerintah daerah memperluas jam operasional angkutan kota hingga pukul 22.00 dan memangkas tarif integrasi antar koridor secara bertahap di seluruh wilayah metropolitan. Pada periode pengamatan yang sama, survei mobilitas harian mencatat penurunan penggunaan kendaraan pribadi di koridor utama sebesar empat belas persen pada hari kerja, sementara keluhan waktu tunggu penumpang ikut berkurang drastis. Manakah pernyataan yang paling tepat dan tidak melampaui isi teks di atas?";

    const tbsStudyQuestions: QuestionItem[] = [
      {
        id: "tbs-v-1",
        type: "TBS Penalaran Verbal",
        category: "Verbal - Penalaran Wacana",
        question: longPassage,
        options: [
          { id: "a", text: "Penurunan kendaraan pribadi sepenuhnya karena tarif." },
          { id: "b", text: "Perluasan layanan berlangsung bersamaan dengan turunnya kendaraan pribadi." },
          { id: "c", text: "Seluruh warga sudah meninggalkan kendaraan pribadi." },
          { id: "d", text: "Kemacetan telah hilang total." },
        ],
        correct: "b",
        discussion: "Teks menyajikan korelasi periode waktu tanpa membuktikan sebab tunggal.",
      },
      {
        id: "tbs-q-1",
        type: "TBS Penalaran Kuantitatif",
        category: "Kuantitatif - Aljabar",
        question: "Jika 3x + 4 = 19, berapakah nilai 2x + 1?",
        options: [
          { id: "a", text: "9" },
          { id: "b", text: "11" },
          { id: "c", text: "13" },
          { id: "d", text: "15" },
        ],
        correct: "b",
        discussion: "3x = 15 sehingga x = 5, maka 2(5) + 1 = 11.",
      },
    ];

    const StudyHarness: React.FC = () => {
      const { startQuizSession } = useKarirfyData();
      return (
        <div>
          <button
            type="button"
            data-testid="launch-tbs-study"
            onClick={() =>
              startQuizSession({
                category: "Simulasi Penuh TBS LPDP",
                title: "Latihan TBS LPDP",
                totalQuestions: tbsStudyQuestions.length,
                timeLimit: 10,
                source: "exercise",
                instantFeedback: true,
                customQuestions: tbsStudyQuestions,
              })
            }
          >
            Launch TBS Study
          </button>
          <WebQuizRunner />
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
              <StudyHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    const launchBtn = container.querySelector('[data-testid="launch-tbs-study"]') as HTMLButtonElement;
    await act(async () => {
      launchBtn.click();
    });

    const initialText = document.body.textContent || "";
    expect(initialText).toContain("TBS · Penalaran Verbal");
    expect(initialText).toContain("Verbal 0/1");
    expect(initialText).toContain("Kuantitatif 0/1");
    expect(initialText).toContain("dtk / target");
    expect(initialText).toContain("Kosong (2)");

    // Open collapsible scratchpad
    const scratchBtn = document.body.querySelector('button[aria-label="Catatan coretan"]') as HTMLButtonElement;
    expect(scratchBtn).toBeTruthy();
    await act(async () => {
      scratchBtn.click();
    });
    expect(document.body.textContent || "").toContain("Kertas Buram / Corat-Coret Sesi Ini");

    // Strikethrough option A
    const strikeBtnA = document.body.querySelector('button[aria-label="Coret opsi A"]') as HTMLButtonElement;
    expect(strikeBtnA).toBeTruthy();
    await act(async () => {
      strikeBtnA.click();
    });
    expect(strikeBtnA.getAttribute("aria-pressed")).toBe("true");

    // Select option B -> instant feedback renders QuestionDiscussion immediately!
    const optB = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Perluasan layanan berlangsung bersamaan"),
    );
    expect(optB).toBeTruthy();
    await act(async () => {
      optB!.click();
    });

    const afterSelectText = document.body.textContent || "";
    expect(afterSelectText).toContain("Pembahasan");
    expect(afterSelectText).toContain("Kunci · B");
    expect(afterSelectText).toContain("Teks menyajikan korelasi periode waktu");

    act(() => root.unmount());
    container.remove();
  });

  it("shows BKN CAT Simpan & Lanjutkan, Lewati, Hapus Pilihan, and live Dijawab/Kosong counters on SKD assessment", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const AssessmentHarness: React.FC = () => {
      const { startQuizSession } = useKarirfyData();
      return (
        <div>
          <button
            type="button"
            data-testid="launch-cat-assess"
            onClick={() =>
              startQuizSession({
                category: "Tryout SKD CPNS Paket 1 (110 Soal)",
                title: "Tryout SKD CPNS Paket 1 (110 Soal)",
                totalQuestions: SAMPLE_SKD_QUESTIONS.length,
                timeLimit: 100,
                source: "assessment",
                customQuestions: SAMPLE_SKD_QUESTIONS,
                cpnsQuotaTrack: "umum",
              })
            }
          >
            Launch CAT
          </button>
          <WebQuizRunner />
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
              <AssessmentHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    const launchBtn = container.querySelector('[data-testid="launch-cat-assess"]') as HTMLButtonElement;
    await act(async () => {
      launchBtn.click();
    });

    expect(document.body.textContent || "").toContain("Dijawab 0/4");
    expect(document.body.textContent || "").toContain("Kosong 4");
    expect(document.body.textContent || "").toContain("Lewati");
    expect(document.body.textContent || "").not.toContain("Hapus Pilihan");

    const optB = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Opsi B"),
    );
    await act(async () => {
      optB!.click();
    });

    expect(document.body.textContent || "").toContain("Dijawab 1/4");
    expect(document.body.textContent || "").toContain("Kosong 3");
    expect(document.body.textContent || "").toContain("Simpan & Lanjutkan");
    const clearBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Hapus Pilihan"),
    );
    expect(clearBtn).toBeTruthy();

    await act(async () => {
      clearBtn!.click();
    });
    expect(document.body.textContent || "").toContain("Dijawab 0/4");
    expect(document.body.textContent || "").toContain("Lewati");

    act(() => root.unmount());
    container.remove();
  });

  it("hides question.category spoiler pill before answer lock and reveals Sub-topik only in QuestionDiscussion and WebQuizResults", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const spoilerQuestion: QuestionItem = {
      id: "twk-spoiler-guard-1",
      type: "National Foundation",
      category: "Gratifikasi & Pelaporan KPK (Pasal 12C)",
      question:
        "Seorang pejabat pengadaan menerima bingkisan bernilai tinggi dari rekanan setelah kontrak ditandatangani. Langkah paling tepat sesuai etika aparatur adalah:",
      options: [
        { id: "a", text: "Menyimpan bingkisan tersebut di ruang arsip unit tanpa pencatatan." },
        { id: "b", text: "Menolak secara santun atau melaporkannya melalui saluran resmi sesuai batas waktu ketentuan." },
        { id: "c", text: "Membagikan bingkisan kepada seluruh anggota tim agar tidak dinikmati sendiri." },
        { id: "d", text: "Mengembalikan bingkisan secara pribadi tanpa berita acara penerimaan." },
        { id: "e", text: "Menunggu evaluasi tahunan inspektorat sebelum menentukan status bingkisan." },
      ],
      correct: "b",
      discussion: "Pelaporan melalui saluran resmi sesuai tenggat menjaga integritas dan akuntabilitas pejabat publik.",
    };

    const SpoilerHarness: React.FC = () => {
      const { startQuizSession } = useKarirfyData();
      return (
        <div>
          <button
            type="button"
            data-testid="launch-spoiler-study"
            onClick={() =>
              startQuizSession({
                category: "Latihan TWK Integritas",
                title: "Latihan TWK Integritas",
                totalQuestions: 1,
                timeLimit: 10,
                source: "exercise",
                instantFeedback: true,
                customQuestions: [spoilerQuestion],
              })
            }
          >
            Launch Spoiler Guard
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
              <SpoilerHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    const launchBtn = container.querySelector('[data-testid="launch-spoiler-study"]') as HTMLButtonElement;
    await act(async () => {
      launchBtn.click();
    });

    // Before answer lock: displayTopicLabel is shown, but sub-topic/statute category pill MUST NOT leak
    const beforeLockText = document.body.textContent || "";
    expect(beforeLockText).toContain("TWK · Nasionalisme & Empat Konsensus");
    expect(beforeLockText).not.toContain("Pasal 12C");
    expect(beforeLockText).not.toContain("Gratifikasi & Pelaporan KPK");

    // Lock answer in Mode Belajar -> QuestionDiscussion renders Sub-topik pill
    const optB = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Menolak secara santun"),
    );
    expect(optB).toBeTruthy();
    await act(async () => {
      optB!.click();
    });

    const afterLockText = document.body.textContent || "";
    expect(afterLockText).toContain("Sub-topik: Gratifikasi & Pelaporan KPK (Pasal 12C)");
    expect(afterLockText).toContain("Pasal 12C");
    expect(afterLockText).toContain("Gratifikasi & Pelaporan KPK");

    // Finish session -> WebQuizResults shows Sub-topik inside expanded QuestionDiscussion
    const finishBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Selesaikan & Nilai"),
    );
    expect(finishBtn).toBeTruthy();
    await act(async () => {
      finishBtn!.click();
    });

    const confirmBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Ya, Nilai Sekarang"),
    );
    if (confirmBtn) {
      await act(async () => {
        confirmBtn.click();
      });
    }

    const resultsText = document.body.textContent || "";
    expect(resultsText).toContain("Pembahasan & Review");
    expect(resultsText).toContain("Sub-topik: Gratifikasi & Pelaporan KPK (Pasal 12C)");
    expect(resultsText).toContain("Pasal 12C");
    expect(resultsText).toContain("Gratifikasi & Pelaporan KPK");

    act(() => root.unmount());
    container.remove();
  });

  it("shows subtest-only badge in CAT assessment mode, compact 5-col visual grid, Enter shortcut, p^2 superscript, clearCurrentAnswer forensics reset, and TKP Skor X/Y row", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const catQuestions: QuestionItem[] = [
      {
        id: "cat-tkp-rad-1",
        type: "TKP Anti-Radikalisme",
        category: "Anti-Radikalisme - Hoaks SARA",
        question: "Jika p^2 = 16 pada skenario verifikasi berkas warga, sikap terbaik Anda adalah:",
        options: [
          { id: "a", text: "Opsi A 5 poin" },
          { id: "b", text: "Opsi B 4 poin" },
          { id: "c", text: "Opsi C 3 poin" },
          { id: "d", text: "Opsi D 2 poin" },
          { id: "e", text: "Opsi E 1 poin" },
        ],
        correct: "a",
        scores: { a: 5, b: 4, c: 3, d: 2, e: 1 },
        discussion: "Pembahasan sikap anti-radikalisme.",
      },
      {
        id: "cat-tiu-fig-1",
        type: "TIU Figural Spasial",
        category: "Figural Ketidaksamaan",
        question: "Pilih satu gambar yang berbeda:",
        imageUrl:
          "data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D'http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg'%20viewBox%3D'0%200%20100%2040'%3E%3Crect%20x%3D'10'%20y%3D'10'%20width%3D'20'%20height%3D'20'%20fill%3D'%2318181b'%2F%3E%3C%2Fsvg%3E",
        options: [
          { id: "a", text: "Gambar A" },
          { id: "b", text: "Gambar B" },
          { id: "c", text: "Gambar C" },
          { id: "d", text: "Gambar D" },
          { id: "e", text: "Gambar E" },
        ],
        correct: "b",
        discussion: "Gambar B berbeda.",
      },
    ];

    const CatPolishHarness: React.FC = () => {
      const { startQuizSession } = useKarirfyData();
      return (
        <div>
          <button
            type="button"
            data-testid="launch-cat-polish"
            onClick={() =>
              startQuizSession({
                category: "Tryout SKD CPNS Paket 1 (110 Soal)",
                title: "Tryout SKD CPNS Paket 1 (110 Soal)",
                totalQuestions: catQuestions.length,
                timeLimit: 100,
                source: "assessment",
                sessionMode: "simulation",
                customQuestions: catQuestions,
              })
            }
          >
            Launch CAT Polish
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
              <CatPolishHarness />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    await act(async () => {
      (container.querySelector('[data-testid="launch-cat-polish"]') as HTMLButtonElement).click();
    });

    // Subtest-only badge (no TKP · Anti-Radikalisme mid-exam spoiler), p^2 -> p², Indonesian Sebelumnya, labeled Subtes/Status
    const q1Text = document.body.textContent || "";
    expect(q1Text).not.toContain("TKP · Anti-Radikalisme");
    expect(q1Text).toContain("p² = 16");
    expect(q1Text).not.toContain("Prev");
    expect(q1Text).toContain("Sebelumnya");
    expect(q1Text).toContain("Semua Subtes");
    expect(q1Text).toContain("Semua Status");

    // Pick option A, then clear it via Hapus Pilihan, then pick option E (1 pt -> 20%) so clear does NOT trigger Overthinking
    const optA = Array.from(document.body.querySelectorAll('button[role="radio"]')).find((b) =>
      b.textContent?.includes("Opsi A 5 poin"),
    ) as HTMLButtonElement;
    await act(async () => {
      optA.click();
    });
    const clearBtn = document.body.querySelector('button[aria-label="Hapus Pilihan"]') as HTMLButtonElement;
    expect(clearBtn).toBeTruthy();
    await act(async () => {
      clearBtn.click();
    });
    const optE = Array.from(document.body.querySelectorAll('button[role="radio"]')).find((b) =>
      b.textContent?.includes("Opsi E 1 poin"),
    ) as HTMLButtonElement;
    await act(async () => {
      optE.click();
    });

    // Press Enter on document body (not a button) -> advances to Q2!
    await act(async () => {
      document.body.dispatchEvent(new KeyboardEvent("keydown", { key: "Enter", bubbles: true }));
    });

    // Q2 renders 5-column horizontal visual option grid + lightbox trigger on SVG
    const radioGroup = document.body.querySelector('[role="radiogroup"]');
    expect(radioGroup?.className).toContain("grid-cols-5");
    const zoomBtn = document.body.querySelector('button[aria-label="Perbesar ilustrasi soal"]') as HTMLButtonElement;
    expect(zoomBtn).toBeTruthy();
    await act(async () => {
      zoomBtn.click();
    });
    expect(document.body.querySelector('[aria-label="Pratinjau diperbesar ilustrasi soal"]')).toBeTruthy();
    await act(async () => {
      window.dispatchEvent(new KeyboardEvent("keydown", { key: "Escape", bubbles: true }));
    });
    expect(document.body.querySelector('[aria-label="Pratinjau diperbesar ilustrasi soal"]')).toBeNull();

    // Submit and verify: 0 Ganti Jawaban (clear didn't trigger Overthinking), TKP topic row shows "Skor 1/5 (20%)", Kosong count separated
    const finishBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Selesaikan & Nilai"),
    ) as HTMLButtonElement;
    await act(async () => {
      finishBtn.click();
    });
    const confirmBtn = Array.from(document.body.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Ya, Nilai Sekarang"),
    ) as HTMLButtonElement;
    await act(async () => {
      confirmBtn.click();
    });

    const resultsText = document.body.textContent || "";
    expect(resultsText).toContain("Insting Stabil (0 Ganti Jawaban)");
    expect(resultsText).toContain("TKP · Anti-RadikalismeSkor 1/5 (20%)");
    expect(resultsText).not.toContain("TKP · Anti-Radikalisme0/1 benar");
    expect(resultsText).toContain("TIU · Penalaran Matriks 3x3 & Spasial0/1 benar");

    act(() => root.unmount());
    container.remove();
  });
});
