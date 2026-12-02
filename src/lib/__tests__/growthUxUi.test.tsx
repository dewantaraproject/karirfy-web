import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { LoginPage } from "../../components/auth/LoginPage";
import { TrackSwitcherModal } from "../../components/layout/TrackSwitcherModal";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider } from "../../contexts/KarirfyDataContext";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";

beforeAll(() => {
  (globalThis as Record<string, unknown>).IS_REACT_ACT_ENVIRONMENT = true;
});

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

describe("Wave 1B Growth UX UI checks (LoginPage default form, Guest lossless upgrade, honest PPPK)", () => {
  it("renders Email & Akun tab by default on /login, allows guest upgrade via /login?from=guest without bouncing, and shows ?ref banner", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    localStorage.setItem(
      KIPRAH_STORAGE_KEYS.guestAttempts,
      JSON.stringify([
        {
          id: "g-1",
          created_at: new Date().toISOString(),
          attempt_type: "exercise",
          subject_category: "Verbal Reasoning",
          score: 80,
          total_questions: 10,
          correct_answers_count: 8,
          time_taken_seconds: 120,
        },
      ]),
    );

    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <MemoryRouter initialEntries={["/login?from=guest&ref=KRF-HERO88"]}>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={<div>BOUNCED_TO_DASHBOARD</div>} />
              </Routes>
            </MemoryRouter>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    for (let i = 0; i < 10; i += 1) {
      await act(async () => {
        await new Promise((r) => setTimeout(r, 20));
      });
    }

    const text = host.textContent || "";
    expect(text).not.toContain("BOUNCED_TO_DASHBOARD");
    expect(text).toContain("Masuk ke Workstation");
    expect(text).toContain("Pindai QR iPhone");
    expect(text).toContain("Progres Mode Tamu Anda");
    expect(text).toContain("KRF-HERO88");
    expect(text).toContain("APK Android");
    expect(localStorage.getItem("karirfy_pending_ref_code")).toBe("KRF-HERO88");
    // Guest local attempts remain intact before login completes
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestAttempts)).toContain("Verbal Reasoning");

    act(() => root.unmount());
    host.remove();
  });

  it("marks PPPK honestly as Segera Hadir (disabled) and shows Target Instansi & Formasi selector in TrackSwitcherModal", () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    act(() => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>
              <TrackSwitcherModal open={true} onClose={() => {}} />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    const buttons = Array.from(host.querySelectorAll("button"));
    const pppkBtn = buttons.find((b) => (b.textContent || "").includes("PPPK"));
    expect(pppkBtn).toBeDefined();
    expect(pppkBtn?.disabled).toBe(true);
    expect(pppkBtn?.textContent).toContain("Segera Hadir");
    expect(host.textContent).toContain("Target Instansi & Formasi");
    expect(host.textContent).toContain("Kementerian Keuangan");

    act(() => root.unmount());
    host.remove();
  });
});
