import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Award,
  Bookmark,
  BookOpen,
  CheckCircle2,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eye,
  EyeOff,
  GitBranch,
  Moon,
  RotateCcw,
  Search,
  Sparkles,
  Stethoscope,
  Sun,
  Trophy,
  X,
  Zap,
} from "lucide-react";
import {
  LEARNING_MODULE_COUNT,
  LEARNING_MODULE_PHASES,
  LEARNING_MODULES_META,
  loadLearningModuleById,
} from "../../data/modules";
import {
  markModuleCompleted,
  recordModuleQuizScore,
  setModuleLastViewed,
  setModuleReaderFontSize,
  toggleModuleBookmark,
  toggleModuleCompleted,
  type ModuleProgressState,
  type ModuleReaderFontSize,
} from "../../lib/moduleProgressService";
import {
  getSavedQuestionId,
  loadSavedQuestions,
  saveSavedQuestions,
} from "../../lib/mistakeBankService";
import { toLocalISO } from "../../lib/curriculumRoadmap";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import {
  FormulaDisplay,
  ModuleRichMarkdown,
  renderInlineMarkdown,
} from "./ModuleRichMarkdown";
import { ModuleDiagramFrame } from "./ModuleDiagramFrame";
import { ModuleDrillArena } from "./ModuleDrillArena";
import { themeQuestionSvg } from "../../lib/questionSvg";
import { cn } from "../../lib/utils";
import type { QuestionItem } from "../../types";
import type { LearningModule, ModulePracticeQuestion } from "../../types/modules";

type ModuleReaderTab = "quick" | "logic" | "practice";

const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;
const FONT_CYCLE: ModuleReaderFontSize[] = ["sm", "md", "lg"];
const FONT_LABELS: Record<ModuleReaderFontSize, string> = {
  sm: "Kecil",
  md: "Normal",
  lg: "Besar",
};

export interface ModuleReaderModalProps {
  open: boolean;
  moduleId: string | null;
  onClose: () => void;
  onSelectModuleId: (moduleId: string) => void;
  onLaunchExercise?: (exerciseType: string) => void;
  progress: ModuleProgressState;
  onProgressChange: (next: ModuleProgressState) => void;
  onRecordMistakes?: (
    items: Array<{ question: QuestionItem; userAnswer: string }>,
  ) => void;
}

function buildKarirfyQuestionFromPractice(
  mod: LearningModule,
  q: ModulePracticeQuestion,
  chosenText: string,
): { question: QuestionItem; userAnswer: string } {
  const options = q.options.map((text, idx) => ({
    id: OPTION_LETTERS[idx] ?? String(idx + 1),
    text,
  }));
  const correctIdx = q.options.findIndex((opt) => opt === q.correctAnswer);
  const chosenIdx = q.options.findIndex((opt) => opt === chosenText);
  const correctId = options[correctIdx]?.id ?? "A";
  const chosenId = options[chosenIdx]?.id ?? chosenText;

  const question: QuestionItem = {
    id: `mod-${mod.id}-${q.id}`,
    question: q.question,
    options,
    correct: correctId,
    discussion: `Pembahasan (${q.ruleReference}): ${q.explanation}`,
    type: mod.linkedExerciseType,
    category: `Modul ${String(mod.moduleNumber).padStart(2, "0")}: ${mod.title}`,
  };

  return { question, userAnswer: chosenId };
}

function fallbackPersistModuleMistakes(
  items: Array<{ question: QuestionItem; userAnswer: string }>,
): void {
  if (!items.length) return;
  const current = loadSavedQuestions();
  const next = { ...current };
  const nowISO = new Date().toISOString();
  const todayISO = toLocalISO(new Date());

  for (const { question, userAnswer } of items) {
    const id = getSavedQuestionId(question);
    const existing = next[id];
    next[id] = {
      id,
      question,
      isMistake: true,
      isBookmarked: existing?.isBookmarked ?? false,
      lastUserAnswer: userAnswer,
      failureReason: "wrong",
      wrongCount: (existing?.wrongCount ?? 0) + 1,
      userNote: existing?.userNote,
      updatedAt: nowISO,
      srsStage: 0,
      nextReviewAt: todayISO,
      lastReviewedAt: todayISO,
    };
  }
  saveSavedQuestions(next);
}

