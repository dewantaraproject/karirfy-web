import React, { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  BarChart3,
  BookOpen,
  CalendarClock,
  Clock,
  FileText,
  GraduationCap,
  Home,
  Layers,
  Menu,
  Mic,
  QrCode,
  Settings,
  X,
} from "lucide-react";
import { Sidebar, type NavTabId } from "./Sidebar";
import { TopNav } from "./TopNav";
import { CommandPaletteModal } from "./CommandPaletteModal";
import { TrackSwitcherModal } from "./TrackSwitcherModal";
import { QuotaGateModal } from "./QuotaGateModal";
import {
  lazyWithRetry,
  WorkstationErrorBoundary,
} from "./WorkstationErrorBoundary";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useModalDialog } from "../../hooks/useModalDialog";
import {
  ASSESSMENT_CATEGORIES,
  EXERCISE_DOMAINS,
  TOTAL_EXERCISE_TOPICS,
} from "../../data/curriculum";
import { LEARNING_MODULE_COUNT } from "../../data/modules";
import { cn } from "../../lib/utils";
import type { QuizSessionConfig } from "../../types";

const VALID_NAV_TABS = new Set<NavTabId>([
  "dashboard",
  "roadmap",
  "modules",
  "exercises",
  "assessment",
  "statistics",
  "mistakes",
  "cv-studio",
  "star-studio",
  "kraepelin",
  "artifacts",
  "settings",
]);

const DashboardView = lazyWithRetry(() =>
  import("../dashboard/DashboardView").then((m) => ({ default: m.DashboardView })),
);
const PreparationWorkstationView = lazyWithRetry(() =>
  import("../roadmap/PreparationWorkstationView").then((m) => ({
    default: m.PreparationWorkstationView,
  })),
);
const ModulesCatalogView = lazyWithRetry(() =>
  import("../modules/ModulesCatalogView").then((m) => ({
    default: m.ModulesCatalogView,
  })),
);
const ExercisesView = lazyWithRetry(() =>
  import("../exercises/ExercisesView").then((m) => ({ default: m.ExercisesView })),
);
const AssessmentView = lazyWithRetry(() =>
  import("../assessment/AssessmentView").then((m) => ({ default: m.AssessmentView })),
);
const StatisticsWorkstationView = lazyWithRetry(() =>
  import("../statistics/StatisticsWorkstationView").then((m) => ({
    default: m.StatisticsWorkstationView,
  })),
);
const CvStudioWorkstationView = lazyWithRetry(() =>
  import("../career/CvStudioWorkstationView").then((m) => ({
    default: m.CvStudioWorkstationView,
  })),
);
const StarStudioView = lazyWithRetry(() =>
  import("../career/StarStudioView").then((m) => ({ default: m.StarStudioView })),
);
const KraepelinLabView = lazyWithRetry(() =>
  import("../career/KraepelinLabView").then((m) => ({ default: m.KraepelinLabView })),
);
const ArtifactsLibraryView = lazyWithRetry(() =>
  import("../artifacts/ArtifactsLibraryView").then((m) => ({
    default: m.ArtifactsLibraryView,
  })),
);
const SettingsView = lazyWithRetry(() =>
  import("../settings/SettingsView").then((m) => ({ default: m.SettingsView })),
);
const WebQuizRunner = lazyWithRetry(() =>
  import("../quiz/WebQuizRunner").then((m) => ({ default: m.WebQuizRunner })),
);
const WebQuizResults = lazyWithRetry(() =>
  import("../quiz/WebQuizResults").then((m) => ({ default: m.WebQuizResults })),
);

const LazyFallback = (
  <div className="floating-slab flex-1 flex items-center justify-center p-10">
    <p className="text-xs font-semibold text-[var(--text-tertiary)] animate-pulse">
      Memuat modul workstation...
    </p>
  </div>
);

const LazyOverlayFallback = (
  <div className="spatial-popup-backdrop fixed inset-0 z-50 flex items-center justify-center p-4">
    <div className="spatial-popup-outer rounded-[24px] px-7 py-5">
      <p className="text-xs font-semibold text-[var(--text-primary)] animate-pulse">
        Memuat halaman latihan...
      </p>
    </div>
  </div>
);

