import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowRight,
  BookOpen,
  Clock,
  GraduationCap,
  Layers,
  Search,
  Terminal,
  X,
} from "lucide-react";
import {
  ASSESSMENT_CATEGORIES,
  EXERCISE_DOMAINS,
  TOTAL_ASSESSMENT_BATTERIES,
  TOTAL_EXERCISE_TOPICS,
} from "../../data/curriculum";
import {
  LEARNING_MODULE_COUNT,
  LEARNING_MODULE_PHASES,
  LEARNING_MODULES_META,
} from "../../data/modules";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { useModalDialog } from "../../hooks/useModalDialog";
import { cn } from "../../lib/utils";
import type { NavTabId } from "./Sidebar";

interface CommandPaletteModalProps {
  open: boolean;
  onClose: () => void;
  onNavigateTab: (tab: NavTabId) => void;
  onLaunchExercise: (topicType: string) => void;
  onLaunchAssessment: (batteryType: string) => void;
  onOpenArtifact?: (artifactId: string | number) => void;
  onOpenModule?: (moduleId: string) => void;
}

interface PaletteItem {
  id: string;
  group: "views" | "modules" | "topics" | "batteries" | "artifacts";
  label: string;
  sub: string;
  onSelect: () => void;
}

export const CommandPaletteModal: React.FC<CommandPaletteModalProps> = ({
  open,
  onClose,
  onNavigateTab,
  onLaunchExercise,
  onLaunchAssessment,
  onOpenArtifact,
  onOpenModule,
}) => {
  const { artifacts } = useKarirfyData();
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const itemRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const dialogRef = useModalDialog({
    open,
    onClose,
    initialFocusRef: inputRef,
  });

  useEffect(() => {
    if (open) {
      setQuery("");
      setActiveIndex(0);
    }
  }, [open]);

  const sections = useMemo(() => {
    const q = query.trim().toLowerCase();
    const views: { label: string; sub: string; tab: NavTabId }[] = [
      { label: "Ringkasan Workstation", sub: "Ringkasan kesiapan & misi harian", tab: "dashboard" },
      { label: "Rencana & Kalkulator CPNS 2026", sub: "Kurikulum 4 Fase + 40/60 SKD SKB", tab: "roadmap" },
      {
        label: `Modul Belajar (${LEARNING_MODULE_COUNT} Modul)`,
        sub: `Kurikulum ${LEARNING_MODULE_PHASES.length} Fase Numerik, Logika, Figural, TWK, TKP & AKHLAK`,
        tab: "modules",
      },
      { label: `Exercises (${TOTAL_EXERCISE_TOPICS} Topik)`, sub: "Latihan per domain", tab: "exercises" },
      {
        label: "Assessment & Tryout Akhir Pekan",
        sub: `${TOTAL_ASSESSMENT_BATTERIES} Paket Simulasi`,
        tab: "assessment",
      },
      { label: "Analitik Kesiapan & Pacing", sub: "Radar & Tren Skor", tab: "statistics" },
      { label: "Riwayat & Evaluasi (SRS)", sub: "Riwayat assessment, kelemahan & bank evaluasi SRS", tab: "mistakes" },
      { label: "Studio CV ATS Gratis", sub: "16 Template ekspor PDF & DOCX", tab: "cv-studio" },
      { label: "Lab Kraepelin", sub: "Ketahanan fokus dengan keyboard numpad", tab: "kraepelin" },
      {
        label: "Lab Mencongak (Hitung Cepat)",
        sub: "Perkalian, pembagian, kuadrat, faktorial & akar dari nol (100% Gratis)",
        tab: "mencongak",
      },
      { label: "Pustaka Artifact", sub: "Esai konseptual & regulasi", tab: "artifacts" },
      { label: "Pengaturan & Tautan QR", sub: "Profil, Paket Pro & sinkronisasi iOS", tab: "settings" },
    ];

    const matchedViews: PaletteItem[] = views
      .filter((v) => !q || v.label.toLowerCase().includes(q) || v.sub.toLowerCase().includes(q))
      .slice(0, q ? 5 : 4)
      .map((v) => ({
        id: `view:${v.tab}`,
        group: "views",
        label: v.label,
        sub: v.sub,
        onSelect: () => {
          onNavigateTab(v.tab);
          onClose();
        },
      }));

    const matchedModules: PaletteItem[] = LEARNING_MODULES_META.filter(
      (m) =>
        !q ||
        m.title.toLowerCase().includes(q) ||
        m.subtitle.toLowerCase().includes(q) ||
        m.levelBadge.toLowerCase().includes(q) ||
        m.phaseName.toLowerCase().includes(q) ||
        m.tags.some((t) => t.toLowerCase().includes(q)) ||
        String(m.moduleNumber).padStart(2, "0").includes(q),
    )
      .slice(0, q ? 6 : 3)
      .map((mod) => ({
        id: `module:${mod.id}`,
        group: "modules" as const,
        label: `Modul ${String(mod.moduleNumber).padStart(2, "0")}: ${mod.title}`,
        sub: `${mod.phaseName} · ~${mod.estimatedMinutes} mnt`,
        onSelect: () => {
          if (onOpenModule) {
            onOpenModule(mod.id);
          } else {
            onNavigateTab("modules");
          }
          onClose();
        },
      }));

    const matchedTopics: PaletteItem[] = EXERCISE_DOMAINS.flatMap((dom) =>
      dom.topics
        .filter(
          (t) =>
            !q ||
            t.title.toLowerCase().includes(q) ||
            t.type.toLowerCase().includes(q) ||
            dom.label.toLowerCase().includes(q),
        )
        .map((t) => ({
          id: `topic:${t.type}`,
          group: "topics" as const,
          label: t.title,
          sub: `${dom.shortLabel} · ${t.defaultQuestions} soal · ${t.defaultMinutes} menit`,
          onSelect: () => {
            onLaunchExercise(t.type);
            onClose();
          },
        })),
    ).slice(0, q ? 6 : 3);

    const matchedBatteries: PaletteItem[] = ASSESSMENT_CATEGORIES.flatMap((cat) =>
      cat.batteries
        .filter(
          (b) =>
            !q ||
            b.title.toLowerCase().includes(q) ||
            b.type.toLowerCase().includes(q) ||
            cat.label.toLowerCase().includes(q),
        )
        .map((b) => ({
          id: `battery:${b.type}`,
          group: "batteries" as const,
          label: b.title,
          sub: `${cat.shortLabel} · ${b.defaultQuestions} soal · ${b.defaultMinutes} menit`,
          onSelect: () => {
            onLaunchAssessment(b.type);
            onClose();
          },
        })),
    ).slice(0, q ? 6 : 3);

    const matchedArtifacts: PaletteItem[] = artifacts
      .filter(
        (a) =>
          !q ||
          a.title.toLowerCase().includes(q) ||
          a.summary.toLowerCase().includes(q),
      )
      .slice(0, q ? 4 : 2)
      .map((art) => ({
        id: `artifact:${art.id}`,
        group: "artifacts" as const,
        label: art.title,
        sub: `${art.readTime} menit baca`,
        onSelect: () => {
          if (onOpenArtifact) {
            onOpenArtifact(art.id);
          } else {
            onNavigateTab("artifacts");
          }
          onClose();
        },
      }));

    const flat = [
      ...matchedViews,
      ...matchedModules,
      ...matchedTopics,
      ...matchedBatteries,
      ...matchedArtifacts,
    ];

    return {
      flat,
      groups: [
        { key: "views", title: "Navigasi Workstation", items: matchedViews, icon: Terminal },
        {
          key: "modules",
          title: `Modul Belajar (${LEARNING_MODULE_COUNT} Modul)`,
          items: matchedModules,
          icon: GraduationCap,
        },
        { key: "topics", title: "Topik Latihan", items: matchedTopics, icon: BookOpen },
        { key: "batteries", title: "Simulasi & Assessment CAT", items: matchedBatteries, icon: Clock },
        { key: "artifacts", title: "Pustaka Artifact", items: matchedArtifacts, icon: Layers },
      ].filter((g) => g.items.length > 0),
    };
  }, [
    query,
    artifacts,
    onClose,
    onNavigateTab,
    onLaunchExercise,
    onLaunchAssessment,
    onOpenArtifact,
    onOpenModule,
  ]);

  useEffect(() => {
    setActiveIndex(0);
  }, [query]);

  useEffect(() => {
    if (!open) return;
    const activeEl = itemRefs.current[activeIndex];
    if (activeEl && typeof activeEl.scrollIntoView === "function") {
      activeEl.scrollIntoView({ block: "nearest" });
    }
  }, [activeIndex, open]);

  if (!open) return null;

  const flatCount = sections.flat.length;
  const safeActiveIndex = flatCount > 0 ? Math.min(activeIndex, flatCount - 1) : -1;

  const handleInputKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (flatCount === 0) return;
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setActiveIndex((prev) => (prev + 1) % flatCount);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setActiveIndex((prev) => (prev - 1 + flatCount) % flatCount);
    } else if (e.key === "Home") {
      e.preventDefault();
      setActiveIndex(0);
    } else if (e.key === "End") {
      e.preventDefault();
      setActiveIndex(flatCount - 1);
    } else if (e.key === "Enter" && safeActiveIndex >= 0) {
      e.preventDefault();
      sections.flat[safeActiveIndex]?.onSelect();
    }
  };

  let runningIndex = 0;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center pt-[10vh] px-4 bg-black/60 backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Spotlight Karirfy"
    >
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="dynamic-island-shell relative w-full max-w-2xl overflow-hidden shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="dynamic-island-specular-rim" />
        <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--glass-border)]">
          <Search className="w-4 h-4 text-[var(--text-tertiary)] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            role="combobox"
            aria-expanded="true"
            aria-controls="command-palette-listbox"
            aria-activedescendant={
              safeActiveIndex >= 0 ? `palette-opt-${safeActiveIndex}` : undefined
            }
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={handleInputKeyDown}
            placeholder="Ketik modul belajar, topik latihan, simulasi SKD, CV ATS, atau halaman..."
            className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0 text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            aria-label="Tutup Spotlight"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>

        <div
          id="command-palette-listbox"
          role="listbox"
          className="max-h-[60vh] overflow-y-auto p-3 space-y-4"
        >
          {sections.groups.length === 0 ? (
            <div className="py-8 text-center text-xs text-[var(--text-tertiary)]">
              Tidak ada modul, topik, atau esai yang cocok dengan "{query}".
            </div>
          ) : (
            sections.groups.map((group) => {
              const Icon = group.icon;
              return (
                <div key={group.key}>
                  <div className="px-3 mb-1.5 text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                    {group.title}
                  </div>
                  <div className="space-y-1">
                    {group.items.map((item) => {
                      const idx = runningIndex;
                      runningIndex += 1;
                      const isActive = idx === safeActiveIndex;
                      return (
                        <button
                          key={item.id}
                          id={`palette-opt-${idx}`}
                          ref={(el) => {
                            itemRefs.current[idx] = el;
                          }}
                          role="option"
                          aria-selected={isActive}
                          type="button"
                          onMouseEnter={() => setActiveIndex(idx)}
                          onClick={item.onSelect}
                          className={cn(
                            "w-full px-3 py-2.5 rounded-xl flex items-center justify-between text-left transition-colors",
                            isActive
                              ? "bg-[var(--glass-bg-hover)] ring-1 ring-[var(--glass-border)]"
                              : "hover:bg-[var(--glass-bg-hover)]",
                          )}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            <Icon className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0" />
                            <div className="min-w-0">
                              <div className="text-xs font-semibold text-[var(--text-primary)] truncate">
                                {item.label}
                              </div>
                              <div className="text-[11px] text-[var(--text-tertiary)] truncate">
                                {item.sub}
                              </div>
                            </div>
                          </div>
                          <ArrowRight className="w-3.5 h-3.5 text-[var(--text-tertiary)] shrink-0 ml-2" />
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          )}
        </div>

        <div className="px-4 py-2 border-t border-[var(--glass-border)] flex items-center justify-between gap-2 whitespace-nowrap text-[10px] text-[var(--text-tertiary)]">
          <span>↑↓ Pilih · Enter Buka · Esc Tutup</span>
          <span className="shrink-0">{flatCount} hasil</span>
        </div>
      </div>
    </div>
  );
};