export const ModuleReaderModal: React.FC<ModuleReaderModalProps> = ({
  open,
  moduleId,
  onClose,
  onSelectModuleId,
  onLaunchExercise,
  progress,
  onProgressChange,
  onRecordMistakes,
}) => {
  const { theme, toggleTheme } = useTheme();

  let authContext: ReturnType<typeof useAuth> | null = null;
  try {
    authContext = useAuth();
  } catch {
    authContext = null;
  }

  let dataContext: ReturnType<typeof useKarirfyData> | null = null;
  try {
    dataContext = useKarirfyData();
  } catch {
    dataContext = null;
  }

  const [loadedModule, setLoadedModule] = useState<LearningModule | null>(null);
  const [loadingModule, setLoadingModule] = useState(false);
  const [activeTab, setActiveTab] = useState<ModuleReaderTab>("quick");
  const [isSelectorOpen, setIsSelectorOpen] = useState(false);
  const [selectorQuery, setSelectorQuery] = useState("");
  const [scrollProgress, setScrollProgress] = useState(0);
  const [selfTestMode, setSelfTestMode] = useState(false);
  const [revealedExamples, setRevealedExamples] = useState<Record<string, boolean>>({});
  const [userAnswers, setUserAnswers] = useState<Record<string, string>>({});
  const [submittedQuiz, setSubmittedQuiz] = useState<Record<string, boolean>>({});
  const [revealedFixes, setRevealedFixes] = useState<Record<string, boolean>>({});
  const [revealedGuided, setRevealedGuided] = useState<Record<string, boolean>>({});
  const [quizFinished, setQuizFinished] = useState(false);
  const [practiceMode, setPracticeMode] = useState<"list" | "drill">("list");

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const onProgressChangeRef = useRef(onProgressChange);
  onProgressChangeRef.current = onProgressChange;
  const lastTrackedModuleIdRef = useRef<string | null>(null);
  const isAuthenticatedRef = useRef(false);
  const isProRef = useRef(false);
  isAuthenticatedRef.current = Boolean(authContext?.user);
  isProRef.current = Boolean(dataContext?.quotaStatus.isPro);

  const activeIndex = useMemo(() => {
    if (!moduleId) return 0;
    const idx = LEARNING_MODULES_META.findIndex((m) => m.id === moduleId);
    return idx >= 0 ? idx : 0;
  }, [moduleId]);

  const currentMeta = LEARNING_MODULES_META[activeIndex] ?? LEARNING_MODULES_META[0];
  const prevMeta = activeIndex > 0 ? LEARNING_MODULES_META[activeIndex - 1] : null;
  const nextMeta =
    activeIndex < LEARNING_MODULES_META.length - 1
      ? LEARNING_MODULES_META[activeIndex + 1]
      : null;

  // Load full module lazily when opened or moduleId changes
  useEffect(() => {
    if (!open || !currentMeta?.id) {
      if (!open) lastTrackedModuleIdRef.current = null;
      return;
    }
    if (lastTrackedModuleIdRef.current !== currentMeta.id) {
      lastTrackedModuleIdRef.current = currentMeta.id;
      trackFunnelEvent(
        "module_open",
        "module_reader",
        {
          module_id: currentMeta.id,
          phase: currentMeta.phaseNumber,
        },
        {
          isAuthenticated: isAuthenticatedRef.current,
          isPro: isProRef.current,
        },
      );
    }
    let cancelled = false;
    setLoadingModule(true);
    setActiveTab("quick");
    setSelfTestMode(false);
    setRevealedExamples({});
    setUserAnswers({});
    setSubmittedQuiz({});
    setRevealedFixes({});
    setQuizFinished(false);
    setPracticeMode("list");

    const updated = setModuleLastViewed(currentMeta.id);
    onProgressChangeRef.current(updated);

    void loadLearningModuleById(currentMeta.id)
      .then((mod) => {
        if (cancelled) return;
        setLoadedModule(mod);
      })
      .finally(() => {
        if (!cancelled) setLoadingModule(false);
      });

    return () => {
      cancelled = true;
    };
  }, [open, currentMeta?.id]);

  // Reset scroll when module or tab changes
  useEffect(() => {
    if (!open) return;
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setScrollProgress(0);
  }, [open, currentMeta?.id, activeTab]);

  // Clear selector quick-search when selector or reader closes
  useEffect(() => {
    if (!open || !isSelectorOpen) {
      setSelectorQuery("");
    }
  }, [open, isSelectorOpen]);

  const handleReaderScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    const el = e.currentTarget;
    const maxScroll = el.scrollHeight - el.clientHeight;
    if (maxScroll <= 0) {
      setScrollProgress((prev) => (prev === 0 ? prev : 0));
      return;
    }
    const pct = Math.min(100, Math.max(0, Math.round((el.scrollTop / maxScroll) * 1000) / 10));
    setScrollProgress((prev) => (prev === pct ? prev : pct));
  }, []);

  // Escape key closes nested selector first, then reader modal
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      e.preventDefault();
      e.stopImmediatePropagation();
      if (isSelectorOpen) {
        setIsSelectorOpen(false);
      } else {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown, true);
    return () => window.removeEventListener("keydown", onKeyDown, true);
  }, [open, isSelectorOpen, onClose]);

  const handleSelectModule = useCallback(
    (nextId: string) => {
      setIsSelectorOpen(false);
      onSelectModuleId(nextId);
    },
    [onSelectModuleId],
  );

  const handleToggleCompleted = () => {
    const updated = toggleModuleCompleted(currentMeta.id);
    onProgressChange(updated);
  };

  const handleToggleBookmark = () => {
    const updated = toggleModuleBookmark(currentMeta.id);
    onProgressChange(updated);
  };

  const handleCycleFontSize = () => {
    const idx = FONT_CYCLE.indexOf(progress.readerFontSize);
    const nextSize = FONT_CYCLE[(idx + 1) % FONT_CYCLE.length];
    const updated = setModuleReaderFontSize(nextSize);
    onProgressChange(updated);
  };

  const handleLaunchTopicExercise = () => {
    if (!onLaunchExercise) return;
    onClose();
    onLaunchExercise(currentMeta.linkedExerciseType);
  };

  const logPracticeMistake = useCallback(
    (q: ModulePracticeQuestion, choice: string) => {
      if (!loadedModule) return;
      const payload = [buildKarirfyQuestionFromPractice(loadedModule, q, choice)];
      if (onRecordMistakes) {
        onRecordMistakes(payload);
      } else if (dataContext?.recordModuleQuizMistakes) {
        dataContext.recordModuleQuizMistakes(payload);
      } else {
        fallbackPersistModuleMistakes(payload);
      }
    },
    [loadedModule, onRecordMistakes, dataContext],
  );

  const handleDrillMasteryComplete = useCallback(
    (firstPassPct: number) => {
      if (!loadedModule) return;
      let updated = recordModuleQuizScore(loadedModule.id, firstPassPct);
      updated = markModuleCompleted(loadedModule.id);
      onProgressChangeRef.current(updated);
    },
    [loadedModule],
  );

  const handleAnswerSelect = (q: ModulePracticeQuestion, choice: string) => {
    if (!loadedModule || submittedQuiz[q.id]) return;

    const nextAnswers = { ...userAnswers, [q.id]: choice };
    const nextSubmitted = { ...submittedQuiz, [q.id]: true };
    setUserAnswers(nextAnswers);
    setSubmittedQuiz(nextSubmitted);

    // Log wrong answer immediately into Karirfy Bank Evaluasi SRS
    if (choice !== q.correctAnswer) {
      logPracticeMistake(q, choice);
    }

    const allQuestions = loadedModule.questions ?? [];
    const allAnswered =
      allQuestions.length > 0 && allQuestions.every((item) => nextSubmitted[item.id]);

    if (allAnswered) {
      setQuizFinished(true);
      const correctCount = allQuestions.filter(
        (item) => nextAnswers[item.id] === item.correctAnswer,
      ).length;
      const pct = Math.round((correctCount / allQuestions.length) * 100);
      let updated = recordModuleQuizScore(loadedModule.id, pct);
      if (pct >= 60) {
        updated = markModuleCompleted(loadedModule.id);
      }
      onProgressChange(updated);
    }
  };

  const resetQuiz = () => {
    setUserAnswers({});
    setSubmittedQuiz({});
    setQuizFinished(false);
    setPracticeMode("list");
  };

  const quizScore = useMemo(() => {
    const questions = loadedModule?.questions ?? [];
    if (questions.length === 0) return null;
    const correct = questions.filter((q) => userAnswers[q.id] === q.correctAnswer).length;
    return {
      correct,
      total: questions.length,
      pct: Math.round((correct / questions.length) * 100),
    };
  }, [userAnswers, loadedModule]);

  const phaseGroups = useMemo(() => {
    const metaById = new Map(LEARNING_MODULES_META.map((m) => [m.id, m]));
    return LEARNING_MODULE_PHASES.map((phase) => ({
      phase,
      modules: phase.moduleIds
        .map((id) => metaById.get(id))
        .filter((m): m is NonNullable<typeof m> => Boolean(m)),
    }));
  }, []);

  const normalizedSelectorQuery = selectorQuery.trim().toLowerCase();

  const filteredPhaseGroups = useMemo(() => {
    if (!normalizedSelectorQuery) return phaseGroups;
    return phaseGroups
      .map(({ phase, modules }) => ({
        phase,
        modules: modules.filter((m) => {
          const numStr = String(m.moduleNumber);
          const numPadded = numStr.padStart(2, "0");
          return (
            numStr.includes(normalizedSelectorQuery) ||
            numPadded.includes(normalizedSelectorQuery) ||
            m.title.toLowerCase().includes(normalizedSelectorQuery) ||
            m.subtitle.toLowerCase().includes(normalizedSelectorQuery) ||
            m.phaseName.toLowerCase().includes(normalizedSelectorQuery) ||
            m.tags.some((tag) => tag.toLowerCase().includes(normalizedSelectorQuery))
          );
        }),
      }))
      .filter((group) => group.modules.length > 0);
  }, [phaseGroups, normalizedSelectorQuery]);

  if (!open || !currentMeta) return null;

  const isCompleted = progress.completedModuleIds.includes(currentMeta.id);
  const isBookmarked = (progress.bookmarkedModuleIds ?? []).includes(currentMeta.id);
  const bestScore = progress.bestScores[currentMeta.id];
  const heroTone = currentMeta.tone;
  // Fase 8 (TIU): kaidah jadi rangkuman di akhir, kunci & audit opsi tampil setelah langkah.
  const recapLayout = currentMeta.phaseNumber === 8;
  const practiceCount =
    (loadedModule?.questions?.length ?? 5) +
    (loadedModule?.errorSpottingTasks?.length ?? 2);

  const centerNav = (
    <div className="flex items-center gap-2 shrink-0">
      <div
        role="tablist"
        aria-label="Tahapan pembelajaran modul"
        className="apple-segmented-track !p-[3px]"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "quick"}
          onClick={() => setActiveTab("quick")}
          className={cn(
            "apple-segmented-btn !px-2.5 !py-1.5 !text-[11.5px] inline-flex items-center gap-1.5 whitespace-nowrap",
            activeTab === "quick" && "apple-segmented-btn-active",
          )}
        >
          <BookOpen className="w-3.5 h-3.5 shrink-0" />
          <span>Materi &amp; Kaidah</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "logic"}
          onClick={() => setActiveTab("logic")}
          className={cn(
            "apple-segmented-btn !px-2.5 !py-1.5 !text-[11.5px] inline-flex items-center gap-1.5 whitespace-nowrap",
            activeTab === "logic" && "apple-segmented-btn-active",
          )}
        >
          <GitBranch className="w-3.5 h-3.5 shrink-0" />
          <span>Analisis &amp; Penerapan</span>
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "practice"}
          onClick={() => setActiveTab("practice")}
          className={cn(
            "apple-segmented-btn !px-2.5 !py-1.5 !text-[11.5px] inline-flex items-center gap-1.5 whitespace-nowrap",
            activeTab === "practice" && "apple-segmented-btn-active",
          )}
        >
          <Stethoscope className="w-3.5 h-3.5 shrink-0" />
          <span>Soal &amp; Pembahasan ({practiceCount})</span>
        </button>
      </div>

      <div className="flex items-center gap-0.5 apple-sub-box p-0.5 rounded-full shrink-0 border border-[var(--line)]">
        <button
          type="button"
          onClick={() => prevMeta && handleSelectModule(prevMeta.id)}
          disabled={!prevMeta}
          className="w-7 h-7 rounded-full disabled:opacity-30 text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
          aria-label="Modul Sebelumnya"
          title={prevMeta ? `Sebelumnya: ${prevMeta.title}` : "Modul pertama"}
        >
          <ChevronLeft className="w-3.5 h-3.5" />
        </button>
        <span className="text-[11px] px-1 font-bold text-[var(--text-primary)] amount">
          {activeIndex + 1}/{LEARNING_MODULE_COUNT}
        </span>
        <button
          type="button"
          onClick={() => nextMeta && handleSelectModule(nextMeta.id)}
          disabled={!nextMeta}
          className="w-7 h-7 rounded-full disabled:opacity-30 text-[var(--text-primary)] hover:bg-black/5 dark:hover:bg-white/10 transition-colors cursor-pointer disabled:cursor-not-allowed flex items-center justify-center"
          aria-label="Modul Berikutnya"
          title={nextMeta ? `Berikutnya: ${nextMeta.title}` : "Modul terakhir"}
        >
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );

  const headerBar = (
    <>
      {/* Left: [MODUL XX] pill + clickable Title with ChevronDown */}
      <div className="flex items-center gap-2 min-w-0 flex-1 overflow-hidden">
        <button
          type="button"
          onClick={() => setIsSelectorOpen(true)}
          aria-label={`Pilih Modul Belajar (${LEARNING_MODULE_COUNT} Modul)`}
          title={`Pilih Modul (${currentMeta.title})`}
          className="flex items-center gap-2 min-w-0 max-w-full px-2 py-1 -ml-1.5 rounded-full border border-transparent hover:border-[var(--line-strong)] hover:bg-black/[0.04] dark:hover:bg-white/[0.08] transition cursor-pointer"
        >
          <span className="hidden sm:inline-flex px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider bg-[var(--accent)] text-[var(--accent-ink)] shrink-0 amount">
            MODUL {String(currentMeta.moduleNumber).padStart(2, "0")}
          </span>
          <span className="block min-w-0 truncate text-sm sm:text-[15px] font-bold tracking-tight text-[var(--text-primary)]">
            {currentMeta.title}
          </span>
          <ChevronDown
            className="w-3.5 h-3.5 text-[var(--text-secondary)] shrink-0"
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Center (Desktop >= xl): 3-tab segmented track + stepper */}
      <div className="hidden xl:flex items-center justify-center shrink-0">{centerNav}</div>

      {/* Right: Aa font size cycle, Theme Sun/Moon, Tandai Selesai, Close */}
      <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
        <button
          type="button"
          onClick={handleCycleFontSize}
          aria-label={`Ubah ukuran teks bacaan (saat ini ${FONT_LABELS[progress.readerFontSize]})`}
          title={`Ukuran Teks: ${FONT_LABELS[progress.readerFontSize]} (klik untuk ubah)`}
          className="spatial-popup-btn h-8 px-2.5 rounded-full text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer"
        >
          <span>Aa</span>
          <span className="hidden sm:inline text-[9.5px] opacity-75 uppercase">
            {progress.readerFontSize}
          </span>
        </button>

        <button
          type="button"
          onClick={toggleTheme}
          aria-label={theme === "dark" ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
          title={theme === "dark" ? "Aktifkan Mode Terang" : "Aktifkan Mode Gelap"}
          className="spatial-popup-btn w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer"
        >
          {theme === "dark" ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
        </button>

        <button
          type="button"
          onClick={handleToggleCompleted}
          className={cn(
            "h-8 px-3 rounded-full text-[11.5px] font-bold inline-flex items-center gap-1.5 transition cursor-pointer shrink-0",
            isCompleted
              ? "spatial-popup-btn"
              : "bg-[var(--accent)] text-[var(--accent-ink)] hover:opacity-90",
          )}
        >
          <span>{isCompleted ? "Modul Selesai ✓" : "Tandai Selesai"}</span>
        </button>

        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup modul"
          title="Tutup modul"
          className="spatial-popup-btn w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer"
        >
          <X className="w-4 h-4" aria-hidden="true" />
        </button>
      </div>
    </>
  );

  const selectorOverlay = isSelectorOpen ? (
    <div
      className="fixed inset-0 z-[60] flex items-center justify-center p-3 sm:p-5 bg-black/55 backdrop-blur-md"
      onClick={() => setIsSelectorOpen(false)}
      role="dialog"
      aria-modal="true"
      aria-label="Katalog Modul Belajar Karirfy"
    >
      <div
        className="spatial-popup-outer relative w-full max-w-[1200px] max-h-[86dvh] rounded-[26px] p-3 sm:p-4 flex flex-col gap-2.5 overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <header className="shrink-0 px-2 flex items-center justify-between gap-3">
          <div className="min-w-0">
            <h2 className="text-sm sm:text-base font-bold text-[var(--text-primary)] truncate">
              Katalog Modul Belajar Karirfy
            </h2>
            <p className="text-[11px] text-[var(--text-tertiary)] truncate">
              Pilih dari {LEARNING_MODULE_COUNT} modul terstruktur Numerik, Logika, Figural, TWK, TKP, dan AKHLAK ({LEARNING_MODULE_PHASES.length} fase)
            </p>
          </div>
          <button
            type="button"
            onClick={() => setIsSelectorOpen(false)}
            aria-label="Tutup pemilih modul"
            className="spatial-popup-btn w-8 h-8 rounded-full inline-flex items-center justify-center cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </header>

        <div className="shrink-0 px-2">
          <div className="relative flex items-center">
            <Search
              className="w-3.5 h-3.5 absolute left-3 pointer-events-none text-[var(--text-tertiary)]"
              aria-hidden="true"
            />
            <input
              type="text"
              inputMode="search"
              enterKeyHint="search"
              role="searchbox"
              aria-label="Cari modul belajar"
              placeholder="Cari modul (JKW, Silogisme, AKHLAK...)"
              value={selectorQuery}
              onChange={(e) => setSelectorQuery(e.target.value)}
              autoComplete="off"
              autoCorrect="off"
              spellCheck={false}
              className="w-full h-9 pl-8 pr-9 rounded-full text-base sm:text-xs placeholder:text-xs bg-[var(--ctrl)] border border-[var(--line)] text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none focus:border-[var(--line-strong)] transition"
            />
            {selectorQuery.length > 0 && (
              <button
                type="button"
                onClick={() => setSelectorQuery("")}
                aria-label="Hapus pencarian"
                className="w-7 h-7 rounded-full absolute right-1 inline-flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer transition"
              >
                <X className="w-3.5 h-3.5" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>

        <div className="spatial-popup-well flex-1 min-h-0 rounded-[20px] slab-scroll p-4 sm:p-6">
          {filteredPhaseGroups.length === 0 ? (
            <div className="py-10 px-4 text-center space-y-3">
              <p className="text-xs sm:text-[13px] font-semibold text-[var(--text-secondary)]">
                Modul tidak ditemukan untuk &ldquo;{selectorQuery.trim()}&rdquo;.
              </p>
              <button
                type="button"
                onClick={() => setSelectorQuery("")}
                className="spatial-popup-btn h-8 px-4 rounded-full text-xs font-bold inline-flex items-center justify-center cursor-pointer"
              >
                Reset Pencarian
              </button>
            </div>
          ) : (
            <div className="space-y-6">
              {filteredPhaseGroups.map(({ phase, modules }) => (
                <div key={phase.phaseNumber} className="space-y-2" data-phase-tone={phase.tone}>
                  <span className="text-[11px] font-bold uppercase tracking-widest text-[var(--text-tertiary)] block">
                    {phase.fullName}
                  </span>
                  <div className="border-t border-[var(--line)] grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-x-6">
                    {modules.map((m) => {
                      const isSelected = m.id === currentMeta.id;
                      const isDone = progress.completedModuleIds.includes(m.id);
                      return (
                        <button
                          key={m.id}
                          type="button"
                          onClick={() => handleSelectModule(m.id)}
                          className={cn(
                            "w-full py-3 px-2.5 border-b border-[var(--line)] text-left text-xs sm:text-[13px] transition-all flex items-center justify-between gap-2 cursor-pointer",
                            isSelected
                              ? "bg-black/[0.05] dark:bg-white/[0.08] text-[var(--text-primary)] font-bold"
                              : "text-[var(--text-secondary)] hover:text-[var(--text-primary)] hover:bg-black/[0.025] dark:hover:bg-white/[0.04]",
                          )}
                        >
                          <div className="truncate">
                            <span className="opacity-65 mr-2 font-semibold amount">
                              {String(m.moduleNumber).padStart(2, "0")}
                            </span>
                            <span>{m.title}</span>
                          </div>
                          {isDone && (
                            <CheckCircle2 className="w-3.5 h-3.5 gm-accent-text shrink-0" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  ) : null;

  return (
    <SpatialPopupSheet
      ariaLabel={`Pembaca Modul: ${currentMeta.title}`}
      header={headerBar}
      onBackdropClick={onClose}
      outerClassName="max-w-[1620px]"
      overlayChildren={selectorOverlay}
    >
      {/* Responsive Sub-Header Bar on <xl Screens */}
      <div className="xl:hidden shrink-0 px-3 sm:px-6 py-2.5 border-b border-[var(--line)] flex items-center justify-start sm:justify-center overflow-x-auto no-scrollbar">
        {centerNav}
      </div>

      {/* 2px Scroll Reading Progress Bar flush below the fixed reader header */}
      <div
        aria-hidden="true"
        data-phase-tone={heroTone}
        className="pointer-events-none shrink-0 w-full h-[2px]"
      >
        <div
          className="h-full transition-[width] duration-100 ease-out"
          style={{
            width: `${scrollProgress}%`,
            background: "var(--phase-grad)",
          }}
        />
      </div>

      {/* Scrollable Inner Paper */}
      <div
        ref={scrollContainerRef}
        onScroll={handleReaderScroll}
        className="flex-1 min-h-0 slab-scroll px-5 sm:px-8 lg:px-12 py-6 sm:py-8"
      >
        <div
          className={cn(
            "space-y-6 max-w-[1440px] mx-auto module-reader-root",
            `reading-scale-${progress.readerFontSize}`,
          )}
          data-phase-tone={heroTone}
        >
          {/* Jewel Liquid Glass Module Hero Card */}
          <div className={cn(heroTone, "p-5 sm:p-7 rounded-[28px] space-y-4")}>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className="px-3 py-1 rounded-full border text-[11px] font-bold"
                  style={{
                    background: "var(--card-pill-bg)",
                    borderColor: "var(--card-pill-border)",
                    color: "var(--card-ink)",
                  }}
                >
                  {currentMeta.levelBadge}
                </span>
                <span
                  className="px-3 py-1 rounded-full border text-[11px] font-semibold inline-flex items-center gap-1"
                  style={{
                    background: "var(--card-pill-bg)",
                    borderColor: "var(--card-pill-border)",
                    color: "var(--card-ink)",
                  }}
                >
                  <Clock className="w-3 h-3" /> ~{loadedModule?.estimatedMinutes ?? currentMeta.estimatedMinutes} mnt
                </span>
                {typeof bestScore === "number" && (
                  <span
                    className="px-3 py-1 rounded-full border text-[11px] font-bold amount"
                    style={{
                      background: "var(--card-pill-bg)",
                      borderColor: "var(--card-pill-border)",
                      color: "var(--card-ink)",
                    }}
                  >
                    Skor Terbaik: {bestScore}%
                  </span>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-2">
                {activeTab === "quick" && (
                  <button
                    type="button"
                    onClick={() => {
                      setSelfTestMode((prev) => {
                        const next = !prev;
                        if (next) setRevealedExamples({});
                        return next;
                      });
                    }}
                    className="px-3 py-1.5 rounded-full border text-xs font-semibold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition"
                    style={{
                      background: "var(--card-pill-bg)",
                      borderColor: "var(--card-pill-border)",
                      color: "var(--card-ink)",
                    }}
                  >
                    {selfTestMode ? (
                      <>
                        <Eye className="w-3.5 h-3.5" />
                        <span>Tampilkan Pembahasan</span>
                      </>
                    ) : (
                      <>
                        <EyeOff className="w-3.5 h-3.5" />
                        <span>Mode Uji Diri</span>
                      </>
                    )}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleToggleBookmark}
                  aria-pressed={isBookmarked}
                  aria-label={
                    isBookmarked
                      ? "Hapus modul dari favorit"
                      : "Simpan modul ke favorit"
                  }
                  className={cn(
                    "px-3 py-1.5 rounded-full border text-xs inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition",
                    isBookmarked ? "font-bold" : "font-semibold",
                  )}
                  style={{
                    background: isBookmarked ? "var(--card-sub-bg)" : "var(--card-pill-bg)",
                    borderColor: isBookmarked ? "var(--card-ink)" : "var(--card-pill-border)",
                    color: "var(--card-ink)",
                  }}
                >
                  <Bookmark
                    className={cn("w-3.5 h-3.5", isBookmarked && "fill-current")}
                  />
                  <span>{isBookmarked ? "Tersimpan" : "Favorit"}</span>
                </button>

                {onLaunchExercise && (
                  <button
                    type="button"
                    onClick={handleLaunchTopicExercise}
                    className="px-3 py-1.5 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition"
                    style={{
                      background: "var(--card-pill-bg)",
                      borderColor: "var(--card-pill-border)",
                      color: "var(--card-ink)",
                    }}
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>Latihan Topik</span>
                  </button>
                )}
              </div>
            </div>

            <div>
              <p className="text-[11px] font-bold uppercase tracking-wider opacity-80 mb-1">
                {currentMeta.phaseName}
              </p>
              <h1 className="text-2xl sm:text-3xl font-bold leading-tight">
                {loadedModule?.title || currentMeta.title}
              </h1>
              <p className="mt-2 text-xs sm:text-sm opacity-90 leading-relaxed max-w-none">
                {loadedModule?.subtitle || currentMeta.subtitle}
              </p>
            </div>

            {/* Golden Rules Quick Cards */}
            {!recapLayout && loadedModule?.goldenRules && loadedModule.goldenRules.length > 0 && (
              <div
                className="pt-3 border-t space-y-2.5 hero-chip-scope"
                style={{ borderColor: "var(--card-pill-border)" }}
              >
                <span className="text-[10.5px] font-bold uppercase tracking-wider opacity-85 inline-flex items-center gap-1.5">
                  <Sparkles className="w-3 h-3" /> KAIDAH UTAMA MODUL INI
                </span>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {loadedModule.goldenRules.slice(0, 4).map((rule, rIdx) => (
                    <div
                      key={rIdx}
                      className="px-3.5 py-2.5 rounded-2xl border text-xs leading-relaxed"
                      style={{
                        background: "var(--card-sub-bg)",
                        borderColor: "var(--card-pill-border)",
                        color: "var(--card-ink)",
                      }}
                    >
                      {renderInlineMarkdown(rule)}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {loadingModule || !loadedModule ? (
            <div className="apple-card p-10 text-center space-y-2">
              <p className="text-xs font-semibold text-[var(--text-tertiary)] animate-pulse">
                Memuat materi modul, diagram interaktif, dan soal latihan...
              </p>
            </div>
          ) : (
            <>
              {/* TAB 1: MATERI & KAIDAH */}
              {activeTab === "quick" && (
                <div className="space-y-4">
                  {/* Prolog Modul */}
                  {loadedModule.mentalModelIntro && (
                    <section className="gm-prolog" aria-label="Prolog Modul">
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span className="text-[11px] font-bold uppercase tracking-wider gm-accent-text">
                          Prolog Modul
                        </span>
                        {currentMeta.sourceTryoutLabel && (
                          <span className="px-2.5 py-0.5 rounded-full apple-sub-box border border-[var(--phase-border)] text-[10.5px] font-bold text-[var(--text-primary)]">
                            Bedah: {currentMeta.sourceTryoutLabel}
                          </span>
                        )}
                      </div>
                      <ModuleRichMarkdown
                        text={loadedModule.mentalModelIntro}
                        className="text-[var(--text-secondary)]"
                      />
                    </section>
                  )}

                  {/* Step Cards 01..04 */}
                  {loadedModule.sections.map((sec, sIdx) => (
                    <section
                      key={sIdx}
                      className="p-5 sm:p-7 rounded-[26px] apple-card gm-glass-card space-y-5"
                    >
                      <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--line)]">
                        <span className="gm-step-pill shrink-0">{sec.stepNumber}</span>
                        <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)] leading-snug">
                          {renderInlineMarkdown(sec.title || `Langkah ${sec.stepNumber}`)}
                        </h2>
                      </div>

                      <ModuleRichMarkdown
                        text={sec.explanation}
                        className="text-[var(--text-secondary)]"
                      />

                      {sec.diagram && <ModuleDiagramFrame diagram={sec.diagram} />}

                      {sec.formula && (
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                              Pola &amp; Rumus Interaktif
                            </span>
                            <span className="text-[11px] font-bold gm-accent-text">
                              Klik kotak untuk fokus
                            </span>
                          </div>
                          <FormulaDisplay text={sec.formula} interactiveMatrix />
                        </div>
                      )}

                      {sec.contrastive && (
                        <div className="gm-contrast">
                          <div className="gm-contrast__muted">
                            <span className="gm-contrast__tag">Hindari</span>
                            <p className="text-xs sm:text-sm font-semibold text-[var(--text-tertiary)] line-through">
                              {renderInlineMarkdown(sec.contrastive.incorrectApproach)}
                            </p>
                          </div>

                          <div className="gm-contrast__accent">
                            <span className="gm-contrast__tag gm-accent-text">
                              Langkah Tepat
                            </span>
                            <p className="text-xs sm:text-sm font-bold text-[var(--text-primary)]">
                              {renderInlineMarkdown(sec.contrastive.correctApproach)}
                            </p>
                            <p className="text-[11.5px] text-[var(--text-secondary)] leading-relaxed pt-1">
                              {renderInlineMarkdown(sec.contrastive.reason)}
                            </p>
                          </div>
                        </div>
                      )}

                      {sec.examples && sec.examples.length > 0 && (
                        <div className="space-y-2.5">
                          <div className="flex items-center justify-between gap-2">
                            <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                              Contoh Soal &amp; Bedah Langkah
                            </span>
                            {selfTestMode && (
                              <span className="text-[10.5px] font-bold gm-accent-text">
                                Mode Uji Diri aktif
                              </span>
                            )}
                          </div>

                          <div className="space-y-2.5">
                            {sec.examples.map((ex, exIdx) => {
                              const exampleKey = `${sIdx}-${exIdx}`;
                              const isRevealed =
                                !selfTestMode || Boolean(revealedExamples[exampleKey]);

                              return (
                                <div
                                  key={exIdx}
                                  className="gm-glass-example space-y-3"
                                >
                                  <div className="flex items-start justify-between gap-3">
                                    <div className="space-y-1.5 min-w-0">
                                      <div className="flex flex-wrap items-center gap-1.5">
                                        <span className="text-[10.5px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                                          Contoh {exIdx + 1}
                                        </span>
                                        {ex.sourceBadge && (
                                          <span className="px-2 py-0.5 rounded-full apple-card border border-[var(--phase-border)] text-[10px] font-bold gm-accent-text">
                                            {ex.sourceBadge}
                                          </span>
                                        )}
                                        {ex.timeTargetSec && (
                                          <span className="px-2 py-0.5 rounded-full apple-sub-box text-[10px] font-semibold text-[var(--text-secondary)] amount">
                                            Target {ex.timeTargetSec} dtk
                                          </span>
                                        )}
                                      </div>
                                      <p className="font-semibold text-xs sm:text-sm text-[var(--text-primary)] leading-snug whitespace-pre-line">
                                        {renderInlineMarkdown(ex.problem)}
                                      </p>
                                    </div>
                                    {selfTestMode && (
                                      <button
                                        type="button"
                                        onClick={() =>
                                          setRevealedExamples((prev) => ({
                                            ...prev,
                                            [exampleKey]: !prev[exampleKey],
                                          }))
                                        }
                                        className="px-3 py-1.5 rounded-full gm-cta-grad text-[11px] font-bold shrink-0 cursor-pointer"
                                      >
                                        {isRevealed ? "Sembunyikan" : "Lihat Pembahasan"}
                                      </button>
                                    )}
                                  </div>

                                  {ex.imageUrl && (
                                    <div className="p-3 rounded-2xl bg-[#f8fafc] border border-[var(--line)] max-w-3xl">
                                      <img
                                        src={themeQuestionSvg(ex.imageUrl, theme)}
                                        alt={`Visual ${ex.sourceBadge || `Contoh ${exIdx + 1}`}`}
                                        className="w-full h-auto block rounded-lg"
                                      />
                                    </div>
                                  )}

                                  {ex.options && ex.options.length > 0 && (
                                    <div className="grid grid-cols-1 gap-1.5">
                                      {ex.options.map((opt) => {
                                        const isWinner = isRevealed && !recapLayout && (opt.isCorrect || opt.score === 5);
                                        const hasScore = isRevealed && !recapLayout && typeof opt.score === "number";
                                        return (
                                          <div
                                            key={opt.id}
                                            className={cn(
                                              "px-3 py-2 rounded-xl border text-xs flex flex-col gap-1 transition-colors",
                                              isWinner
                                                ? "gm-option-correct font-semibold"
                                                : "apple-sub-box border-[var(--line)] text-[var(--text-secondary)]",
                                            )}
                                          >
                                            <div className="flex items-start justify-between gap-2">
                                              <span>
                                                <strong className="uppercase mr-1.5">{opt.id}.</strong>
                                                {renderInlineMarkdown(opt.text)}
                                              </span>
                                              {isRevealed && !recapLayout && (opt.isCorrect || hasScore) && (
                                                <span className="shrink-0 px-2 py-0.5 rounded-full apple-card text-[10px] font-bold amount">
                                                  {hasScore ? `Skor ${opt.score}` : "Kunci"}
                                                </span>
                                              )}
                                            </div>
                                            {isRevealed && !recapLayout && opt.trapReason && !isWinner && (
                                              <span className="text-[11px] text-[var(--text-tertiary)] pl-4">
                                                Audit opsi: {renderInlineMarkdown(opt.trapReason)}
                                              </span>
                                            )}
                                          </div>
                                        );
                                      })}
                                    </div>
                                  )}

                                  {isRevealed ? (
                                    <div className="pt-2 border-t border-[var(--line)] space-y-2">
                                      <ol className="space-y-1.5 text-xs text-[var(--text-secondary)]">
                                        {ex.steps.map((step, stIdx) => (
                                          <li
                                            key={stIdx}
                                            className="flex items-baseline gap-2 leading-relaxed"
                                          >
                                            <span className="font-bold text-[var(--text-primary)] amount shrink-0">
                                              {stIdx + 1}.
                                            </span>
                                            <div className="min-w-0 flex-1">
                                               {step.includes("\n") ? (
                                                 <ModuleRichMarkdown text={step} />
                                               ) : (
                                                 renderInlineMarkdown(step)
                                               )}
                                             </div>
                                          </li>
                                        ))}
                                      </ol>
                                      {recapLayout && ex.options && ex.options.length > 0 && (
                                        <div className="space-y-1.5">
                                          <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                                            Uji Tiap Opsi
                                          </span>
                                          {ex.options.map((opt) => (
                                            <div
                                              key={opt.id}
                                              className={cn(
                                                "px-3 py-2 rounded-xl border text-xs flex flex-col gap-1",
                                                opt.isCorrect
                                                  ? "gm-option-correct font-semibold"
                                                  : "apple-sub-box border-[var(--line)] text-[var(--text-secondary)]",
                                              )}
                                            >
                                              <div className="flex items-start justify-between gap-2">
                                                <span>
                                                  <strong className="uppercase mr-1.5">{opt.id}.</strong>
                                                  {renderInlineMarkdown(opt.text)}
                                                </span>
                                                {opt.isCorrect && (
                                                  <span className="shrink-0 px-2 py-0.5 rounded-full apple-card text-[10px] font-bold amount">
                                                    Kunci
                                                  </span>
                                                )}
                                              </div>
                                              {opt.trapReason && !opt.isCorrect && (
                                                <span className="text-[11px] text-[var(--text-tertiary)] pl-4">
                                                  Audit opsi: {renderInlineMarkdown(opt.trapReason)}
                                                </span>
                                              )}
                                            </div>
                                          ))}
                                        </div>
                                      )}
                                      <div className="gm-glass-ribbon text-xs flex flex-wrap items-center justify-between gap-2">
                                        <span className="font-bold text-[var(--text-primary)]">
                                          Jawaban: {renderInlineMarkdown(ex.answer)}
                                        </span>
                                        {ex.shortcutNote && (
                                          <span className="text-[11px] gm-accent-text font-semibold">
                                            Trik Cepat: {renderInlineMarkdown(ex.shortcutNote)}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                  ) : (
                                    <p className="text-[11.5px] text-[var(--text-tertiary)] italic pt-1 border-t border-[var(--line)]">
                                      Kerjakan terlebih dahulu di kertas coretan, lalu klik Lihat Pembahasan untuk memeriksa langkah, audit opsi, dan jawaban akhir.
                                    </p>
                                  )}
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      )}

                      {sec.guided && (
                        <div className="gm-guided space-y-3">
                          <span className="text-[11px] font-bold uppercase tracking-wider gm-accent-text">
                            Latihan Terbimbing: Giliran Anda
                          </span>
                          <ModuleRichMarkdown
                            text={sec.guided.prompt}
                            className="text-[var(--text-secondary)]"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setRevealedGuided((prev) => ({
                                ...prev,
                                [`${currentMeta.id}-${sIdx}`]: !prev[`${currentMeta.id}-${sIdx}`],
                              }))
                            }
                            className="px-3.5 py-1.5 rounded-full gm-cta-grad text-xs font-bold cursor-pointer"
                          >
                            {revealedGuided[`${currentMeta.id}-${sIdx}`]
                              ? "Sembunyikan Jawaban"
                              : "Cek Jawaban Saya"}
                          </button>
                          {revealedGuided[`${currentMeta.id}-${sIdx}`] && (
                            <ModuleRichMarkdown
                              text={sec.guided.reveal}
                              className="text-[var(--text-secondary)]"
                            />
                          )}
                        </div>
                      )}

                      {sec.commonPitfall && (
                        <div className="gm-callout flex items-start gap-2.5 text-xs text-[var(--text-primary)]">
                          <AlertTriangle className="w-4 h-4 gm-accent-text shrink-0 mt-0.5" />
                          <div className="leading-relaxed">
                            <strong className="gm-accent-text">Jebakan Umum Ujian:</strong>{" "}
                            <span className="text-[var(--text-secondary)]">
                              {renderInlineMarkdown(sec.commonPitfall)}
                            </span>
                          </div>
                        </div>
                      )}
                    </section>
                  ))}

                  {recapLayout &&
                    loadedModule.goldenRules &&
                    loadedModule.goldenRules.length > 0 && (
                      <section className="p-5 sm:p-7 rounded-[26px] apple-card gm-glass-card space-y-3">
                        <div className="flex items-center gap-2.5 pb-3 border-b border-[var(--line)]">
                          <Sparkles className="w-4 h-4 gm-accent-text" />
                          <h2 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                            Rangkuman &amp; Kaidah Utama
                          </h2>
                        </div>
                        <ol className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                          {loadedModule.goldenRules.map((rule, rIdx) => (
                            <li
                              key={rIdx}
                              className="gm-callout text-xs leading-relaxed text-[var(--text-primary)] flex gap-2"
                            >
                              <span className="font-bold gm-accent-text amount">{rIdx + 1}.</span>
                              <span>{renderInlineMarkdown(rule)}</span>
                            </li>
                          ))}
                        </ol>
                      </section>
                    )}
                </div>
              )}

              {/* TAB 2: ANALISIS & PENERAPAN */}
              {activeTab === "logic" && (
                <div className="space-y-4">
                  {/* Tangga Strategi Penyelesaian */}
                  {loadedModule.strategyLadder && (
                    <div className="p-5 sm:p-6 rounded-[26px] apple-card space-y-4">
                      <div>
                        <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                          Tangga Strategi Penyelesaian
                        </span>
                        <p className="text-xs text-[var(--text-secondary)] mt-2">
                          Bandingkan pendekatan dari konsep dasar, metode sistematis, hingga trik 30 detik yang efisien pada ujian CAT.
                        </p>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                        {[
                          {
                            label: loadedModule.strategyLadder.basicLabel || "Cara Dasar",
                            badge: "Fondasi",
                            text: loadedModule.strategyLadder.basic,
                            cardClass: "apple-sub-box",
                            isJewel: false,
                          },
                          {
                            label: loadedModule.strategyLadder.standardLabel || "Cara Standar",
                            badge: "Sistematis",
                            text: loadedModule.strategyLadder.standard,
                            cardClass: "apple-card",
                            isJewel: false,
                          },
                          {
                            label: loadedModule.strategyLadder.shortcutLabel || "Trik 30 Detik",
                            badge: "Cepat CAT",
                            text: loadedModule.strategyLadder.shortcut,
                            cardClass: `${heroTone} hero-chip-scope`,
                            isJewel: true,
                          },
                        ].map((rung) => (
                          <div
                            key={rung.label}
                            className={cn(
                              rung.cardClass,
                              "p-4 rounded-2xl flex flex-col justify-between gap-3",
                            )}
                          >
                            <div className="space-y-2">
                              <div className="flex items-start justify-between gap-2">
                                <span className="min-w-0 text-[11px] font-bold uppercase tracking-wider opacity-80 leading-snug">
                                  {rung.label}
                                </span>
                                <span
                                  className="text-[10px] font-bold px-2.5 py-0.5 rounded-full border whitespace-nowrap shrink-0"
                                  style={
                                    rung.isJewel
                                      ? {
                                          background: "var(--card-pill-bg)",
                                          borderColor: "var(--card-pill-border)",
                                          color: "var(--card-ink)",
                                        }
                                      : undefined
                                  }
                                >
                                  {rung.badge}
                                </span>
                              </div>
                              <p className="text-xs sm:text-sm font-semibold leading-relaxed">
                                {renderInlineMarkdown(rung.text)}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 rounded-2xl apple-sub-box text-xs text-[var(--text-secondary)] leading-relaxed">
                        <strong className="text-[var(--text-primary)]">
                          Analisis Efisiensi Waktu:
                        </strong>{" "}
                        {renderInlineMarkdown(loadedModule.strategyLadder.analysis)}
                      </div>
                    </div>
                  )}

                  {/* Pohon Keputusan Cepat */}
                  {loadedModule.decisionTree && loadedModule.decisionTree.length > 0 && (
                    <div className="p-5 sm:p-6 rounded-[26px] apple-card gm-glass-card space-y-4">
                      <h2 className="text-lg font-bold text-[var(--text-primary)]">
                        Pohon Keputusan Cepat
                      </h2>
                      <div className="space-y-4">
                        {loadedModule.decisionTree.map((node, nIdx) => (
                          <div
                            key={nIdx}
                            className="p-4 rounded-2xl apple-sub-box space-y-3"
                          >
                            <div>
                              <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                                {node.step}
                              </span>
                              <p className="text-sm font-bold text-[var(--text-primary)] mt-0.5">
                                {renderInlineMarkdown(node.question)}
                              </p>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-2.5">
                              {node.branches.map((br, bIdx) => (
                                <div
                                  key={bIdx}
                                  className="p-3.5 rounded-2xl apple-card space-y-1"
                                >
                                  <div className="text-[11px] font-bold text-[var(--text-tertiary)]">
                                    JIKA: {renderInlineMarkdown(br.condition)}
                                  </div>
                                  <div className="text-xs font-bold text-[var(--text-primary)]">
                                    → {renderInlineMarkdown(br.outcome)}
                                  </div>
                                  <div className="text-[11.5px] text-[var(--text-secondary)]">
                                    {renderInlineMarkdown(br.rule)}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Penerapan di Ujian Karirfy */}
                  {loadedModule.examBridge && (
                    <div className="p-5 sm:p-6 rounded-[26px] apple-card gm-glass-card space-y-3">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-[var(--text-primary)]" />
                        <h2 className="text-lg font-bold text-[var(--text-primary)]">
                          Penerapan di Ujian Karirfy
                        </h2>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs leading-relaxed">
                        <div className="p-4 rounded-2xl apple-sub-box space-y-1.5">
                          <strong className="text-[var(--text-primary)] block">
                            CPNS SKD (TWK, TIU &amp; TKP)
                          </strong>
                          <span className="text-[var(--text-secondary)] block">
                            {renderInlineMarkdown(loadedModule.examBridge.cpnsApplication)}
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl apple-sub-box space-y-1.5">
                          <strong className="text-[var(--text-primary)] block">
                            Rekrutmen BUMN (TKD &amp; AKHLAK)
                          </strong>
                          <span className="text-[var(--text-secondary)] block">
                            {renderInlineMarkdown(loadedModule.examBridge.bumnApplication)}
                          </span>
                        </div>
                        <div className="p-4 rounded-2xl apple-sub-box space-y-1.5">
                          <strong className="text-[var(--text-primary)] block">
                            TBS LPDP &amp; Psikotes
                          </strong>
                          <span className="text-[var(--text-secondary)] block">
                            {renderInlineMarkdown(loadedModule.examBridge.lpdpScoringImpact)}
                          </span>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* TAB 3: SOAL & PEMBAHASAN */}
              {activeTab === "practice" && (
                <div className="space-y-5">
                  {loadedModule.questions && loadedModule.questions.length > 0 && (
                    <div className="p-4 sm:p-5 rounded-[24px] apple-card gm-glass-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                      <div className="space-y-0.5">
                        <p className="text-xs font-bold text-[var(--text-primary)]">
                          Mode Latihan &amp; Retensi Cepat
                        </p>
                        <p className="text-[11px] text-[var(--text-secondary)]">
                          Pilih Daftar Kuis untuk membaca per nomor atau Mode Drilling Cepat (kartu salah otomatis diulang sampai dikuasai).
                        </p>
                      </div>
                      <div className="apple-segmented-track shrink-0">
                        <button
                          type="button"
                          onClick={() => setPracticeMode("list")}
                          className={cn(
                            "apple-segmented-btn whitespace-nowrap",
                            practiceMode === "list" && "apple-segmented-btn-active",
                          )}
                        >
                          Daftar Kuis
                        </button>
                        <button
                          type="button"
                          onClick={() => setPracticeMode("drill")}
                          className={cn(
                            "apple-segmented-btn whitespace-nowrap inline-flex items-center gap-1.5",
                            practiceMode === "drill" && "apple-segmented-btn-active",
                          )}
                        >
                          <Zap className="w-3 h-3" />
                          <span>Mode Drilling Cepat</span>
                        </button>
                      </div>
                    </div>
                  )}

                  {practiceMode === "drill" ? (
                    <ModuleDrillArena
                      module={loadedModule}
                      heroTone={heroTone}
                      theme={theme}
                      onRecordMistake={logPracticeMistake}
                      onCompleteMastery={handleDrillMasteryComplete}
                      onExitDrill={() => setPracticeMode("list")}
                    />
                  ) : (
                    <>
                      {loadedModule.questions && loadedModule.questions.length > 0 && (
                        <div className="space-y-4">
                          {loadedModule.questions.map((q, qIdx) => {
                            const selected = userAnswers[q.id];
                            const isAnswered = Boolean(submittedQuiz[q.id]);
                            const isCorrect = selected === q.correctAnswer;

                            return (
                              <div
                                key={q.id}
                                className="p-5 sm:p-6 rounded-[26px] apple-card gm-glass-card space-y-4"
                              >
                                <div className="flex items-center justify-between gap-2">
                                  <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                                    Soal {qIdx + 1} · {q.difficulty}
                                  </span>
                                  {isAnswered && (
                                    <span
                                      className={cn(
                                        "text-xs font-bold px-3 py-1 rounded-full",
                                        isCorrect
                                          ? "gm-pill-active"
                                          : "apple-sub-box text-[var(--text-secondary)] border border-[var(--line)]",
                                      )}
                                    >
                                      {isCorrect ? "✓ Tepat" : "Masuk Bank Evaluasi SRS"}
                                    </span>
                                  )}
                                </div>

                                <p className="text-sm sm:text-base font-semibold text-[var(--text-primary)] leading-snug whitespace-pre-line">
                                  {renderInlineMarkdown(q.question)}
                                </p>

                                {q.imageUrl && (
                                  <div className="p-3 rounded-2xl bg-[#f8fafc] border border-[var(--line)] max-w-md">
                                    <img
                                      src={themeQuestionSvg(q.imageUrl, theme)}
                                      alt={`Visual Soal ${qIdx + 1}`}
                                      className="w-full h-auto block rounded-lg"
                                    />
                                  </div>
                                )}

                            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                              {q.options.map((opt, optIdx) => {
                                const isOptionSelected = selected === opt;
                                const isOptionCorrect = opt === q.correctAnswer;
                                const letter = OPTION_LETTERS[optIdx] ?? String(optIdx + 1);

                                let buttonStyle =
                                  "apple-sub-box text-[var(--text-primary)] hover:opacity-90";
                                if (isAnswered) {
                                  if (isOptionCorrect) {
                                    buttonStyle = "gm-option-correct font-bold";
                                    } else if (isOptionSelected) {
                                      buttonStyle =
                                        "gm-option-wrong opacity-80 line-through";
                                    } else {
                                    buttonStyle = "apple-sub-box opacity-45";
                                  }
                                } else if (isOptionSelected) {
                                  buttonStyle = "gm-pill-active font-bold";
                                }

                                return (
                                  <button
                                    key={`${q.id}-${optIdx}`}
                                    type="button"
                                    onClick={() => handleAnswerSelect(q, opt)}
                                    disabled={isAnswered}
                                    className={cn(
                                      "px-4 py-3 rounded-2xl border text-left text-xs sm:text-sm transition-all cursor-pointer disabled:cursor-default flex items-baseline gap-2",
                                      buttonStyle,
                                    )}
                                  >
                                    <span className="font-bold opacity-70 shrink-0">
                                      {letter}.
                                    </span>
                                    <span>{renderInlineMarkdown(opt)}</span>
                                  </button>
                                );
                              })}
                            </div>

                            {isAnswered && (
                              <div className="p-4 rounded-2xl apple-sub-box space-y-1 text-xs">
                                <span className="font-bold text-[var(--text-primary)] block">
                                  Pembahasan ({renderInlineMarkdown(q.ruleReference)}):
                                </span>
                                <ModuleRichMarkdown
                                  text={q.explanation}
                                  className="text-[var(--text-secondary)] text-xs"
                                />
                              </div>
                            )}
                          </div>
                        );
                      })}

                      {quizFinished && quizScore && (
                        <div className={cn("p-5 sm:p-6 rounded-[26px]", heroTone, "space-y-4")}>
                          <div className="flex items-center gap-3">
                            <div
                              className="w-11 h-11 rounded-full flex items-center justify-center shrink-0 border"
                              style={{
                                background: "var(--card-pill-bg)",
                                borderColor: "var(--card-pill-border)",
                                color: "var(--card-ink)",
                              }}
                            >
                              <Trophy className="w-5 h-5" />
                            </div>
                            <div>
                              <p className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                                Hasil Latihan Modul
                              </p>
                              <h3 className="font-bold text-xl amount">
                                {quizScore.correct} / {quizScore.total} Benar ({quizScore.pct}%)
                              </h3>
                              <p className="text-xs opacity-85 mt-0.5">
                                {quizScore.pct >= 60
                                  ? "Modul otomatis ditandai selesai. Lanjutkan ke modul berikutnya atau latihan topik penuh."
                                  : "Target ketuntasan 60%. Tinjau kembali pembahasan atau ulangi latihan ini."}
                              </p>
                            </div>
                          </div>

                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={resetQuiz}
                              className="px-4 py-2 rounded-full border text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer hover:opacity-85 transition"
                              style={{
                                background: "var(--card-pill-bg)",
                                borderColor: "var(--card-pill-border)",
                                color: "var(--card-ink)",
                              }}
                            >
                              <RotateCcw className="w-3.5 h-3.5" />
                              <span>Coba Lagi</span>
                            </button>

                            {nextMeta && (
                              <button
                                type="button"
                                onClick={() => handleSelectModule(nextMeta.id)}
                                className="module-hero-cta px-4 py-2 rounded-full text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer"
                              >
                                <span>Lanjut Modul Berikutnya</span>
                                <ChevronRight className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Bedah Kesalahan Umum */}
                  {loadedModule.errorSpottingTasks &&
                    loadedModule.errorSpottingTasks.length > 0 && (
                      <div className="p-5 sm:p-6 rounded-[26px] apple-card gm-glass-card space-y-4">
                        <div>
                          <span className="px-3 py-1 rounded-full apple-sub-box text-[11px] font-bold text-[var(--text-primary)]">
                            Bedah Kesalahan Umum (Temukan &amp; Perbaiki)
                          </span>
                        </div>

                        <div className="space-y-3">
                          {loadedModule.errorSpottingTasks.map((task, idx) => {
                            const revealed = Boolean(revealedFixes[task.id]);
                            return (
                              <div
                                key={task.id}
                                className="p-4 rounded-2xl apple-sub-box space-y-3"
                              >
                                <div className="flex items-start justify-between gap-3">
                                  <div className="min-w-0">
                                    <span className="text-[11px] font-bold text-[var(--text-tertiary)]">
                                      Kasus #{idx + 1} · Fokus: {renderInlineMarkdown(task.flawLocation)}
                                    </span>
                                    <p className="text-sm font-semibold text-[var(--text-secondary)] line-through mt-1 leading-relaxed">
                                      {renderInlineMarkdown(task.flawedWork)}
                                    </p>
                                  </div>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setRevealedFixes((prev) => ({
                                        ...prev,
                                        [task.id]: !prev[task.id],
                                      }))
                                    }
                                    className="px-3.5 py-1.5 rounded-full gm-cta-grad text-xs font-bold shrink-0 cursor-pointer"
                                  >
                                    {revealed ? "Tutup" : "Lihat Pembetulan"}
                                  </button>
                                </div>

                                {revealed && (
                                  <div className="p-3.5 rounded-2xl apple-card space-y-1.5 text-xs">
                                    <strong className="gm-accent-text block leading-relaxed">
                                      ✓ {renderInlineMarkdown(task.correctedWork)}
                                    </strong>
                                    <ModuleRichMarkdown
                                      text={task.reason}
                                      className="text-[var(--text-secondary)] text-xs"
                                    />
                                  </div>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                    </>
                  )}
                </div>
              )}

              {/* Bottom Progression Navigation */}
              <div className="pt-2 flex flex-wrap items-center justify-between gap-3">
                {activeTab === "quick" ? (
                  <div />
                ) : activeTab === "logic" ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab("quick")}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full apple-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--line-strong)] transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Kembali: Materi &amp; Kaidah</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => setActiveTab("logic")}
                    className="flex items-center gap-2 px-4 py-2.5 rounded-full apple-card text-xs font-semibold text-[var(--text-primary)] cursor-pointer hover:border-[var(--line-strong)] transition-all"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Kembali: Analisis &amp; Penerapan</span>
                  </button>
                )}

                {activeTab === "quick" ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab("logic")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full gm-cta-grad text-xs font-bold hover:opacity-90 transition-all cursor-pointer ml-auto"
                  >
                    <span>Lanjut: Analisis &amp; Penerapan</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : activeTab === "logic" ? (
                  <button
                    type="button"
                    onClick={() => setActiveTab("practice")}
                    className="flex items-center gap-2 px-5 py-2.5 rounded-full gm-cta-grad text-xs font-bold hover:opacity-90 transition-all cursor-pointer ml-auto"
                  >
                    <span>Lanjut: Soal &amp; Pembahasan ({practiceCount})</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                ) : (() => {
                  const totalQuizCount = loadedModule.questions?.length ?? 0;
                  const answeredQuizCount = (loadedModule.questions ?? []).filter(
                    (q) => submittedQuiz[q.id],
                  ).length;
                  const canAdvance = totalQuizCount === 0 || quizFinished || isCompleted;

                  if (!nextMeta) return null;
                  if (!canAdvance) {
                    return (
                      <div className="px-4 py-2.5 rounded-full apple-sub-box border border-[var(--line)] text-xs font-semibold text-[var(--text-secondary)] ml-auto">
                        Selesaikan soal ({answeredQuizCount}/{totalQuizCount}) untuk lanjut ke modul berikutnya
                      </div>
                    );
                  }
                  return (
                    <button
                      type="button"
                      onClick={() => handleSelectModule(nextMeta.id)}
                      className="flex items-center gap-2 px-5 py-2.5 rounded-full gm-cta-grad text-xs font-bold hover:opacity-90 transition-all cursor-pointer ml-auto"
                    >
                      <span className="truncate max-w-[220px] sm:max-w-xs">
                        Lanjut: {nextMeta.title}
                      </span>
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  );
                })()}
              </div>
            </>
          )}
        </div>
      </div>
    </SpatialPopupSheet>
  );
};