export const WebShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { profile, isGuest } = useAuth();
  const {
    activeQuiz,
    lastQuizResult,
    dueMistakeCount,
    cpnsQuotaTrack,
    cpnsSensoryNetra,
    startQuizSession,
    closeQuizSession,
  } = useKarirfyData();
  const [commandOpen, setCommandOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const tabScrollRef = useRef<HTMLDivElement>(null);

  const activeTab: NavTabId = useMemo(() => {
    const slug = location.pathname.replace(/^\/dashboard\/?/, "").split("/")[0] as NavTabId;
    return VALID_NAV_TABS.has(slug) ? slug : "dashboard";
  }, [location.pathname]);

  useEffect(() => {
    if (tabScrollRef.current) {
      tabScrollRef.current.scrollTop = 0;
    }
  }, [activeTab]);

  const selectTab = useCallback(
    (tab: NavTabId) => {
      setMobileMenuOpen(false);
      if (lastQuizResult) {
        closeQuizSession();
      }
      const nextPath = tab === "dashboard" ? "/dashboard" : `/dashboard/${tab}`;
      if (location.pathname !== nextPath || location.search) {
        navigate(nextPath);
      }
    },
    [lastQuizResult, closeQuizSession, location.pathname, location.search, navigate],
  );

  const openArtifactById = useCallback(
    (artifactId?: string | number) => {
      setMobileMenuOpen(false);
      if (lastQuizResult) {
        closeQuizSession();
      }
      const nextUrl =
        artifactId !== undefined && artifactId !== null && String(artifactId).trim()
          ? `/dashboard/artifacts?open=${encodeURIComponent(String(artifactId))}`
          : "/dashboard/artifacts";
      navigate(nextUrl);
    },
    [lastQuizResult, closeQuizSession, navigate],
  );

  const openModuleById = useCallback(
    (moduleId?: string) => {
      setMobileMenuOpen(false);
      if (lastQuizResult) {
        closeQuizSession();
      }
      const nextUrl =
        moduleId && moduleId.trim()
          ? `/dashboard/modules?open=${encodeURIComponent(moduleId.trim())}`
          : "/dashboard/modules";
      navigate(nextUrl);
    },
    [lastQuizResult, closeQuizSession, navigate],
  );

  const openCpnsCalculatorWithScores = useCallback(
    (scores?: { twk: number; tiu: number; tkp: number }) => {
      setMobileMenuOpen(false);
      if (lastQuizResult) {
        closeQuizSession();
      }
      const qs = new URLSearchParams({ tab: "cpns2026" });
      if (scores) {
        qs.set("twk", String(Math.round(scores.twk)));
        qs.set("tiu", String(Math.round(scores.tiu)));
        qs.set("tkp", String(Math.round(scores.tkp)));
      }
      navigate(`/dashboard/roadmap?${qs.toString()}`);
    },
    [lastQuizResult, closeQuizSession, navigate],
  );

  const roadmapQuery = useMemo(() => {
    const params = new URLSearchParams(location.search);
    const rawTab = params.get("tab");
    const validTab: "roadmap" | "calendar" | "cpns2026" | "tracker" | undefined =
      rawTab === "roadmap" || rawTab === "calendar" || rawTab === "cpns2026" || rawTab === "tracker"
        ? rawTab
        : undefined;
    const rawTwk = params.get("twk");
    const rawTiu = params.get("tiu");
    const rawTkp = params.get("tkp");
    const initialSkd =
      rawTwk !== null &&
      rawTiu !== null &&
      rawTkp !== null &&
      Number.isFinite(Number(rawTwk)) &&
      Number.isFinite(Number(rawTiu)) &&
      Number.isFinite(Number(rawTkp))
        ? { twk: Number(rawTwk), tiu: Number(rawTiu), tkp: Number(rawTkp) }
        : null;
    return { initialTab: validTab, initialSkd };
  }, [location.search]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeQuiz || lastQuizResult) return;
      const target = e.target as HTMLElement | null;
      const isEditable = Boolean(
        target &&
          (target.isContentEditable ||
            ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)),
      );
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (!isEditable && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "h") {
        e.preventDefault();
        selectTab("dashboard");
      } else if (!isEditable && (e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        selectTab("exercises");
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setTrackModalOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuiz, lastQuizResult, selectTab]);

  const launchExerciseByType = (topicType: string) => {
    for (const dom of EXERCISE_DOMAINS) {
      const topic = dom.topics.find((t) => t.type.toLowerCase() === topicType.toLowerCase());
      if (topic) {
        const cfg: QuizSessionConfig = {
          category: topic.type,
          title: topic.title,
          totalQuestions: topic.defaultQuestions,
          timeLimit: topic.defaultMinutes,
          source: "exercise",
        };
        startQuizSession(cfg);
        return;
      }
    }
    selectTab("exercises");
  };

  const launchAssessmentByType = (batteryType: string) => {
    for (const cat of ASSESSMENT_CATEGORIES) {
      const battery = cat.batteries.find((b) => b.type.toLowerCase() === batteryType.toLowerCase());
      if (battery) {
        const label = `${battery.type} ${battery.title}`.toLowerCase();
        const isSkd =
          label.includes("skd") ||
          label.includes("seleksi kompetensi dasar") ||
          label.includes("kedinasan");
        const isKedinasan = label.includes("kedinasan");
        const adjustedMinutes =
          cpnsSensoryNetra && isSkd
            ? battery.defaultQuestions >= 100
              ? battery.defaultMinutes + 30
              : Math.round(battery.defaultMinutes * 1.3)
            : battery.defaultMinutes;
        const cfg: QuizSessionConfig = {
          category: battery.type,
          title: battery.title,
          totalQuestions: battery.defaultQuestions,
          timeLimit: adjustedMinutes,
          source: "assessment",
          assessmentCategories: battery.exerciseCategories,
          categoryQuotas: battery.categoryQuotas,
          cpnsQuotaTrack: isKedinasan ? "umum" : cpnsQuotaTrack,
          cpnsSensoryNetra: isSkd ? cpnsSensoryNetra : undefined,
          tryoutPackageIndex: battery.tryoutPackageIndex,
        };
        startQuizSession(cfg);
        return;
      }
    }
    selectTab("assessment");
  };

  const hasSpatialOverlay = Boolean(activeQuiz || lastQuizResult);
  const mobileDrawerRef = useModalDialog({
    open: mobileMenuOpen && !hasSpatialOverlay,
    onClose: () => setMobileMenuOpen(false),
    lockScroll: true,
  });

  const mobileNavGroups: Array<{
    label: string;
    items: Array<{
      id: NavTabId;
      label: string;
      icon: React.ComponentType<{ className?: string }>;
      badge?: string;
    }>;
  }> = [
    {
      label: "Workstation",
      items: [
        { id: "dashboard", label: "Ringkasan", icon: Home },
        { id: "roadmap", label: "Rencana & Agenda", icon: CalendarClock },
        { id: "statistics", label: "Analitik Kesiapan", icon: BarChart3 },
      ],
    },
    {
      label: "Latihan & Ujian",
      items: [
        { id: "exercises", label: `Exercises (${TOTAL_EXERCISE_TOPICS} Topik)`, icon: BookOpen },
        {
          id: "assessment",
          label: "Assessment",
          icon: Clock,
          badge: dueMistakeCount > 0 ? String(dueMistakeCount) : undefined,
        },
      ],
    },
    {
      label: "Karier & Lab",
      items: [
        { id: "cv-studio", label: "Studio CV ATS", icon: FileText },
        { id: "star-studio", label: "Interview STAR", icon: Mic },
        { id: "kraepelin", label: "Lab Kraepelin", icon: Activity },
      ],
    },
    {
      label: "Pustaka & Akun",
      items: [
        { id: "modules", label: `Modul Belajar (${LEARNING_MODULE_COUNT})`, icon: GraduationCap },
        { id: "artifacts", label: "Pustaka Artifact", icon: Layers },
        { id: "settings", label: "Pengaturan & Akun", icon: Settings },
      ],
    },
  ];

  return (
    <div className="spatial-canvas h-screen w-full p-3 lg:p-4 flex gap-3.5 overflow-hidden">
      {/* Left Floating Monochrome Sidebar (Always rendered behind blurred Spatial Pop-up) */}
      <div className="hidden lg:flex h-full shrink-0" aria-hidden={hasSpatialOverlay || undefined}>
        <Sidebar
          activeTab={activeTab}
          onSelectTab={selectTab}
          onOpenTrackSwitcher={() => setTrackModalOpen(true)}
        />
      </div>

      {/* Right Workspace Column */}
      <div
        className="flex-1 flex flex-col gap-3.5 min-w-0 h-full overflow-hidden"
        aria-hidden={hasSpatialOverlay || undefined}
      >
        <TopNav
          activeTab={activeTab}
          onSelectTab={selectTab}
          onOpenCommandPalette={() => setCommandOpen(true)}
          onOpenTrackSwitcher={() => setTrackModalOpen(true)}
          onQuickStartPractice={() => selectTab("exercises")}
          onOpenMobileMenu={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 min-h-0 flex gap-3.5 overflow-hidden pb-16 lg:pb-0">
          <WorkstationErrorBoundary
            resetKey={location.pathname}
            onResetToHome={() => {
              closeQuizSession();
              selectTab("dashboard");
            }}
          >
            <Suspense fallback={LazyFallback}>
              {activeTab === "dashboard" ? (
                <DashboardView
                  onNavigateTab={selectTab}
                  onLaunchExercise={launchExerciseByType}
                  onLaunchAssessment={launchAssessmentByType}
                  onOpenArtifact={openArtifactById}
                  onOpenTrackSwitcher={() => setTrackModalOpen(true)}
                />
              ) : (
                <div className="floating-slab flex-1 min-h-0 min-w-0 h-full overflow-hidden flex flex-col">
                  <div
                    ref={tabScrollRef}
                    className="flex-1 min-h-0 overflow-y-auto overflow-x-hidden slab-scroll p-4 sm:p-5 lg:p-6"
                  >
                    {activeTab === "roadmap" && (
                      <PreparationWorkstationView
                        onLaunchExercise={launchExerciseByType}
                        onLaunchAssessment={launchAssessmentByType}
                        onOpenArtifact={openArtifactById}
                        initialTab={roadmapQuery.initialTab}
                        initialSkd={roadmapQuery.initialSkd}
                      />
                    )}
                    {activeTab === "modules" && (
                      <ModulesCatalogView
                        initialModuleId={new URLSearchParams(location.search).get("open")}
                        onInitialModuleHandled={() =>
                          navigate("/dashboard/modules", { replace: true })
                        }
                        onLaunchExercise={launchExerciseByType}
                        onOpenExercisesTab={() => selectTab("exercises")}
                      />
                    )}
                    {activeTab === "exercises" && <ExercisesView />}
                    {activeTab === "assessment" && (
                      <AssessmentView
                        initialTab={
                          new URLSearchParams(location.search).get("tab") === "history"
                            ? "history"
                            : "catalog"
                        }
                        onOpenModule={openModuleById}
                      />
                    )}
                    {activeTab === "statistics" && <StatisticsWorkstationView />}
                    {activeTab === "mistakes" && (
                      <AssessmentView initialTab="history" onOpenModule={openModuleById} />
                    )}
                    {activeTab === "cv-studio" && <CvStudioWorkstationView />}
                    {activeTab === "star-studio" && <StarStudioView />}
                    {activeTab === "kraepelin" && <KraepelinLabView />}
                    {activeTab === "artifacts" && (
                      <ArtifactsLibraryView
                        initialArtifactId={new URLSearchParams(location.search).get("open")}
                        onInitialArtifactHandled={() =>
                          navigate("/dashboard/artifacts", { replace: true })
                        }
                      />
                    )}
                    {activeTab === "settings" && <SettingsView />}
                  </div>
                </div>
              )}
            </Suspense>
          </WorkstationErrorBoundary>
        </main>
      </div>

      {/* Wide Opsi B Spatial Split-Sheet Overlay for Quiz Runner & Results */}
      {hasSpatialOverlay && (
        <WorkstationErrorBoundary
          resetKey={`overlay:${Boolean(activeQuiz)}:${Boolean(lastQuizResult)}`}
          onResetToHome={() => {
            closeQuizSession();
            selectTab("dashboard");
          }}
        >
          <Suspense fallback={LazyOverlayFallback}>
            {activeQuiz ? (
              <WebQuizRunner />
            ) : lastQuizResult ? (
              <WebQuizResults
                onOpenCpnsCalculator={openCpnsCalculatorWithScores}
                onOpenArtifact={openArtifactById}
                onOpenModule={openModuleById}
              />
            ) : null}
          </Suspense>
        </WorkstationErrorBoundary>
      )}

      {/* Mobile Full-Modules Slide-Over Drawer (< lg) */}
      {mobileMenuOpen && !hasSpatialOverlay && (
        <div
          className="lg:hidden fixed inset-0 z-50 flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigasi Lengkap Modul Karirfy"
        >
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileMenuOpen(false)}
            aria-hidden="true"
          />
          <div
            ref={mobileDrawerRef}
            tabIndex={-1}
            className="relative z-10 w-[290px] max-w-[85vw] h-full bg-[var(--bg-card)] border-r border-[var(--glass-border)] shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="p-4 border-b border-[var(--glass-border)] flex items-center justify-between gap-2 shrink-0">
              <div className="flex items-center gap-2.5 min-w-0">
                <img
                  src="/assets/karirfy-logo.png"
                  alt="Karirfy"
                  className="w-8 h-8 rounded-xl object-cover border border-[var(--glass-border)] shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-sm font-bold text-[var(--text-primary)] truncate">
                    {profile.name}
                  </div>
                  <div className="text-[11px] text-[var(--text-tertiary)] truncate">
                    Jalur {profile.careerGoal}
                  </div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Tutup menu modul"
                className="inner-pseudo-glass w-9 h-9 rounded-full flex items-center justify-center text-[var(--text-secondary)]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <nav className="flex-1 min-h-0 slab-scroll p-3.5 space-y-4" aria-label="Daftar Modul Mobile">
              {mobileNavGroups.map((group) => (
                <div key={group.label}>
                  <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {group.label}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const Icon = item.icon;
                      const active =
                        activeTab === item.id || (item.id === "assessment" && activeTab === "mistakes");
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => selectTab(item.id)}
                          className={cn(
                            "w-full min-h-[44px] flex items-center justify-between px-3 py-2 rounded-2xl text-[13px] transition-all border border-transparent",
                            active
                              ? "nav-active-item bg-white/15 border-white/20 text-[var(--text-primary)] font-bold"
                              : "font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]",
                          )}
                        >
                          <span className="flex items-center gap-2.5 truncate">
                            <Icon className="w-4 h-4 shrink-0" />
                            <span className="truncate">{item.label}</span>
                          </span>
                          {item.badge && (
                            <span className="px-1.5 py-0.5 rounded-full text-[10px] font-bold bg-[var(--accent)] text-[var(--accent-ink)]">
                              {item.badge}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </nav>

            <div className="p-3.5 border-t border-[var(--glass-border)] space-y-2 shrink-0">
              <button
                type="button"
                onClick={() => {
                  setMobileMenuOpen(false);
                  setTrackModalOpen(true);
                }}
                className="w-full min-h-[42px] inner-pseudo-glass px-3.5 py-2 rounded-2xl text-xs font-semibold text-[var(--text-primary)]"
              >
                Ubah Jalur &amp; Target ({profile.careerGoal})
              </button>
              {isGuest && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    navigate("/login?from=guest");
                  }}
                  className="w-full min-h-[44px] px-3.5 py-2 rounded-2xl bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center justify-center gap-2"
                >
                  <QrCode className="w-3.5 h-3.5" />
                  <span>Masuk / Scan QR iPhone</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Mobile Floating Dock Navigation (Accrual style) */}
      {!hasSpatialOverlay && (
        <nav
          aria-label="Navigasi Mobile"
          className="lg:hidden fixed bottom-3 left-3 right-3 z-40 floating-dock px-2.5 py-1.5 flex items-center justify-around"
        >
          {[
            { id: "dashboard" as const, label: "Beranda", icon: Home },
            { id: "modules" as const, label: "Modul", icon: GraduationCap },
            { id: "exercises" as const, label: "Exercises", icon: BookOpen },
            { id: "assessment" as const, label: "Assessment", icon: Clock },
          ].map((item) => {
            const Icon = item.icon;
            const isActive =
              activeTab === item.id || (item.id === "assessment" && activeTab === "mistakes");
            return (
              <button
                key={item.id}
                type="button"
                aria-label={item.label}
                onClick={() => selectTab(item.id)}
                className={`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-full flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-all ${
                  isActive ? "dynamic-island-tab-active" : "text-[var(--text-tertiary)]"
                }`}
              >
                <Icon className="w-4 h-4" />
                {isActive && <span>{item.label}</span>}
              </button>
            );
          })}
          <button
            type="button"
            aria-label="Semua Modul dan Pengaturan"
            onClick={() => setMobileMenuOpen(true)}
            className={`min-h-[44px] min-w-[44px] px-3 py-1.5 rounded-full flex items-center justify-center gap-1.5 text-[11px] font-semibold transition-all ${
              !["dashboard", "modules", "exercises", "assessment", "mistakes"].includes(activeTab)
                ? "dynamic-island-tab-active"
                : "text-[var(--text-tertiary)]"
            }`}
          >
            <Menu className="w-4 h-4" />
            <span>Menu</span>
          </button>
        </nav>
      )}

      <CommandPaletteModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigateTab={selectTab}
        onLaunchExercise={launchExerciseByType}
        onLaunchAssessment={launchAssessmentByType}
        onOpenArtifact={openArtifactById}
        onOpenModule={openModuleById}
      />

      <TrackSwitcherModal
        open={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
      />

      <QuotaGateModal />
    </div>
  );
};
