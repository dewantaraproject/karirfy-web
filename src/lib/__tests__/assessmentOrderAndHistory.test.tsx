import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { AssessmentHistoryPanel } from "../../components/assessment/AssessmentHistoryPanel";
import { Sidebar } from "../../components/layout/Sidebar";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider } from "../../contexts/KarirfyDataContext";
import { ThemeProvider } from "../../contexts/ThemeContext";
import {
  ASSESSMENT_CATEGORIES,
  ASSESSMENT_CATEGORY_VARIANT,
  EXERCISE_DOMAIN_VARIANT,
} from "../../data/curriculum";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import type { AttemptRecord, SavedQuestionEntry } from "../../types";

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

describe("Assessment order, jewel glass palette, Sidebar tabs & Riwayat Evaluasi (Web)", () => {
  it("places CPNS, BUMN & Kedinasan first above LPDP and wires all 4 approved jewel variants", () => {
    expect(ASSESSMENT_CATEGORIES[0]?.key).toBe("Government_BUMN");
    const lpdpIdx = ASSESSMENT_CATEGORIES.findIndex((c) => c.key === "LPDP_Scholastic");
    expect(lpdpIdx).toBeGreaterThan(0);

    const allVariants = new Set([
      ...Object.values(ASSESSMENT_CATEGORY_VARIANT),
      ...Object.values(EXERCISE_DOMAIN_VARIANT),
    ]);
    for (const v of ["c-emerald", "c-amber", "c-plum", "c-wine"] as const) {
      expect(allVariants.has(v)).toBe(true);
    }
  });

  it("exposes dedicated Riwayat & Evaluasi tab in Sidebar, removes Interview STAR, and renders history + SRS", () => {
    const attempt: AttemptRecord = {
      id: "att-skd-1",
      user_id: "guest",
      created_at: new Date().toISOString(),
      attempt_type: "assessment",
      subject_category: "Tryout SKD CPNS Paket 1 (110 Soal)",
      score: 55,
      total_questions: 110,
      correct_answers_count: 61,
      time_taken_seconds: 2400,
    };
    const saved: Record<string, SavedQuestionEntry> = {
      "q-twk-1": {
        id: "q-twk-1",
        isMistake: true,
        isBookmarked: false,
        wrongCount: 2,
        lastUserAnswer: "b",
        srsStage: 0,
        nextReviewAt: new Date(Date.now() - 86_400_000).toISOString().slice(0, 10),
        updatedAt: new Date().toISOString(),
        question: {
          id: "q-twk-1",
          type: "TWK Integritas",
          category: "TWK",
          question: "Kasus pengendalian gratifikasi pada layanan perizinan daerah?",
          options: [
            { id: "a", text: "Menolak dan melapor KPK maks 30 hari kerja" },
            { id: "b", text: "Menyimpan sebagai dana taktis" },
          ],
          correct: "a",
        },
      },
    };
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestAttempts, JSON.stringify([attempt]));
    localStorage.setItem(KIPRAH_STORAGE_KEYS.savedQuestions, JSON.stringify(saved));

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);
    act(() => {
      root.render(
        <MemoryRouter>
          <ThemeProvider>
            <AuthProvider>
              <KarirfyDataProvider>
                <Sidebar
                  activeTab="mistakes"
                  onSelectTab={() => {}}
                  onOpenTrackSwitcher={() => {}}
                />
                <AssessmentHistoryPanel />
              </KarirfyDataProvider>
            </AuthProvider>
          </ThemeProvider>
        </MemoryRouter>,
      );
    });

    const text = container.textContent || "";
    expect(text).toContain("Riwayat & Evaluasi");
    expect(text).not.toContain("Interview STAR");
    expect(text).toContain("Riwayat Assessment & Evaluasi SRS");
    expect(text).toContain("Tryout SKD CPNS Paket 1 (110 Soal)");
    expect(text).toContain("55%");
    expect(text).toContain("Area yang Masih Kurang");
    expect(text).toContain("Bank Evaluasi & Spaced Repetition (SRS)");
    expect(text).toContain("Kasus pengendalian gratifikasi");

    act(() => root.unmount());
    container.remove();
  });
});
