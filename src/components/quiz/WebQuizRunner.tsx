import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  Bookmark,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Flag,
  LayoutGrid,
  Maximize2,
  Minimize2,
  Send,
  Type,
  X,
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { fetchQuizQuestions } from "../../lib/questionService";
import { evaluateQuizSession } from "../../lib/quizGrading";
import { optionLabel } from "../../lib/questionOptions";
import { rankedSelections, saveWeekendAnswers } from "../../lib/weekendTryoutService";
import { QuestionVisual } from "./QuestionVisual";
import { cn, formatDurationSeconds } from "../../lib/utils";
import type { QuestionItem, QuizFontSize } from "../../types";

interface WebQuizRunnerProps {
  isFullscreen?: boolean;
  onToggleFullscreen?: () => void;
}

export const WebQuizRunner: React.FC<WebQuizRunnerProps> = ({
  isFullscreen = false,
  onToggleFullscreen,
}) => {
  const { theme } = useTheme();
  const {
    activeQuiz,
    resumedDraftSnapshot,
    persistQuizDraftProgress,
    pauseAndSaveQuizSession,
    closeQuizSession,
    completeQuizSession,
    savedQuestionsMap,
    toggleBookmark,
    cpnsQuotaTrack,
  } = useKarirfyData();

  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [flaggedIndices, setFlaggedIndices] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [fontSize, setFontSize] = useState<QuizFontSize>("md");
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [mapPopoverOpen, setMapPopoverOpen] = useState(false);

  useEffect(() => {
    if (!isFullscreen) {
      setMapPopoverOpen(false);
    }
  }, [isFullscreen, activeQuiz]);

  const startedAtRef = useRef<number>(Date.now());
  const durationsRef = useRef<number[]>([]);
  const lastSwitchRef = useRef<number>(Date.now());
  const readingScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!activeQuiz) return;
    let active = true;
    setLoading(true);
    lastSwitchRef.current = Date.now();

    const load = async () => {
      if (
        resumedDraftSnapshot &&
        resumedDraftSnapshot.questions.length > 0 &&
        resumedDraftSnapshot.config.category === activeQuiz.category &&
        (resumedDraftSnapshot.config.title || "") === (activeQuiz.title || "")
      ) {
        const items = resumedDraftSnapshot.questions;
        const safeAnswers = items.map((_, i) => resumedDraftSnapshot.answers[i] ?? null);
        const safeFlags = resumedDraftSnapshot.flags.filter((f) => f >= 0 && f < items.length);
        const safePos = Math.max(0, Math.min(resumedDraftSnapshot.position, items.length - 1));
        const safeDurations =
          resumedDraftSnapshot.durations.length === items.length
            ? [...resumedDraftSnapshot.durations]
            : items.map(() => 0);
        const elapsedSec = Math.max(0, resumedDraftSnapshot.elapsedSeconds ?? 0);
        startedAtRef.current = Date.now() - elapsedSec * 1000;
        durationsRef.current = safeDurations;
        setQuestions(items);
        setUserAnswers(safeAnswers);
        setFlaggedIndices(safeFlags);
        setCurrentIndex(safePos);
        setSecondsLeft(
          activeQuiz.timeLimit > 0
            ? Math.max(1, resumedDraftSnapshot.remainingSeconds ?? activeQuiz.timeLimit * 60)
            : 0,
        );
        setLoading(false);
        return;
      }

      startedAtRef.current = Date.now();
      try {
        const items = activeQuiz.customQuestions?.length
          ? activeQuiz.customQuestions
          : await fetchQuizQuestions(activeQuiz);
        if (!active) return;
        const safeItems = Array.isArray(items) ? items : [];
        const initial = safeItems.map((q) => activeQuiz.initialAnswers?.[q.id] ?? null);
        const initialSeconds = activeQuiz.timeLimit > 0 ? activeQuiz.timeLimit * 60 : 0;
        durationsRef.current = safeItems.map(() => 0);
        setQuestions(safeItems);
        setUserAnswers(initial);
        setFlaggedIndices([]);
        setCurrentIndex(0);
        setSecondsLeft(initialSeconds);
        setLoading(false);
      } catch {
        if (!active) return;
        durationsRef.current = [];
        setQuestions([]);
        setUserAnswers([]);
        setFlaggedIndices([]);
        setCurrentIndex(0);
        setSecondsLeft(0);
        setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [activeQuiz, resumedDraftSnapshot]);

  const buildDraftSnapshot = useCallback(() => {
    if (!activeQuiz || questions.length === 0) return null;
    const elapsedSeconds = Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000));
    return {
      config: activeQuiz,
      questions,
      answers: userAnswers,
      flags: flaggedIndices,
      position: currentIndex,
      startedAt: startedAtRef.current,
      durations: [...durationsRef.current],
      fromOfflinePack: Boolean(activeQuiz.fromOfflinePack),
      remainingSeconds: activeQuiz.timeLimit > 0 ? secondsLeft : undefined,
      elapsedSeconds,
      updatedAt: Date.now(),
    };
  }, [activeQuiz, questions, userAnswers, flaggedIndices, currentIndex, secondsLeft]);

  useEffect(() => {
    if (loading || !activeQuiz || questions.length === 0) return;
    const snap = buildDraftSnapshot();
    if (snap) persistQuizDraftProgress(snap);
  }, [
    loading,
    activeQuiz,
    questions,
    userAnswers,
    flaggedIndices,
    currentIndex,
    persistQuizDraftProgress,
    buildDraftSnapshot,
  ]);

  useEffect(() => {
    if (loading || !activeQuiz || activeQuiz.timeLimit <= 0 || questions.length === 0) return;
    if (secondsLeft > 0 && secondsLeft % 5 === 0) {
      const snap = buildDraftSnapshot();
      if (snap) persistQuizDraftProgress(snap);
    }
  }, [loading, activeQuiz, questions.length, secondsLeft, buildDraftSnapshot, persistQuizDraftProgress]);

  const handleSaveAndPauseExit = () => {
    recordDwell(currentIndex);
    const snap = buildDraftSnapshot();
    if (snap) persistQuizDraftProgress(snap);
    setConfirmExit(false);
    pauseAndSaveQuizSession();
  };

  const recordDwell = useCallback((idx: number) => {
    const now = Date.now();
    const deltaSec = Math.max(0, Math.round((now - lastSwitchRef.current) / 1000));
    durationsRef.current[idx] = (durationsRef.current[idx] || 0) + deltaSec;
    lastSwitchRef.current = now;
  }, []);

  const submitQuiz = useCallback(async () => {
    if (!activeQuiz || questions.length === 0) return;
    setConfirmSubmit(false);
    recordDwell(currentIndex);
    const totalTimeSec = activeQuiz.timeLimit > 0 ? activeQuiz.timeLimit * 60 : 0;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));
    const result = evaluateQuizSession(
      questions,
      userAnswers,
      flaggedIndices,
      elapsedSec,
      totalTimeSec,
      activeQuiz.source,
      activeQuiz.title || activeQuiz.category,
      durationsRef.current,
      {
        cpnsQuotaTrack: activeQuiz.cpnsQuotaTrack ?? cpnsQuotaTrack,
        cpnsSensoryNetra: activeQuiz.cpnsSensoryNetra,
      },
    );
    result.isMistakeDrill = activeQuiz.isMistakeDrill;
    result.isDailySprint = activeQuiz.isDailySprint;
    result.weekendEventId = activeQuiz.weekendEventId;
    result.weekendTrack = activeQuiz.weekendTrack;
    result.studySession = activeQuiz.studySession;
    if (activeQuiz.weekendEventId) {
      result.weekendSubmissionStatus = await saveWeekendAnswers(
        activeQuiz.weekendEventId,
        rankedSelections(questions, userAnswers),
        true,
      );
    }
    await completeQuizSession(result);
  }, [
    activeQuiz,
    questions,
    userAnswers,
    flaggedIndices,
    currentIndex,
    recordDwell,
    cpnsQuotaTrack,
    completeQuizSession,
  ]);

  useEffect(() => {
    if (loading || !activeQuiz || activeQuiz.timeLimit <= 0) return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          void submitQuiz();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [loading, activeQuiz, submitQuiz]);

  const jumpTo = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= questions.length) return;
      recordDwell(currentIndex);
      setCurrentIndex(nextIdx);
      readingScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [questions.length, recordDwell, currentIndex],
  );

  const selectOption = useCallback(
    (optionId: string) => {
      setUserAnswers((prev) => {
        const next = [...prev];
        next[currentIndex] = optionId;
        if (activeQuiz?.weekendEventId && questions.length > 0) {
          void saveWeekendAnswers(
            activeQuiz.weekendEventId,
            rankedSelections(questions, next),
            false,
          );
        }
        return next;
      });
    },
    [currentIndex, activeQuiz?.weekendEventId, questions],
  );

  const toggleFlag = () => {
    setFlaggedIndices((prev) =>
      prev.includes(currentIndex)
        ? prev.filter((x) => x !== currentIndex)
        : [...prev, currentIndex],
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (loading || !questions.length || confirmExit || confirmSubmit) return;
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      const key = e.key.toUpperCase();
      if (e.key === "Escape") {
        if (mapPopoverOpen) {
          setMapPopoverOpen(false);
        } else if (isFullscreen && onToggleFullscreen) {
          onToggleFullscreen();
        }
        return;
      }
      if (key === "F" && onToggleFullscreen) {
        e.preventDefault();
        onToggleFullscreen();
        return;
      }

      const idxMap: Record<string, number> = {
        A: 0,
        B: 1,
        C: 2,
        D: 3,
        E: 4,
        "1": 0,
        "2": 1,
        "3": 2,
        "4": 3,
        "5": 4,
      };
      if (key in idxMap) {
        const opt = questions[currentIndex]?.options[idxMap[key]];
        if (opt) selectOption(opt.id);
      } else if (e.key === "ArrowRight") {
        jumpTo(currentIndex + 1);
      } else if (e.key === "ArrowLeft") {
        jumpTo(currentIndex - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    loading,
    questions,
    currentIndex,
    confirmExit,
    confirmSubmit,
    mapPopoverOpen,
    isFullscreen,
    onToggleFullscreen,
    selectOption,
    jumpTo,
  ]);

  if (!activeQuiz) return null;

  if (loading) {
    return (
      <div className="floating-slab flex-1 flex flex-col items-center justify-center p-10">
        <p className="text-sm font-bold text-[var(--text-primary)]">
          Menyiapkan bank soal {activeQuiz.title || activeQuiz.category}...
        </p>
        <p className="text-xs text-[var(--text-tertiary)] mt-1">
          Sinkronisasi butir soal CAT CBT &amp; prioritas soal baru
        </p>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) {
    return (
      <div className="floating-slab flex-1 flex flex-col items-center justify-center p-10 text-center gap-3">
        <p className="text-sm font-bold text-[var(--text-primary)]">
          Soal tidak dapat dimuat saat ini.
        </p>
        <p className="text-xs text-[var(--text-tertiary)] max-w-sm">
          Periksa koneksi internet Anda atau coba kembali membuka topik latihan lain.
        </p>
        <button
          type="button"
          onClick={closeQuizSession}
          className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
        >
          Kembali ke Workstation
        </button>
      </div>
    );
  }
  const currentAnswer = userAnswers[currentIndex] ?? null;
  const isFlagged = flaggedIndices.includes(currentIndex);
  const isBookmarked = Boolean(
    currentQuestion && savedQuestionsMap[currentQuestion.id]?.isBookmarked,
  );
  const answeredCount = userAnswers.filter(Boolean).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);
  const progressPct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;

  const stemFontClass =
    fontSize === "sm"
      ? "text-[14.5px] leading-[1.72]"
      : fontSize === "lg"
        ? "text-[18px] leading-[1.82]"
        : "text-[16px] leading-[1.78]";

  const optionFontClass =
    fontSize === "sm"
      ? "text-[13px] leading-relaxed"
      : fontSize === "lg"
        ? "text-[15.5px] leading-relaxed"
        : "text-[14px] leading-relaxed";

  const cycleFontSize = () => {
    setFontSize((prev) => (prev === "sm" ? "md" : prev === "md" ? "lg" : "sm"));
  };

  return (
    <div
      className={cn(
        "flex-1 min-h-0 flex gap-3.5 overflow-hidden",
        isFullscreen ? "flex-col" : "flex-col lg:flex-row",
      )}
    >
      {/* FULLSCREEN FOCUS TOP NAVBAR (Container 1 of 2 in fullscreen mode) */}
      {isFullscreen && (
        <header className="floating-slab relative z-30 h-16 px-4 lg:px-6 flex items-center justify-between gap-3 shrink-0">
          <div className="min-w-0 flex items-center gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                {activeQuiz.source === "assessment" ? "Simulasi CAT CBT" : "Mode Latihan"} · Soal{" "}
                {currentIndex + 1}/{questions.length}
              </div>
              <h2 className="text-sm lg:text-base font-bold text-[var(--text-primary)] truncate">
                {activeQuiz.title || activeQuiz.category}
              </h2>
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            {activeQuiz.timeLimit > 0 && (
              <div
                className={cn(
                  "px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold amount border",
                  secondsLeft <= 120
                    ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                    : "apple-sub-box text-[var(--text-primary)]",
                )}
              >
                <Clock className="w-3.5 h-3.5" />
                <span>{formatDurationSeconds(secondsLeft)}</span>
              </div>
            )}

            {/* Compact Peta Soal Dropdown Popover */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setMapPopoverOpen((prev) => !prev)}
                aria-expanded={mapPopoverOpen}
                aria-label="Buka Peta Navigasi Soal"
                className={cn(
                  "inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1.5",
                  mapPopoverOpen
                    ? "text-[var(--text-primary)] border-[var(--line-strong)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                <LayoutGrid className="w-3.5 h-3.5" />
                <span className="hidden md:inline">Peta</span>
                <span className="amount text-[11px]">
                  {answeredCount}/{questions.length}
                </span>
              </button>

              {mapPopoverOpen && (
                <>
                  <div
                    className="fixed inset-0 z-30"
                    onClick={() => setMapPopoverOpen(false)}
                    aria-hidden="true"
                  />
                  <div className="absolute right-0 top-[calc(100%+10px)] z-40 w-[296px] p-4 space-y-3 rounded-[24px] bg-white/95 dark:bg-[#16161a]/95 backdrop-blur-2xl border border-[var(--glass-border)] shadow-2xl">
                    <div className="dynamic-island-specular-rim" />
                    <div className="flex items-center justify-between">
                      <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                        Peta Navigasi Soal
                      </span>
                      <span className="text-xs font-bold amount text-[var(--text-primary)]">
                        {answeredCount}/{questions.length}
                      </span>
                    </div>

                    <div className="flex items-center gap-3 text-[10px] text-[var(--text-tertiary)]">
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-[var(--text-primary)]" /> Terjawab
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full bg-amber-400" /> Ragu (
                        {flaggedIndices.length})
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <span className="w-2 h-2 rounded-full border border-[var(--glass-border)]" />{" "}
                        Kosong
                      </span>
                    </div>

                    <div className="max-h-[260px] slab-scroll scroll-gpu-layer pr-1">
                      <div className="grid grid-cols-5 gap-2">
                        {questions.map((_, idx) => {
                          const isCurrent = idx === currentIndex;
                          const isAns = Boolean(userAnswers[idx]);
                          const isFlg = flaggedIndices.includes(idx);
                          return (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => {
                                jumpTo(idx);
                                setMapPopoverOpen(false);
                              }}
                              className={cn(
                                "h-9 rounded-xl text-xs font-bold transition-transform border relative",
                                isCurrent
                                  ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-transparent shadow-sm ring-2 ring-zinc-900/20 dark:ring-white/30"
                                  : isFlg
                                    ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/45"
                                    : isAns
                                      ? "bg-zinc-200 text-zinc-950 border-zinc-400/50 dark:bg-white/20 dark:text-white dark:border-white/25"
                                      : "bg-black/[0.04] text-zinc-500 border-black/[0.08] dark:bg-white/[0.04] dark:text-zinc-400 dark:border-white/[0.08] hover:text-zinc-900 dark:hover:text-white",
                              )}
                            >
                              {idx + 1}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </>
              )}
            </div>

            <button
              type="button"
              onClick={cycleFontSize}
              title="Ubah ukuran teks soal"
              className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1"
            >
              <Type className="w-3.5 h-3.5" />
              <span className="uppercase">{fontSize}</span>
            </button>

            <button
              type="button"
              onClick={() => currentQuestion && toggleBookmark(currentQuestion)}
              title={isBookmarked ? "Hapus dari tersimpan" : "Simpan soal"}
              className={cn(
                "inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1",
                isBookmarked ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]",
              )}
            >
              <Bookmark className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">{isBookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>

            <button
              type="button"
              onClick={toggleFlag}
              title="Tandai ragu-ragu"
              className={cn(
                "inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1",
                isFlagged
                  ? "text-amber-400 border-amber-500/40"
                  : "text-[var(--text-tertiary)]",
              )}
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden xl:inline">Ragu</span>
            </button>

            {onToggleFullscreen && (
              <button
                type="button"
                onClick={onToggleFullscreen}
                title="Keluar Layar Penuh (Pintasan: F / Esc)"
                aria-label="Keluar Layar Penuh"
                className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1.5"
              >
                <Minimize2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Keluar Penuh</span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-3.5 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 hover:opacity-90"
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Selesaikan</span>
            </button>

            <button
              type="button"
              onClick={() => setConfirmExit(true)}
              className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
              aria-label="Keluar Sesi"
              title="Keluar Sesi"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </header>
      )}

      {/* QUESTION & ANSWER SLAB (Container 2 of 2 in fullscreen mode; Left slab in normal mode) */}
      <section className="floating-slab relative z-10 flex-1 min-w-0 overflow-hidden flex flex-col">
        {/* Top 2px Hairline Progress */}
        <div className="h-[2px] w-full bg-[var(--glass-border)] shrink-0">
          <div
            className="h-full bg-[var(--accent)] transition-all duration-300"
            style={{ width: `${progressPct}%` }}
          />
        </div>

        {/* Pinned Runner Header (Only shown in normal mode; moved to top navbar in fullscreen mode) */}
        {!isFullscreen && (
          <header className="shrink-0 px-5 lg:px-7 py-3.5 border-b border-[var(--glass-border)] flex flex-wrap items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                {activeQuiz.source === "assessment" ? "Simulasi CAT CBT" : "Mode Latihan"} ·{" "}
                {currentQuestion?.type || activeQuiz.category}
              </div>
              <h2 className="text-sm lg:text-base font-bold text-[var(--text-primary)] truncate">
                {activeQuiz.title || activeQuiz.category}
              </h2>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              {activeQuiz.timeLimit > 0 && (
                <div
                  className={cn(
                    "px-3.5 py-1.5 rounded-full flex items-center gap-1.5 text-xs font-bold amount border",
                    secondsLeft <= 120
                      ? "bg-amber-500/15 border-amber-500/40 text-amber-400"
                      : "apple-sub-box text-[var(--text-primary)]",
                  )}
                >
                  <Clock className="w-3.5 h-3.5" />
                  <span>{formatDurationSeconds(secondsLeft)}</span>
                </div>
              )}

              <button
                type="button"
                onClick={cycleFontSize}
                title="Ubah ukuran teks soal"
                className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] flex items-center gap-1"
              >
                <Type className="w-3.5 h-3.5" />
                <span className="uppercase">{fontSize}</span>
              </button>

              <button
                type="button"
                onClick={() => currentQuestion && toggleBookmark(currentQuestion)}
                className={cn(
                  "inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1",
                  isBookmarked ? "text-[var(--text-primary)]" : "text-[var(--text-tertiary)]",
                )}
              >
                <Bookmark className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">{isBookmarked ? "Tersimpan" : "Simpan"}</span>
              </button>

              <button
                type="button"
                onClick={toggleFlag}
                className={cn(
                  "inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold flex items-center gap-1",
                  isFlagged
                    ? "text-amber-400 border-amber-500/40"
                    : "text-[var(--text-tertiary)]",
                )}
              >
                <Flag className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Ragu</span>
              </button>

              {onToggleFullscreen && (
                <button
                  type="button"
                  onClick={onToggleFullscreen}
                  title="Mode Layar Penuh (Pintasan: F)"
                  aria-label="Aktifkan Layar Penuh"
                  className="inner-pseudo-glass px-3 py-1.5 rounded-full text-xs font-semibold text-[var(--text-secondary)] hover:text-[var(--text-primary)] flex items-center gap-1.5"
                >
                  <Maximize2 className="w-3.5 h-3.5" />
                  <span className="hidden xl:inline">Layar Penuh</span>
                </button>
              )}

              <button
                type="button"
                onClick={() => setConfirmExit(true)}
                className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                aria-label="Keluar Sesi"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </header>
        )}

        {/* Scrollable Centered Question Reading Canvas */}
        <div
          ref={readingScrollRef}
          className={cn(
            "flex-1 min-h-0 slab-scroll scroll-gpu-layer",
            isFullscreen ? "px-5 lg:px-10 py-6 lg:py-8" : "px-5 lg:px-8 py-6",
          )}
        >
          {currentQuestion && (
            <div
              className={cn(
                "mx-auto space-y-5",
                isFullscreen ? "max-w-3xl lg:max-w-[820px]" : "max-w-3xl",
              )}
            >
              {/* Metadata Badge Bar */}
              <div className="flex items-center justify-between gap-2">
                <div className="inline-flex items-center gap-2">
                  <span className="px-3 py-1 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)]">
                    Soal {currentIndex + 1} / {questions.length}
                  </span>
                  <span className="text-[11px] font-semibold text-[var(--text-tertiary)]">
                    {currentQuestion.type}
                  </span>
                </div>
                {isFlagged && (
                  <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-400 text-[11px] font-semibold">
                    Ditandai Ragu-ragu
                  </span>
                )}
              </div>

              {/* Optional Visual / Matrix / Diagram */}
              <QuestionVisual
                question={currentQuestion}
                theme={theme}
                selected={currentAnswer}
                onSelect={selectOption}
              />

              {/* Question Stem */}
              <div
                className={cn(
                  "font-medium text-[var(--text-primary)] whitespace-pre-line",
                  stemFontClass,
                )}
              >
                {currentQuestion.question}
              </div>

              {/* Options List */}
              <div className="space-y-2.5 pt-2">
                {currentQuestion.options.map((opt, idx) => {
                  const selected = currentAnswer === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => selectOption(opt.id)}
                      className={cn(
                        "w-full p-4 rounded-2xl text-left flex items-start justify-between gap-3 border transition-all",
                        selected
                          ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-md"
                          : "apple-card hover:opacity-95 text-[var(--text-primary)]",
                      )}
                    >
                      <div className="flex items-start gap-3.5 min-w-0">
                        <span
                          className={cn(
                            "w-7 h-7 rounded-full text-xs font-bold flex items-center justify-center shrink-0 mt-0.5",
                            selected
                              ? "bg-[var(--accent-ink)] text-[var(--accent)]"
                              : "apple-sub-box text-[var(--text-secondary)]",
                          )}
                        >
                          {optionLabel(idx)}
                        </span>
                        <span className={cn("pt-0.5", optionFontClass)}>{opt.text}</span>
                      </div>
                      {selected && <Check className="w-4 h-4 shrink-0 mt-1" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}
        </div>

        {/* Pinned Footer Controls */}
        <footer className="shrink-0 px-5 lg:px-7 py-3.5 border-t border-[var(--glass-border)] flex items-center justify-between gap-3">
          <button
            type="button"
            disabled={currentIndex === 0}
            onClick={() => jumpTo(currentIndex - 1)}
            className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] flex items-center gap-1 disabled:opacity-40"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>Sebelumnya</span>
          </button>

          <div className="text-[11px] text-[var(--text-tertiary)] hidden sm:block">
            Pintasan: A-E memilih · Panah Kiri/Kanan navigasi · F layar penuh
          </div>

          {currentIndex < questions.length - 1 ? (
            <button
              type="button"
              onClick={() => jumpTo(currentIndex + 1)}
              className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1"
            >
              <span>Berikutnya</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5"
            >
              <Send className="w-3.5 h-3.5" />
              <span>Kumpulkan Jawaban</span>
            </button>
          )}
        </footer>
      </section>

      {/* RIGHT NAVIGATOR SLAB (Hidden in Fullscreen Focus Mode so only 2 containers remain) */}
      {!isFullscreen && (
        <aside className="floating-slab w-full lg:w-[304px] shrink-0 overflow-hidden flex flex-col">
          <div className="shrink-0 p-5 pb-3 border-b border-[var(--glass-border)]">
            <div className="flex items-center justify-between">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Peta Navigasi Soal
              </h3>
              <span className="text-xs font-bold amount text-[var(--text-primary)]">
                {answeredCount}/{questions.length}
              </span>
            </div>

            <div className="flex items-center gap-3 mt-2.5 text-[10px] text-[var(--text-tertiary)]">
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-[var(--text-primary)]" /> Terjawab
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-amber-400" /> Ragu ({flaggedIndices.length})
              </span>
              <span className="inline-flex items-center gap-1">
                <span className="w-2 h-2 rounded-full border border-[var(--glass-border)]" /> Kosong
              </span>
            </div>
          </div>

          <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-5">
            <div className="grid grid-cols-5 gap-2">
              {questions.map((_, idx) => {
                const isCurrent = idx === currentIndex;
                const isAns = Boolean(userAnswers[idx]);
                const isFlg = flaggedIndices.includes(idx);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => jumpTo(idx)}
                    className={cn(
                      "h-9 rounded-xl text-xs font-bold transition-transform border relative",
                      isCurrent
                        ? "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-transparent shadow-sm ring-2 ring-zinc-900/20 dark:ring-white/30"
                        : isFlg
                          ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border-amber-500/45"
                          : isAns
                            ? "bg-zinc-200 text-zinc-950 border-zinc-400/50 dark:bg-white/20 dark:text-white dark:border-white/25"
                            : "bg-black/[0.04] text-zinc-500 border-black/[0.08] dark:bg-white/[0.04] dark:text-zinc-400 dark:border-white/[0.08] hover:text-zinc-900 dark:hover:text-white",
                    )}
                  >
                    {idx + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="shrink-0 p-4 border-t border-[var(--glass-border)]">
            <button
              type="button"
              onClick={() => setConfirmSubmit(true)}
              className="w-full py-2.5 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90"
            >
              <CheckCircle2 className="w-4 h-4" />
              <span>Selesaikan &amp; Nilai</span>
            </button>
          </div>
        </aside>
      )}

      {/* Confirm Submit Modal */}
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setConfirmSubmit(false)}
        >
          <div
            className="dynamic-island-shell relative max-w-md w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div>
              <h4 className="text-base font-bold text-[var(--text-primary)]">
                Kumpulkan Sesi Sekarang?
              </h4>
              <p className="text-xs text-[var(--text-tertiary)] mt-1">
                Periksa kembali ringkasan jawaban sebelum skor dihitung.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 text-center">
              <div className="apple-sub-box p-3">
                <div className="text-lg font-bold amount text-[var(--text-primary)]">
                  {answeredCount}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Terjawab</div>
              </div>
              <div className="apple-sub-box p-3">
                <div className="text-lg font-bold amount text-amber-400">
                  {flaggedIndices.length}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Ragu-ragu</div>
              </div>
              <div className="apple-sub-box p-3">
                <div className="text-lg font-bold amount text-[var(--text-tertiary)]">
                  {unansweredCount}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Kosong</div>
              </div>
            </div>

            <div className="flex justify-end gap-2 pt-1">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)]"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                onClick={() => void submitQuiz()}
                className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
              >
                Ya, Nilai Sekarang
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirm Exit Modal */}
      {confirmExit && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setConfirmExit(false)}
        >
          <div
            className="dynamic-island-shell relative max-w-sm w-full p-6 space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <h4 className="text-sm font-bold text-[var(--text-primary)]">
              Keluar dari sesi ujian?
            </h4>
            <p className="text-xs text-[var(--text-tertiary)] leading-relaxed">
              Pilih <strong>Simpan Draf &amp; Keluar</strong> bila ingin melanjutkan jawaban nanti,
              atau hapus sesi jika ingin mengulang dari awal.
            </p>
            <div className="flex flex-wrap justify-end gap-2">
              <button
                type="button"
                onClick={() => setConfirmExit(false)}
                className="inner-pseudo-glass px-3.5 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)]"
              >
                Lanjutkan Ujian
              </button>
              <button
                type="button"
                onClick={handleSaveAndPauseExit}
                className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
              >
                Simpan Draf &amp; Keluar
              </button>
              <button
                type="button"
                onClick={closeQuizSession}
                className="px-3.5 py-2 rounded-full border border-red-500/35 bg-red-500/15 text-red-400 text-xs font-bold"
              >
                Hapus &amp; Akhiri
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
