import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { analyzeCvMatch } from "../cvMatcher";
import { EMPTY_CV } from "../cv";
import { evaluateKraepelinSession, generateKraepelinColumns } from "../kraepelinEngine";
import { CvStudioWorkstationView } from "../../components/career/CvStudioWorkstationView";

vi.mock("../../contexts/AuthContext", () => ({
  useAuth: () => ({
    profile: {
      id: "guest",
      name: "Mode Tamu",
      careerGoal: "CPNS",
      target_accuracy: 80,
      tier: "free",
      is_premium: false,
      premium_expiry_date: null,
    },
    isGuest: true,
    user: null,
  }),
}));

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  localStorage.clear();
  document.body.innerHTML = "";
});

describe("CV Studio ATS matcher, 10-section editor & Kraepelin regression", () => {
  it("enforces whole-word boundaries and extracts 2-3 char acronyms in cvMatcher", () => {
    const draft = {
      ...EMPTY_CV,
      profile: "Tetapi kami selalu bekerja keras dengan program yang rapi tanpa kendala.",
    };
    // "api" must NOT match "tetapi"; "r" must NOT match "program"
    const resFalsePositive = analyzeCvMatch(
      draft,
      "Tech & Data",
      "Dibutuhkan kandidat menguasai SQL, AWS, KPI, dan API.",
    );
    expect(resFalsePositive.matchedKeywords).not.toContain("api");
    expect(resFalsePositive.missingKeywords).toContain("sql");
    expect(resFalsePositive.missingKeywords).toContain("aws");
    expect(resFalsePositive.missingKeywords).toContain("kpi");
    expect(resFalsePositive.missingKeywords).toContain("api");

    const draftMatched = {
      ...draft,
      skills: "SQL, AWS, KPI, REST API, IPK 3.9, PPh",
    };
    const resMatched = analyzeCvMatch(draftMatched, "Tech & Data", "SQL AWS KPI API IPK PPh");
    expect(resMatched.matchedKeywords).toContain("sql");
    expect(resMatched.matchedKeywords).toContain("aws");
    expect(resMatched.matchedKeywords).toContain("kpi");
    expect(resMatched.matchedKeywords).toContain("api");
    expect(resMatched.matchedKeywords).toContain("ipk");
    expect(resMatched.matchedKeywords).toContain("pph");
  });

  it("returns 'Belum Ada Data' for 0-answer Kraepelin sessions", () => {
    const columns = generateKraepelinColumns("test-seed-0", 12, 42);
    const emptyAnswers = columns.map(() => []);
    const evaluation = evaluateKraepelinSession(columns, emptyAnswers, 15);

    expect(evaluation.totalAnswered).toBe(0);
    expect(evaluation.totalCorrect).toBe(0);
    expect(evaluation.panker.score).toBe(0);
    expect(evaluation.tianker.score).toBe(0);
    expect(evaluation.janker.score).toBe(0);
    expect(evaluation.hanker.score).toBe(0);
    expect(evaluation.hanker.label).toBe("Belum Ada Data");
    expect(evaluation.compositeScore).toBe(0);
  });

  it("renders Education section, collapsible extra ATS sections & ATS reading order tab", () => {
    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(<CvStudioWorkstationView />);
    });

    expect(container.textContent).toContain("Pendidikan");

    const extraBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Bagian Tambahan ATS"),
    );
    expect(extraBtn).toBeDefined();

    act(() => {
      extraBtn!.click();
    });

    expect(container.textContent).toContain("Proyek & Kegiatan");
    expect(container.textContent).toContain("Sertifikasi");
    expect(container.textContent).toContain("Publikasi");
    expect(container.textContent).toContain("Pencapaian");
    expect(container.textContent).toContain("Minat");

    const atsOrderBtn = Array.from(container.querySelectorAll("button")).find((btn) =>
      btn.textContent?.includes("Urutan Baca ATS"),
    );
    expect(atsOrderBtn).toBeDefined();

    act(() => {
      atsOrderBtn!.click();
    });

    expect(container.textContent).toContain("Simulasi Ekstraksi Teks Mesin ATS");

    act(() => {
      root.unmount();
    });
  });
});
