import fs from "node:fs";
import path from "node:path";
import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, beforeAll, describe, expect, it } from "vitest";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider } from "../../contexts/KarirfyDataContext";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { MencongakLabView } from "../../components/career/MencongakLabView";
import { isQuotaExemptAttempt } from "../tierAccess";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";

const WEB_ROOT = path.resolve(__dirname, "../../..");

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

describe("Lab Mencongak Web UI & Zero-Quota Exemption", () => {
  it("renders setup, beginner guides, dynamic trick toggle, and completes a session cleanly", async () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <KarirfyDataProvider>
              <MencongakLabView />
            </KarirfyDataProvider>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    expect(container.textContent).toContain("Lab Mencongak");
    expect(container.textContent).toContain("100% Gratis");
    expect(container.textContent).toContain("Perkalian");
    expect(container.textContent).toContain("Persen & Pecahan");
    expect(container.textContent).toContain("Pangkat & Eksponen");
    expect(container.textContent).toContain("Aljabar Kilat");
    expect(container.textContent).toContain("Cek Refleks Awal (16 Soal)");
    expect(container.textContent).toContain("Pahami Polanya Dulu");

    // Verify Tabbed Anchor Table + Flashcard toggle
    const anchorTabBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Tabel Jangkar Hafalan"),
    ) as HTMLButtonElement;
    await act(async () => anchorTabBtn.click());
    expect(container.textContent).toContain("Kubik 1-10");
    expect(container.textContent).toContain("Mode Uji Hafalan");

    // Toggle flashcard quiz mode on anchors, then return to Trik Inti tab
    const flashBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Mode Uji Hafalan"),
    ) as HTMLButtonElement;
    await act(async () => flashBtn.click());
    expect(container.textContent).toContain("Ketuk kartu mana saja");

    const trikTabBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Trik Inti"),
    ) as HTMLButtonElement;
    await act(async () => trikTabBtn.click());

    // Select Faktorial
    const faktorialBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Faktorial") && b.textContent?.includes("n!"),
    ) as HTMLButtonElement;
    expect(faktorialBtn).toBeTruthy();
    await act(async () => faktorialBtn.click());
    expect(container.textContent).toContain("Coret Ekor Pembagian Faktorial");
    expect(container.textContent).toContain("Kenapa polanya bekerja:");

    // Start session
    const startBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Mulai Belajar Pola"),
    ) as HTMLButtonElement;
    expect(startBtn).toBeTruthy();
    await act(async () => startBtn.click());

    expect(container.querySelector('[data-testid="mencongak-prompt"]')).toBeTruthy();

    // Open dynamic trick panel
    const hintBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Trik (H)"),
    ) as HTMLButtonElement;
    await act(async () => hintBtn.click());
    expect(container.textContent).toContain("Trik Cepat:");

    // Press keypad digit '5' then verify display updates
    const key5 = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "5",
    ) as HTMLButtonElement;
    await act(async () => key5.click());
    expect(container.querySelector('[data-testid="mencongak-input-display"]')?.textContent).toContain(
      "5",
    );

    // Finish session cleanly
    const finishBtn = Array.from(container.querySelectorAll("button")).find(
      (b) => b.textContent?.trim() === "Selesai",
    ) as HTMLButtonElement;
    await act(async () => finishBtn.click());
    expect(container.textContent).toContain("Akurasi");

    act(() => root.unmount());
    container.remove();
  });

  it("exempts all Lab Mencongak attempts from daily quota and contains zero em/en dashes", () => {
    expect(
      isQuotaExemptAttempt({
        attempt_type: "exercise",
        subject_category: "Lab Mencongak · Kuadrat (Sprint Mencongak)",
      }),
    ).toBe(true);
    expect(
      isQuotaExemptAttempt({
        attempt_type: "exercise",
        subject_category: "Lab Mencongak · Faktorial (Belajar Pola)",
      }),
    ).toBe(true);

    const css = fs.readFileSync(path.join(WEB_ROOT, "src/index.css"), "utf8");
    expect(css).toContain(":focus:not(:focus-visible)");
    expect(css).not.toMatch(/:focus-visible\s*\{[^}]*outline:\s*2px solid var\(--accent\)/);

    const ownedFiles = [
      "src/lib/mencongakEngine.ts",
      "src/components/career/MencongakGuideVisual.tsx",
      "src/components/career/MencongakLabView.tsx",
      "src/lib/__tests__/mencongakEngine.test.ts",
      "src/lib/__tests__/mencongakUi.test.tsx",
    ];
    for (const rel of ownedFiles) {
      const text = fs.readFileSync(path.join(WEB_ROOT, rel), "utf8");
      expect(text.includes("\u2013"), `En dash found in ${rel}`).toBe(false);
      expect(text.includes("\u2014"), `Em dash found in ${rel}`).toBe(false);
    }

    const noRoseFiles = [
      "src/lib/mencongakEngine.ts",
      "src/components/career/MencongakLabView.tsx",
      "src/components/exercises/ExercisesView.tsx",
    ];
    for (const rel of noRoseFiles) {
      const text = fs.readFileSync(path.join(WEB_ROOT, rel), "utf8");
      expect(text, `Light pastel c-rose still present in ${rel}`).not.toContain("c-rose");
    }

    const chromaticPattern =
      /\b(?:bg|text|border|ring|fill|stroke)-(?:red|rose|emerald|green|amber|yellow|orange|sky|blue|cyan|violet|purple|indigo|pink|teal|lime)-\d+|#(?:10b981|ef4444|fb7185|34d399|38bdf8|a78bfa)\b|rgba\(\s*(?:16,\s*185,\s*129|239,\s*68,\s*68)|var\(--(?:ok|bad)\)/i;
    for (const rel of [
      "src/components/career/MencongakGuideVisual.tsx",
      "src/components/career/MencongakLabView.tsx",
    ]) {
      const text = fs.readFileSync(path.join(WEB_ROOT, rel), "utf8");
      expect(text, `Off-theme chromatic green/red/amber found in ${rel}`).not.toMatch(chromaticPattern);
    }
  });
});
