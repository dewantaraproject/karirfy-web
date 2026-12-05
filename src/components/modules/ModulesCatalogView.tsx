import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Clock,
  Search,
  Zap,
} from "lucide-react";
import {
  LEARNING_MODULE_COUNT,
  LEARNING_MODULE_PHASES,
  LEARNING_MODULES_META,
} from "../../data/modules";
import {
  loadModuleProgress,
  MODULE_PROGRESS_EVENT,
  type ModuleProgressState,
} from "../../lib/moduleProgressService";
import { ModuleReaderModal } from "./ModuleReaderModal";
import { cn } from "../../lib/utils";

const PHASE_ACCENT_DOT: Record<string, string> = {
  "c-rose": "bg-rose-400",
  "c-dune": "bg-amber-400",
  "c-mauve": "bg-violet-400",
  "c-graphite": "bg-sky-400",
  "c-crimson": "bg-orange-400",
};

export interface ModulesCatalogViewProps {
  initialModuleId?: string | null;
  onInitialModuleHandled?: () => void;
  onLaunchExercise?: (topicType: string) => void;
  onOpenExercisesTab?: () => void;
}

export const ModulesCatalogView: React.FC<ModulesCatalogViewProps> = ({
  initialModuleId,
  onInitialModuleHandled,
  onLaunchExercise,
  onOpenExercisesTab,
}) => {
  const [progress, setProgress] = useState<ModuleProgressState>(() =>
    loadModuleProgress(),
  );
  const [query, setQuery] = useState("");
  const [phaseFilter, setPhaseFilter] = useState<string>("all");
  const [trackFilter, setTrackFilter] = useState<"all" | "foundation" | "skd_walkthrough">("all");
  const [statusFilter, setStatusFilter] = useState<
    "all" | "todo" | "done" | "bookmarked"
  >("all");
  const [activeModuleId, setActiveModuleId] = useState<string | null>(null);

  useEffect(() => {
    const onUpdated = () => {
      setProgress(loadModuleProgress());
    };
    window.addEventListener(MODULE_PROGRESS_EVENT, onUpdated);
    return () => window.removeEventListener(MODULE_PROGRESS_EVENT, onUpdated);
  }, []);

  // Support deep-link ?open=mod-xx from URL or Command Palette
  useEffect(() => {
    if (!initialModuleId || !initialModuleId.trim()) return;
    const match = LEARNING_MODULES_META.find((m) => m.id === initialModuleId.trim());
    if (match) {
      setActiveModuleId(match.id);
      onInitialModuleHandled?.();
    }
  }, [initialModuleId, onInitialModuleHandled]);

  const completedSet = useMemo(
    () => new Set(progress.completedModuleIds),
    [progress.completedModuleIds],
  );

  const bookmarkedSet = useMemo(
    () => new Set(progress.bookmarkedModuleIds ?? []),
    [progress.bookmarkedModuleIds],
  );

  const overallPct = Math.round(
    (completedSet.size / Math.max(1, LEARNING_MODULE_COUNT)) * 100,
  );

  const moduleById = useMemo(
    () => new Map(LEARNING_MODULES_META.map((m) => [m.id, m])),
    [],
  );

  const nextRecommendedModule = useMemo(() => {
    if (
      progress.lastViewedModuleId &&
      !completedSet.has(progress.lastViewedModuleId)
    ) {
      const last = moduleById.get(progress.lastViewedModuleId);
      if (last) return last;
    }
    const firstUncompleted = LEARNING_MODULES_META.find(
      (m) => !completedSet.has(m.id),
    );
    return firstUncompleted ?? LEARNING_MODULES_META[0];
  }, [progress.lastViewedModuleId, completedSet, moduleById]);

  const hasSkdWalkthrough = useMemo(
    () => LEARNING_MODULE_PHASES.some((p) => p.track === "skd_walkthrough"),
    [],
  );

  const trackPhases = useMemo(
    () =>
      LEARNING_MODULE_PHASES.filter((phase) => {
        if (trackFilter === "all") return true;
        return (phase.track ?? "foundation") === trackFilter;
      }),
    [trackFilter],
  );

  const filteredPhases = useMemo(() => {
    const q = query.trim().toLowerCase();

    return trackPhases.filter(
      (phase) =>
        phaseFilter === "all" || String(phase.phaseNumber) === phaseFilter,
    )
      .map((phase) => {
        const allPhaseModules = phase.moduleIds
          .map((id) => moduleById.get(id))
          .filter((m): m is NonNullable<typeof m> => Boolean(m));

        const phaseDoneCount = allPhaseModules.filter((m) =>
          completedSet.has(m.id),
        ).length;

        const visibleModules = allPhaseModules.filter((mod) => {
          const isDone = completedSet.has(mod.id);
          const isBookmarked = bookmarkedSet.has(mod.id);
          if (statusFilter === "done" && !isDone) return false;
          if (statusFilter === "todo" && isDone) return false;
          if (statusFilter === "bookmarked" && !isBookmarked) return false;
          if (!q) return true;

          return (
            mod.title.toLowerCase().includes(q) ||
            mod.subtitle.toLowerCase().includes(q) ||
            mod.levelBadge.toLowerCase().includes(q) ||
            mod.phaseName.toLowerCase().includes(q) ||
            String(mod.moduleNumber).padStart(2, "0").includes(q) ||
            String(mod.moduleNumber).includes(q) ||
            mod.tags.some((t) => t.toLowerCase().includes(q))
          );
        });

        return {
          phase,
          totalCount: allPhaseModules.length,
          doneCount: phaseDoneCount,
          pct: allPhaseModules.length
            ? Math.round((phaseDoneCount / allPhaseModules.length) * 100)
            : 0,
          modules: visibleModules,
        };
      })
      .filter((entry) => entry.modules.length > 0);
  }, [query, phaseFilter, trackPhases, statusFilter, completedSet, bookmarkedSet, moduleById]);

  return (
    <div className="space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-3">
        <div className="min-w-0">
          <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
            Modul Belajar Karirfy
          </h1>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            {LEARNING_MODULE_COUNT} modul konsep terstruktur dalam {LEARNING_MODULE_PHASES.length} fase untuk CPNS SKD (TWK, TIU, TKP), BUMN AKHLAK, dan TBS LPDP beserta diagram interaktif &amp; latihan kuis.
          </p>
        </div>
        <span className="shrink-0 w-fit px-3 py-1.5 rounded-full apple-sub-box text-[11px] font-semibold text-[var(--text-secondary)] whitespace-nowrap">
          {LEARNING_MODULE_PHASES.length} Fase · {LEARNING_MODULE_COUNT} Modul · TWK, TIU, TKP &amp; AKHLAK
        </span>
      </div>

      {/* Hero Continue Banner (Jewel Crimson Glass) */}
      <div className="c-crimson p-5 sm:p-6 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1.5 min-w-0">
            <div className="flex flex-wrap items-center gap-2 text-[10px] font-bold uppercase tracking-wider text-white/85">
              <span className="px-2.5 py-0.5 rounded-full bg-black/25 border border-white/20">
                {nextRecommendedModule.levelBadge}
              </span>
              <span className="amount">
                Progres Kurikulum: {completedSet.size}/{LEARNING_MODULE_COUNT} Modul ({overallPct}%)
              </span>
            </div>
            <h2 className="text-lg sm:text-2xl font-bold text-white leading-snug">
              {nextRecommendedModule.title}
            </h2>
            <p className="text-xs sm:text-sm text-white/85 line-clamp-2 max-w-2xl">
              {nextRecommendedModule.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <button
              type="button"
              onClick={() => {
                if (onOpenExercisesTab) {
                  onOpenExercisesTab();
                } else if (onLaunchExercise) {
                  onLaunchExercise(nextRecommendedModule.linkedExerciseType);
                }
              }}
              className="h-9 px-3.5 rounded-full bg-black/25 border border-white/25 text-white text-xs font-bold inline-flex items-center gap-1.5 hover:bg-black/35 cursor-pointer transition"
            >
              <Zap className="w-3.5 h-3.5" />
              <span>Buka Exercises</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveModuleId(nextRecommendedModule.id)}
              className="h-9 px-4 rounded-full bg-white text-[#0b0b0d] text-xs font-bold inline-flex items-center gap-1.5 hover:opacity-90 cursor-pointer transition"
            >
              <span>Lanjutkan Modul</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <div className="h-1.5 w-full rounded-full bg-black/25 overflow-hidden">
          <div
            className="h-full rounded-full bg-white transition-all duration-300"
            style={{ width: `${Math.max(2, overallPct)}%` }}
          />
        </div>
      </div>

      {/* Filter Bar */}
      <div className="apple-card p-4 flex flex-col xl:flex-row xl:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari modul (KABATAKU, JKW, Silogisme, Pancasila, UUD 1945, TKP, AKHLAK...)"
            aria-label="Cari modul belajar"
            className="w-full pl-9 pr-3 py-2 rounded-xl apple-sub-box text-xs text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2 min-w-0 max-w-full">
          {hasSkdWalkthrough && (
            <div className="apple-segmented-track shrink-0">
              {(
                [
                  { id: "all", label: `Semua (${LEARNING_MODULE_COUNT})` },
                  { id: "foundation", label: "Kurikulum Fondasi" },
                  { id: "skd_walkthrough", label: "Bedah Tryout SKD" },
                ] as const
              ).map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => {
                    setTrackFilter(t.id);
                    setPhaseFilter("all");
                  }}
                  className={cn(
                    "apple-segmented-btn whitespace-nowrap shrink-0",
                    trackFilter === t.id && "apple-segmented-btn-active",
                  )}
                >
                  {t.label}
                </button>
              ))}
            </div>
          )}
          <div className="apple-segmented-track max-w-full overflow-x-auto no-scrollbar">
            <button
              type="button"
              onClick={() => setPhaseFilter("all")}
              className={cn(
                "apple-segmented-btn whitespace-nowrap shrink-0",
                phaseFilter === "all" && "apple-segmented-btn-active",
              )}
            >
              Semua Fase
            </button>
            {trackPhases.map((phase) => (
              <button
                key={phase.phaseNumber}
                type="button"
                onClick={() => setPhaseFilter(String(phase.phaseNumber))}
                className={cn(
                  "apple-segmented-btn whitespace-nowrap shrink-0",
                  phaseFilter === String(phase.phaseNumber) &&
                    "apple-segmented-btn-active",
                )}
              >
                {phase.code}
              </button>
            ))}
          </div>

          <div className="apple-segmented-track shrink-0">
            {(
              [
                { id: "all", label: "Semua" },
                { id: "todo", label: "Belum" },
                { id: "done", label: "Selesai" },
                {
                  id: "bookmarked",
                  label:
                    bookmarkedSet.size > 0
                      ? `Favorit (${bookmarkedSet.size})`
                      : "Favorit",
                },
              ] as const
            ).map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setStatusFilter(s.id)}
                className={cn(
                  "apple-segmented-btn whitespace-nowrap shrink-0",
                  statusFilter === s.id && "apple-segmented-btn-active",
                )}
              >
                {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* 6-Phase Catalog Sections */}
      {filteredPhases.length === 0 ? (
        <div className="apple-card p-8 text-center space-y-2">
          <p className="text-sm font-bold text-[var(--text-primary)]">
            {statusFilter === "bookmarked" && bookmarkedSet.size === 0
              ? "Belum ada modul favorit yang disimpan."
              : "Tidak ada modul yang cocok dengan filter pencarian."}
          </p>
          {statusFilter === "bookmarked" && bookmarkedSet.size === 0 && (
            <p className="text-xs text-[var(--text-secondary)] max-w-md mx-auto">
              Buka modul belajar mana saja lalu klik tombol Favorit untuk menandai rumus dan diagram penting.
            </p>
          )}
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setTrackFilter("all");
              setPhaseFilter("all");
              setStatusFilter("all");
            }}
            className="text-xs font-semibold text-[var(--text-secondary)] underline cursor-pointer"
          >
            Reset semua filter
          </button>
        </div>
      ) : (
        <div className="space-y-8">
          {filteredPhases.map(({ phase, totalCount, doneCount, pct, modules }) => {
            const dotColor = PHASE_ACCENT_DOT[phase.tone] || "bg-emerald-400";

            return (
              <section key={phase.phaseNumber} className="space-y-4">
                {/* Phase Header Slab */}
                <div className="apple-card p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="space-y-1.5 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full apple-sub-box text-[10px] font-bold uppercase tracking-wider text-[var(--text-primary)]">
                        <span className={cn("w-1.5 h-1.5 rounded-full", dotColor)} />
                        <span>{phase.focusLabel}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
                        {phase.code} · {totalCount} Modul
                      </span>
                    </div>
                    <h2 className="text-lg sm:text-xl font-bold tracking-tight text-[var(--text-primary)]">
                      {phase.fullName}
                    </h2>
                    <p className="text-xs text-[var(--text-secondary)] leading-relaxed max-w-3xl">
                      {phase.subtitle}
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row lg:flex-col items-stretch sm:items-center lg:items-end gap-2.5 shrink-0">
                    <div className="w-full sm:w-48 space-y-1">
                      <div className="flex items-center justify-between text-[11px]">
                        <span className="text-[var(--text-tertiary)] font-medium">
                          Progres Fase
                        </span>
                        <span className="font-bold text-[var(--text-primary)] amount">
                          {doneCount}/{totalCount} ({pct}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--line)] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>

                    {onLaunchExercise && (
                      <button
                        type="button"
                        onClick={() => onLaunchExercise(phase.linkedExerciseType)}
                        className="h-8 px-3 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)] inline-flex items-center justify-center gap-1 hover:opacity-85 cursor-pointer self-start sm:self-auto lg:self-end"
                      >
                        <Zap className="w-3 h-3" />
                        <span>Exercises</span>
                      </button>
                    )}
                  </div>
                </div>

                {/* Phase Modules 3-Column Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5">
                  {modules.map((mod) => {
                    const isDone = completedSet.has(mod.id);
                    const isBookmarked = bookmarkedSet.has(mod.id);
                    const isNext = mod.id === nextRecommendedModule.id;
                    const bestScore = progress.bestScores[mod.id];
                    const numLabel = String(mod.moduleNumber).padStart(2, "0");

                    return (
                      <button
                        key={mod.id}
                        type="button"
                        data-phase-tone={phase.tone}
                        onClick={() => setActiveModuleId(mod.id)}
                        className={cn(
                          "roadmap-module-card p-5 text-left flex flex-col justify-between gap-3.5 hover:-translate-y-0.5 transition-all cursor-pointer group",
                          isDone && "ring-1 ring-[var(--phase-border)]",
                          isNext && !isDone && "ring-2 ring-[var(--phase-border)]",
                        )}
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="roadmap-module-pill px-2.5 py-0.5 rounded-full text-[10px] font-bold amount">
                              Modul {numLabel}
                            </span>
                            <div className="flex items-center gap-1.5">
                              {isBookmarked && (
                                <span
                                  className="w-5 h-5 rounded-full apple-sub-box inline-flex items-center justify-center shrink-0"
                                  title="Tersimpan di Favorit"
                                  aria-label="Tersimpan di Favorit"
                                  style={{ color: "var(--phase-ink)" }}
                                >
                                  <Bookmark className="w-3 h-3 fill-current" />
                                </span>
                              )}
                              {isNext && !isDone && (
                                <span className="px-2 py-0.5 rounded-full gm-cta-grad text-[9.5px] font-bold">
                                  Aktif
                                </span>
                              )}
                              {typeof bestScore === "number" && (
                                <span className="text-[10px] font-bold text-[var(--text-tertiary)] amount">
                                  {bestScore}%
                                </span>
                              )}
                              {isDone && (
                                <span
                                  className="w-5 h-5 rounded-full gm-cta-grad inline-flex items-center justify-center shrink-0"
                                  style={{ padding: 0 }}
                                >
                                  <CheckCircle2 className="w-3 h-3 text-white" />
                                </span>
                              )}
                            </div>
                          </div>

                          <h3 className="text-sm font-bold text-[var(--text-primary)] leading-snug group-hover:text-[var(--text-primary)]">
                            {mod.title}
                          </h3>
                          <p className="text-xs text-[var(--text-secondary)] line-clamp-2 leading-relaxed">
                            {mod.subtitle}
                          </p>
                        </div>

                        <div
                          className="flex items-center justify-between text-[11px] text-[var(--text-tertiary)] pt-2.5 border-t"
                          style={{ borderColor: "var(--phase-border)" }}
                        >
                          <span className="inline-flex items-center gap-1">
                            <Clock className="w-3 h-3" />
                            <span>~{mod.estimatedMinutes} mnt</span>
                          </span>
                          <span
                            className="font-bold inline-flex items-center gap-1 group-hover:translate-x-0.5 transition-transform"
                            style={{ color: "var(--phase-ink)" }}
                          >
                            <span>{isDone ? "Tinjau Lagi" : "Pelajari"}</span>
                            <ArrowRight className="w-3 h-3" />
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      )}

      <ModuleReaderModal
        open={Boolean(activeModuleId)}
        moduleId={activeModuleId}
        onClose={() => setActiveModuleId(null)}
        onSelectModuleId={(nextId) => setActiveModuleId(nextId)}
        onLaunchExercise={onLaunchExercise}
        progress={progress}
        onProgressChange={setProgress}
      />
    </div>
  );
};
