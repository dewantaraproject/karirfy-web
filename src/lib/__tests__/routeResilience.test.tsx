import React, { act } from "react";
import { createRoot } from "react-dom/client";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { afterEach, beforeAll, describe, expect, it, vi } from "vitest";
import { ThemeProvider } from "../../contexts/ThemeContext";
import { AuthProvider } from "../../contexts/AuthContext";
import { KarirfyDataProvider } from "../../contexts/KarirfyDataContext";
import { LoginPage } from "../../components/auth/LoginPage";
import worker from "../../../worker/index";
import { StatisticsWorkstationView } from "../../components/statistics/StatisticsWorkstationView";
import { DashboardView } from "../../components/dashboard/DashboardView";
import { ArtifactsLibraryView } from "../../components/artifacts/ArtifactsLibraryView";
import { SpatialPopupSheet } from "../../components/layout/SpatialPopupSheet";
import {
  isChunkLoadError,
  lazyWithRetry,
  WorkstationErrorBoundary,
} from "../../components/layout/WorkstationErrorBoundary";
import { KIPRAH_STORAGE_KEYS } from "../sessionCleanup";
import { FALLBACK_QUESTIONS } from "../../data/questionBank/fallbackQuestions";
import { themeQuestionSvg } from "../questionSvg";
import type { AttemptRecord, CareerGoal } from "../../types";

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

afterEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.body.innerHTML = "";
});

function mountWithProviders(ui: React.ReactElement) {
  const container = document.createElement("div");
  document.body.appendChild(container);
  const root = createRoot(container);
  act(() => {
    root.render(
      <ThemeProvider>
        <AuthProvider>
          <KarirfyDataProvider>{ui}</KarirfyDataProvider>
        </AuthProvider>
      </ThemeProvider>,
    );
  });
  return {
    container,
    unmount: () => {
      act(() => root.unmount());
      container.remove();
    },
  };
}

