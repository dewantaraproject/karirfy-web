import React, { Suspense, useCallback, useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { BookOpen, CalendarClock, Clock, FileText, Home } from "lucide-react";
import { Sidebar, type NavTabId } from "./Sidebar";
import { TopNav } from "./TopNav";
import { CommandPaletteModal } from "./CommandPaletteModal";
import { TrackSwitcherModal } from "./TrackSwitcherModal";
import { QuotaGateModal } from "./QuotaGateModal";
import {
  lazyWithRetry,
  WorkstationErrorBoundary,
} from "./WorkstationErrorBoundary";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { ASSESSMENT_CATEGORIES, EXERCISE_DOMAINS } from "../../data/curriculum";
import type { QuizSessionConfig } from "../../types";

const VALID_NAV_TABS = new Set<NavTabId>([
  "dashboard",
  "roadmap",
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
const MistakeBankView = lazyWithRetry(() =>
  import("../mistakes/MistakeBankView").then((m) => ({ default: m.MistakeBankView })),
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
        Memuat ruang kerja fokus...
      </p>
    </div>
  </div>
);

export const WebShell: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const { activeQuiz, lastQuizResult, startQuizSession, closeQuizSession } = useKarirfyData();
  const [commandOpen, setCommandOpen] = useState(false);
  const [trackModalOpen, setTrackModalOpen] = useState(false);

  const activeTab: NavTabId = useMemo(() => {
    const slug = location.pathname.replace(/^\/dashboard\/?/, "").split("/")[0] as NavTabId;
    return VALID_NAV_TABS.has(slug) ? slug : "dashboard";
  }, [location.pathname]);

  const selectTab = useCallback(
    (tab: NavTabId) => {
      if (lastQuizResult) {
        closeQuizSession();
      }
      const nextPath = tab === "dashboard" ? "/dashboard" : `/dashboard/${tab}`;
      if (location.pathname !== nextPath) {
        navigate(nextPath);
      }
    },
    [lastQuizResult, closeQuizSession, location.pathname, navigate],
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (activeQuiz) return;
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "h") {
        e.preventDefault();
        selectTab("dashboard");
      } else if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "e") {
        e.preventDefault();
        selectTab("exercises");
      } else if (e.key === "Escape") {
        setCommandOpen(false);
        setTrackModalOpen(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeQuiz, selectTab]);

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
        const cfg: QuizSessionConfig = {
          category: battery.type,
          title: battery.title,
          totalQuestions: battery.defaultQuestions,
          timeLimit: battery.defaultMinutes,
          source: "assessment",
          assessmentCategories: battery.exerciseCategories,
          categoryQuotas: battery.categoryQuotas,
        };
        startQuizSession(cfg);
        return;
      }
    }
    selectTab("assessment");
  };

  const hasSpatialOverlay = Boolean(activeQuiz || lastQuizResult);

  return (
    <div className="spatial-canvas h-screen w-full p-3 lg:p-4 flex gap-3.5 overflow-hidden">
      {/* Left Floating Monochrome Sidebar (Always rendered behind blurred Spatial Pop-up) */}
      <Sidebar
        activeTab={activeTab}
        onSelectTab={selectTab}
        onOpenTrackSwitcher={() => setTrackModalOpen(true)}
      />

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
        />

        <main className="flex-1 min-h-0 flex gap-3.5 overflow-hidden pb-14 lg:pb-0">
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
                />
              ) : (
                <div className="floating-slab flex-1 overflow-hidden flex flex-col">
                  <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-5 lg:p-6">
                    {activeTab === "roadmap" && (
                      <PreparationWorkstationView
                        onLaunchExercise={launchExerciseByType}
                        onLaunchAssessment={launchAssessmentByType}
                      />
                    )}
                    {activeTab === "exercises" && <ExercisesView />}
                    {activeTab === "assessment" && <AssessmentView />}
                    {activeTab === "statistics" && <StatisticsWorkstationView />}
                    {activeTab === "mistakes" && <MistakeBankView />}
                    {activeTab === "cv-studio" && <CvStudioWorkstationView />}
                    {activeTab === "star-studio" && <StarStudioView />}
                    {activeTab === "kraepelin" && <KraepelinLabView />}
                    {activeTab === "artifacts" && <ArtifactsLibraryView />}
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
            {activeQuiz ? <WebQuizRunner /> : lastQuizResult ? <WebQuizResults /> : null}
          </Suspense>
        </WorkstationErrorBoundary>
      )}

      {/* Mobile Floating Dock Navigation (Accrual style) */}
      {!hasSpatialOverlay && (
        <nav
          aria-label="Navigasi Mobile"
          className="lg:hidden fixed bottom-3 left-3 right-3 z-40 floating-dock px-3 py-2 flex items-center justify-around"
        >
          {[
            { id: "dashboard" as const, label: "Beranda", icon: Home },
            { id: "roadmap" as const, label: "Rencana", icon: CalendarClock },
            { id: "exercises" as const, label: "Exercices", icon: BookOpen },
            { id: "assessment" as const, label: "CAT CBT", icon: Clock },
            { id: "cv-studio" as const, label: "CV ATS", icon: FileText },
          ].map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => selectTab(item.id)}
                className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 text-[11px] font-semibold transition-all ${
                  isActive ? "dynamic-island-tab-active" : "text-[var(--text-tertiary)]"
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                {isActive && <span>{item.label}</span>}
              </button>
            );
          })}
        </nav>
      )}

      <CommandPaletteModal
        open={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigateTab={selectTab}
        onLaunchExercise={launchExerciseByType}
        onLaunchAssessment={launchAssessmentByType}
      />

      <TrackSwitcherModal
        open={trackModalOpen}
        onClose={() => setTrackModalOpen(false)}
      />

      <QuotaGateModal />
    </div>
  );
};
