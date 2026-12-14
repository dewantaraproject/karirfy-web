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
    expect(container.textContent).toContain("Faktorial");
    expect(container.textContent).toContain("Pahami Polanya Dulu");

    // Select Faktorial
    const faktorialBtn = Array.from(container.querySelectorAll("button")).find((b) =>
      b.textContent?.includes("Faktorial") && b.textContent?.includes("n!"),
    ) as HTMLButtonElement;
    expect(faktorialBtn).toBeTruthy();
    await act(async () => faktorialBtn.click());
    expect(container.textContent).toContain("Coret Ekor Pembagian Faktorial");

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

    const ownedFiles = [
      "src/lib/mencongakEngine.ts",
      "src/components/career/MencongakLabView.tsx",
      "src/lib/__tests__/mencongakEngine.test.ts",
      "src/lib/__tests__/mencongakUi.test.tsx",
    ];
    for (const rel of ownedFiles) {
      const text = fs.readFileSync(path.join(WEB_ROOT, rel), "utf8");
      expect(text.includes("\u2013"), `En dash found in ${rel}`).toBe(false);
      expect(text.includes("\u2014"), `Em dash found in ${rel}`).toBe(false);
    }
  });
});