describe("Route resilience and single-session statistics regression", () => {
  it("renders StatisticsWorkstationView without crashing when a topic has only 1 session (previous === null)", () => {
    const singleAttempt: AttemptRecord[] = [
      {
        id: "att-single-1",
        user_id: "guest",
        created_at: new Date().toISOString(),
        attempt_type: "exercise",
        subject_category: "National Foundation",
        score: 80,
        total_questions: 10,
        correct_answers_count: 8,
        time_taken_seconds: 300,
      },
    ];
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestAttempts, JSON.stringify(singleAttempt));

    const mounted = mountWithProviders(<StatisticsWorkstationView />);
    const text = mounted.container.textContent || "";

    expect(text).toContain("Analitik Kesiapan");
    expect(text).toContain("National Foundation");
    expect(text).toContain("1 sesi");
    expect(text).toContain("sesi perdana");
    expect(text).toContain("Baru");
    expect(text).toContain("80%");

    mounted.unmount();
  });

  it("renders StatisticsWorkstationView cleanly for empty and multi-session histories", () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const emptyMounted = mountWithProviders(<StatisticsWorkstationView />);
    expect(emptyMounted.container.textContent).toContain("Belum ada rekap topik");
    emptyMounted.unmount();

    const multiAttempts: AttemptRecord[] = [
      {
        id: "att-m-2",
        user_id: "guest",
        created_at: new Date().toISOString(),
        attempt_type: "exercise",
        subject_category: "Verbal Reasoning",
        score: 90,
        total_questions: 10,
        correct_answers_count: 9,
        time_taken_seconds: 260,
      },
      {
        id: "att-m-1",
        user_id: "guest",
        created_at: new Date(Date.now() - 86_400_000).toISOString(),
        attempt_type: "exercise",
        subject_category: "Verbal Reasoning",
        score: 70,
        total_questions: 10,
        correct_answers_count: 7,
        time_taken_seconds: 320,
      },
    ];
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestAttempts, JSON.stringify(multiAttempts));
    const multiMounted = mountWithProviders(<StatisticsWorkstationView />);
    const text = multiMounted.container.textContent || "";
    expect(text).toContain("Verbal Reasoning");
    expect(text).toContain("sebelumnya 70%");
    expect(text).toContain("+20%");
    multiMounted.unmount();
  });

  it("renders DashboardView cleanly across all 6 career tracks without null scale strings", () => {
    const tracks: CareerGoal[] = [
      "CPNS",
      "BUMN",
      "Bank Indonesia",
      "PPPK",
      "Kedinasan",
      "Beasiswa LPDP",
    ];

    for (const careerGoal of tracks) {
      localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
      localStorage.setItem(
        KIPRAH_STORAGE_KEYS.guestProfile,
        JSON.stringify({
          id: "guest",
          name: "Mode Tamu",
          email: "",
          careerGoal,
          target_accuracy: 80,
          tier: "Starter",
          is_premium: false,
          premium_expiry_date: null,
        }),
      );

      const mounted = mountWithProviders(
        <DashboardView
          onNavigateTab={() => {}}
          onLaunchExercise={() => {}}
          onLaunchAssessment={() => {}}
        />,
      );
      const text = mounted.container.textContent || "";
      expect(text).toContain(careerGoal);
      expect(text).not.toContain("/ null");
      expect(text).not.toContain("Ambang acuan: null");
      mounted.unmount();
    }
  });

  it("catches runtime crashes in WorkstationErrorBoundary and recovers on resetKey change", () => {
    const errSpy = vi.spyOn(console, "error").mockImplementation(() => {});
    const Bomb: React.FC<{ shouldThrow: boolean }> = ({ shouldThrow }) => {
      if (shouldThrow) throw new Error("Simulated route crash");
      return <div>Route Healthy</div>;
    };

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    act(() => {
      root.render(
        <WorkstationErrorBoundary resetKey="/dashboard/statistics" onResetToHome={() => {}}>
          <Bomb shouldThrow={true} />
        </WorkstationErrorBoundary>,
      );
    });

    expect(container.textContent).toContain("Modul gagal dimuat sementara");
    expect(container.textContent).toContain("Muat Ulang Halaman");
    expect(container.textContent).toContain("Kembali ke Ringkasan");

    act(() => {
      root.render(
        <WorkstationErrorBoundary resetKey="/dashboard/exercises" onResetToHome={() => {}}>
          <Bomb shouldThrow={false} />
        </WorkstationErrorBoundary>,
      );
    });

    expect(container.textContent).toContain("Route Healthy");
    act(() => root.unmount());
    container.remove();
    errSpy.mockRestore();
  });

  it("identifies dynamic chunk load errors accurately", () => {
    expect(isChunkLoadError(new TypeError("Failed to fetch dynamically imported module"))).toBe(true);
    expect(isChunkLoadError(new Error("Expected a JavaScript module script MIME type"))).toBe(true);
    expect(isChunkLoadError(new Error("Unable to preload CSS for /assets/app-abc.css"))).toBe(true);
    expect(isChunkLoadError(new Error("Cannot read properties of null"))).toBe(false);
  });

  it("retries transient chunk/CSS preload failures cleanly inside lazyWithRetry without crashing", async () => {
    let calls = 0;
    const RecoveredView: React.FC = () => <div>Recovered Lazy Module</div>;
    const LazyView = lazyWithRetry(async () => {
      calls += 1;
      if (calls === 1) {
        throw new Error("Unable to preload CSS for /assets/app-test.css");
      }
      return { default: RecoveredView };
    });

    const container = document.createElement("div");
    document.body.appendChild(container);
    const root = createRoot(container);

    await act(async () => {
      root.render(
        <React.Suspense fallback={<div>Loading...</div>}>
          <LazyView />
        </React.Suspense>,
      );
    });

    await act(async () => {
      await new Promise((r) => window.setTimeout(r, 400));
    });

    expect(calls).toBe(2);
    expect(container.textContent).toContain("Recovered Lazy Module");

    act(() => root.unmount());
    container.remove();
  });

  it("portals SpatialPopupSheet directly to document.body with wide near-full-viewport container", () => {
    const host = document.createElement("div");
    host.id = "transformed-parent";
    document.body.appendChild(host);
    const root = createRoot(host);

    act(() => {
      root.render(
        <SpatialPopupSheet
          ariaLabel="Tes Ruang Fokus"
          progressPct={40}
          header={<span>Header Tes</span>}
        >
          <div>Konten Fokus</div>
        </SpatialPopupSheet>,
      );
    });

    expect(host.innerHTML).toBe("");
    const dialog = document.body.querySelector('[role="dialog"][aria-label="Tes Ruang Fokus"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain("Header Tes");
    expect(dialog?.textContent).toContain("Konten Fokus");
    expect(dialog?.querySelector(".spatial-popup-outer")?.className).toContain("max-w-[1760px]");
    expect(dialog?.querySelector(".spatial-popup-well")).not.toBeNull();

    act(() => root.unmount());
    host.remove();
  });

  it("opens ArtifactsLibraryView reader inside Wide Opsi B SpatialPopupSheet with collapsible Daftar Bagian", () => {
    localStorage.setItem(KIPRAH_STORAGE_KEYS.guestMode, "true");
    const mounted = mountWithProviders(<ArtifactsLibraryView />);
    const firstCard = mounted.container.querySelector("article");
    expect(firstCard).not.toBeNull();

    act(() => {
      firstCard?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });

    const dialog = document.body.querySelector('[role="dialog"]');
    expect(dialog).not.toBeNull();
    expect(dialog?.textContent).toContain("Daftar Bagian");
    expect(dialog?.textContent).toContain("Ringkasan Utama");

    const toggleBtn = Array.from(dialog?.querySelectorAll("button") ?? []).find((btn) =>
      (btn.textContent || "").includes("Tutup Panel"),
    );
    expect(toggleBtn).toBeDefined();

    act(() => {
      toggleBtn?.dispatchEvent(new MouseEvent("click", { bubbles: true }));
    });
    expect(dialog?.textContent).toContain("Daftar Isi");

    mounted.unmount();
  });

  it("ensures every local Abstract Reasoning question includes a valid themed SVG graphic", () => {
    const absQuestions = FALLBACK_QUESTIONS.filter((q) => q.type === "Abstract Reasoning");
    expect(absQuestions.length).toBeGreaterThanOrEqual(5);

    for (const q of absQuestions) {
      expect(q.imageUrl, `Missing SVG on ${q.id}`).toMatch(/^data:image\/svg\+xml;charset=utf-8,/);
      expect(q.question).not.toMatch(/Baris 1:/i);

      const darkSvg = themeQuestionSvg(q.imageUrl!, "dark");
      const lightSvg = themeQuestionSvg(q.imageUrl!, "light");
      expect(decodeURIComponent(darkSvg)).toContain("<svg");
      expect(decodeURIComponent(darkSvg)).toContain("#18181b");
      expect(decodeURIComponent(darkSvg)).not.toContain("#edf2fc");
      expect(decodeURIComponent(lightSvg)).toContain("<svg");
    }
  });

  it("redirects /app and /app/* cleanly to /dashboard in the Cloudflare Worker", async () => {
    const fakeEnv = {
      ASSETS: {
        fetch: vi.fn(async (req: Request | string) => {
          const url = typeof req === "string" ? req : req.url;
          return new Response(`asset:${new URL(url).pathname}`, { status: 200 });
        }),
      },
    };

    const resRoot = await worker.fetch(
      new Request("https://karirfy-web.dewantaraproject-id.workers.dev/app"),
      fakeEnv,
    );
    expect(resRoot.status).toBe(302);
    expect(resRoot.headers.get("Location")).toBe(
      "https://karirfy-web.dewantaraproject-id.workers.dev/dashboard",
    );

    const resSub = await worker.fetch(
      new Request("https://karirfy-web.dewantaraproject-id.workers.dev/app/exercises?track=cpns"),
      fakeEnv,
    );
    expect(resSub.status).toBe(302);
    expect(resSub.headers.get("Location")).toBe(
      "https://karirfy-web.dewantaraproject-id.workers.dev/dashboard/exercises?track=cpns",
    );

    const resLogin = await worker.fetch(
      new Request("https://karirfy-web.dewantaraproject-id.workers.dev/login?guest=1"),
      fakeEnv,
    );
    expect(resLogin.status).toBe(200);
    expect(await resLogin.text()).toBe("asset:/app.html");
  });

  it("renders a non-blank workstation handoff on /login?guest=1 and transitions cleanly to /dashboard", async () => {
    const host = document.createElement("div");
    document.body.appendChild(host);
    const root = createRoot(host);

    await act(async () => {
      root.render(
        <ThemeProvider>
          <AuthProvider>
            <MemoryRouter initialEntries={["/login?guest=1"]}>
              <Routes>
                <Route path="/login" element={<LoginPage />} />
                <Route path="/dashboard" element={<div>DASHBOARD_READY</div>} />
              </Routes>
            </MemoryRouter>
          </AuthProvider>
        </ThemeProvider>,
      );
    });

    // Never flashes the QR login screen during guest handoff
    expect(host.textContent).not.toContain("Tautkan Perangkat iOS");

    // Wait briefly for AuthProvider getSafeSession() to resolve and transition to /dashboard
    for (let i = 0; i < 20 && !host.textContent?.includes("DASHBOARD_READY"); i += 1) {
      await act(async () => {
        await new Promise((r) => setTimeout(r, 25));
      });
    }

    expect(host.textContent).toContain("DASHBOARD_READY");
    expect(localStorage.getItem(KIPRAH_STORAGE_KEYS.guestMode)).toBe("true");

    act(() => root.unmount());
    host.remove();
  });
});
