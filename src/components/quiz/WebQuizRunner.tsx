import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertTriangle,
  Bookmark,
  BookOpenCheck,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  Eraser,
  Flag,
  Keyboard,
  Lock,
  MoreHorizontal,
  PanelRightClose,
  PanelRightOpen,
  PencilLine,
  Send,
  Strikethrough,
  Timer,
  Type,
  X,
} from "lucide-react";
import { useTheme } from "../../contexts/ThemeContext";
import { useAuth } from "../../contexts/AuthContext";
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { trackFunnelEvent } from "../../lib/funnelAnalytics";
import { fetchQuizQuestions } from "../../lib/questionService";
import {
  areAnswersEqual,
  evaluateQuizSession,
  getRunnerSubtestMeta,
  getSkdSubtestKey,
  getSkdTopicDisplayLabel,
} from "../../lib/quizGrading";
import { optionLabel } from "../../lib/questionOptions";
import {
  parseQuestionStem,
  resolveQuestionPhaseTone,
} from "../../lib/questionVisualParser";
import { rankedSelections, saveWeekendAnswers } from "../../lib/weekendTryoutService";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import { useModalDialog } from "../../hooks/useModalDialog";
import { QuestionDiscussion } from "./QuestionDiscussion";
import { QuestionReportModal } from "./QuestionReportModal";
import { QuestionStructuredStem } from "./QuestionStructuredStem";
import { QuestionVisual } from "./QuestionVisual";
import { RichMathText } from "./RichMathText";
import { cn } from "../../lib/utils";
import type { CpnsQuotaTrack, QuestionItem } from "../../types";

function formatCatCountdown(seconds: number): string {
  const safe = Math.max(0, Math.floor(seconds));
  const h = Math.floor(safe / 3600);
  const m = Math.floor((safe % 3600) / 60);
  const s = safe % 60;
  if (h > 0) {
    return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  }
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function isSkdSessionConfig(
  config: { category: string; title?: string } | null | undefined,
): boolean {
  if (!config) return false;
  const label = `${config.category} ${config.title ?? ""}`.toLowerCase();
  return (
    label.includes("skd") ||
    label.includes("seleksi kompetensi dasar") ||
    label.includes("kedinasan")
  );
}

function isKedinasanSessionConfig(
  config: { category: string; title?: string } | null | undefined,
): boolean {
  if (!config) return false;
  return `${config.category} ${config.title ?? ""}`.toLowerCase().includes("kedinasan");
}

function getCpnsTrackBriefingLabel(track: CpnsQuotaTrack): { name: string; rule: string } {
  if (track === "cumlaude_diaspora") {
    return { name: "Cum Laude / Diaspora", rule: "Total minimal 311 · TIU minimal 85" };
  }
  if (track === "disabilitas_papua") {
    return { name: "Disabilitas / Putra-Putri Papua", rule: "Total minimal 286 · TIU minimal 60" };
  }
  if (track === "olahragawan") {
    return {
      name: "Olahragawan Berprestasi (Kemenpora)",
      rule: "Nilai terendah pelamar kebutuhan khusus tersebut",
    };
  }
  return { name: "Formasi Umum", rule: "TWK 65 · TIU 80 · TKP 166" };
}

interface QuizCountdownBadgeProps {
  deadlineMs: number | null;
  initialSeconds: number;
  active: boolean;
  showBadge: boolean;
  secondsLeftRef: React.MutableRefObject<number>;
  onExpire: () => void;
  onUnderFiveMinChange: (underFive: boolean) => void;
}

const QuizCountdownBadge = React.memo<QuizCountdownBadgeProps>(
  ({
    deadlineMs,
    initialSeconds,
    active,
    showBadge,
    secondsLeftRef,
    onExpire,
    onUnderFiveMinChange,
  }) => {
    const [remainingSec, setRemainingSec] = useState<number>(initialSeconds);
    const onExpireRef = useRef(onExpire);
    const onUnderFiveRef = useRef(onUnderFiveMinChange);
    const lastUnderFiveRef = useRef<boolean>(false);
    const expiredForDeadlineRef = useRef<number | null>(null);
    onExpireRef.current = onExpire;
    onUnderFiveRef.current = onUnderFiveMinChange;

    useEffect(() => {
      const next =
        deadlineMs !== null
          ? Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000))
          : initialSeconds;
      secondsLeftRef.current = next;
      setRemainingSec(next);
      const isUnderFive = next > 0 && next <= 300;
      if (lastUnderFiveRef.current !== isUnderFive) {
        lastUnderFiveRef.current = isUnderFive;
        onUnderFiveRef.current(isUnderFive);
      }
    }, [deadlineMs, initialSeconds, secondsLeftRef]);

    useEffect(() => {
      if (!active || deadlineMs === null) return;
      const tick = () => {
        const rem = Math.max(0, Math.ceil((deadlineMs - Date.now()) / 1000));
        secondsLeftRef.current = rem;
        setRemainingSec(rem);
        const isUnderFive = rem > 0 && rem <= 300;
        if (lastUnderFiveRef.current !== isUnderFive) {
          lastUnderFiveRef.current = isUnderFive;
          onUnderFiveRef.current(isUnderFive);
        }
        if (rem <= 0 && expiredForDeadlineRef.current !== deadlineMs) {
          expiredForDeadlineRef.current = deadlineMs;
          window.clearInterval(timer);
          onExpireRef.current();
        }
      };
      const timer = window.setInterval(tick, 1000);
      tick();
      const onVisibility = () => {
        if (document.visibilityState === "visible") tick();
      };
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        window.clearInterval(timer);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }, [active, deadlineMs, secondsLeftRef]);

    if (!showBadge) return null;

    return (
      <div
        role="timer"
        aria-label="Sisa waktu ujian"
        className={cn(
          "min-h-[36px] sm:min-h-0 px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold amount border whitespace-nowrap",
          remainingSec <= 300
            ? "bg-red-500/15 border-red-500/50 text-red-500 dark:text-red-300"
            : remainingSec <= 600
              ? "bg-amber-500/15 border-amber-500/45 text-amber-500 dark:text-amber-300"
              : "spatial-popup-btn",
        )}
      >
        <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
        <span>{formatCatCountdown(remainingSec)}</span>
      </div>
    );
  },
);

interface QuestionPacePillProps {
  questionKey: number;
  baseDurationSec: number;
  switchedAtMs: number;
  targetSecPerQuestion: number;
  active: boolean;
}

const QuestionPacePill = React.memo<QuestionPacePillProps>(
  ({ questionKey, baseDurationSec, switchedAtMs, targetSecPerQuestion, active }) => {
    const computeElapsed = useCallback(() => {
      return baseDurationSec + Math.max(0, Math.floor((Date.now() - switchedAtMs) / 1000));
    }, [baseDurationSec, switchedAtMs]);

    const [currentQuestionSec, setCurrentQuestionSec] = useState<number>(baseDurationSec);

    useEffect(() => {
      setCurrentQuestionSec(computeElapsed());
      if (!active) return;
      const sync = () => setCurrentQuestionSec(computeElapsed());
      const id = window.setInterval(sync, 1000);
      const onVisibility = () => {
        if (document.visibilityState === "visible") sync();
      };
      document.addEventListener("visibilitychange", onVisibility);
      return () => {
        window.clearInterval(id);
        document.removeEventListener("visibilitychange", onVisibility);
      };
    }, [questionKey, active, computeElapsed]);

    if (targetSecPerQuestion <= 0) return null;
    const paceOverTarget = currentQuestionSec > Math.round(targetSecPerQuestion * 1.25);

    return (
      <span
        title="Durasi pada soal ini dibanding target rata-rata per soal"
        className={cn(
          "px-2 sm:px-2.5 py-0.5 rounded-full border text-[10.5px] sm:text-[11px] font-semibold amount inline-flex items-center gap-1 whitespace-nowrap",
          paceOverTarget
            ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300"
            : "border-[var(--glass-border)] text-[var(--text-tertiary)]",
        )}
      >
        <Timer className="w-3 h-3 shrink-0" />
        <span>
          {currentQuestionSec} dtk / <span className="hidden sm:inline">target </span>
          {targetSecPerQuestion} dtk
        </span>
      </span>
    );
  },
);

interface ExamSectionSummary {
  key: string;
  label: string;
  indices: number[];
  answered: number;
}

interface QuestionMapPanelProps {
  totalQuestions: number;
  answeredCount: number;
  unansweredCount: number;
  flaggedCount: number;
  hasMultiSubtests: boolean;
  examSections: ExamSectionSummary[];
  mapSubtestFilter: string;
  onSelectSubtestFilter: (key: string) => void;
  mapStatusFilter: "ALL" | "UNANSWERED" | "FLAGGED";
  onSelectStatusFilter: (status: "ALL" | "UNANSWERED" | "FLAGGED") => void;
  visibleMapIndices: number[];
  currentIndex: number;
  userAnswers: (string | null)[];
  flaggedSet: Set<number>;
  submitting: boolean;
  onJump: (idx: number) => void;
  onOpenSubmit: () => void;
  onCloseDrawer?: () => void;
}

const QuestionMapPanel = React.memo<QuestionMapPanelProps>(
  ({
    totalQuestions,
    answeredCount,
    unansweredCount,
    flaggedCount,
    hasMultiSubtests,
    examSections,
    mapSubtestFilter,
    onSelectSubtestFilter,
    mapStatusFilter,
    onSelectStatusFilter,
    visibleMapIndices,
    currentIndex,
    userAnswers,
    flaggedSet,
    submitting,
    onJump,
    onOpenSubmit,
    onCloseDrawer,
  }) => {
    return (
      <>
        <div className="shrink-0 p-4 pb-3 border-b border-[var(--glass-border)]">
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Peta Navigasi Soal
            </h3>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold amount text-[var(--text-primary)]">
                {answeredCount}/{totalQuestions}
              </span>
              {onCloseDrawer && (
                <button
                  type="button"
                  onClick={onCloseDrawer}
                  aria-label="Tutup Peta Soal"
                  className="inner-pseudo-glass w-8 h-8 rounded-full flex items-center justify-center shrink-0 text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </div>
          </div>

          {hasMultiSubtests && (
            <div className="mt-2.5 space-y-1">
              <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                Subtes
              </div>
              <div className="flex flex-wrap items-center gap-1.5">
                <button
                  type="button"
                  onClick={() => onSelectSubtestFilter("ALL")}
                  className={cn(
                    "px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors",
                    mapSubtestFilter === "ALL"
                      ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                      : "border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  Semua Subtes
                </button>
                {examSections.map((sec) => (
                  <button
                    key={sec.key}
                    type="button"
                    onClick={() => onSelectSubtestFilter(sec.key)}
                    className={cn(
                      "px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors amount inline-flex items-center gap-1",
                      mapSubtestFilter === sec.key
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                        : "border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                    )}
                  >
                    <span>{sec.label}</span>{" "}
                    <span>
                      {sec.answered}/{sec.indices.length}
                    </span>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="mt-2.5 space-y-1">
            <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
              Status
            </div>
            <div className="flex flex-wrap items-center gap-1.5">
              {(
                [
                  { id: "ALL", label: "Semua Status" },
                  { id: "UNANSWERED", label: `Kosong (${unansweredCount})` },
                  { id: "FLAGGED", label: `Ragu (${flaggedCount})` },
                ] as const
              ).map((flt) => (
                <button
                  key={flt.id}
                  type="button"
                  onClick={() => onSelectStatusFilter(flt.id)}
                  className={cn(
                    "px-2 py-0.5 rounded-md text-[10px] font-semibold border transition-colors",
                    mapStatusFilter === flt.id
                      ? "bg-black/10 dark:bg-white/15 border-transparent text-[var(--text-primary)]"
                      : "border-[var(--glass-border)] text-[var(--text-tertiary)] hover:text-[var(--text-primary)]",
                  )}
                >
                  {flt.label}
                </button>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mt-2 text-[10px] text-[var(--text-tertiary)]">
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] bg-zinc-900 dark:bg-white inline-block" /> Aktif
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] bg-zinc-200 border border-zinc-400/60 dark:bg-white/20 dark:border-white/25 inline-block" /> Terjawab
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] border border-amber-500/65 ring-1 ring-amber-500/50 relative inline-block">
                <span className="absolute -top-0.5 -right-0.5 w-1.5 h-1.5 rounded-full bg-amber-400" />
              </span>{" "}
              Ragu
            </span>
            <span className="inline-flex items-center gap-1.5">
              <span className="w-2.5 h-2.5 rounded-[3px] bg-black/[0.04] border border-black/[0.12] dark:bg-white/[0.04] dark:border-white/[0.15] inline-block" /> Kosong
            </span>
          </div>
        </div>

        <div className="flex-1 min-h-0 slab-scroll scroll-gpu-layer p-4">
          {visibleMapIndices.length === 0 ? (
            <div className="text-center py-8 text-xs text-[var(--text-tertiary)]">
              Tidak ada soal pada filter ini.
            </div>
          ) : (
            <div className="grid grid-cols-5 gap-2">
              {visibleMapIndices.map((idx) => {
                const isCurrent = idx === currentIndex;
                const isAns = Boolean(userAnswers[idx]);
                const isFlg = flaggedSet.has(idx);
                const statusParts: string[] = [];
                if (isCurrent) statusParts.push("sedang dibuka");
                statusParts.push(isAns ? "sudah dijawab" : "belum dijawab");
                if (isFlg) statusParts.push("ditandai ragu-ragu");
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={submitting}
                    aria-current={isCurrent ? "step" : undefined}
                    aria-label={`Soal ${idx + 1}, ${statusParts.join(", ")}`}
                    onClick={() => onJump(idx)}
                    className={cn(
                      "h-9 rounded-xl text-xs font-bold transition-colors border relative disabled:opacity-50",
                      isCurrent
                        ? cn(
                            "bg-zinc-900 text-white dark:bg-white dark:text-zinc-950 border-transparent shadow-sm",
                            isFlg
                              ? "ring-2 ring-amber-400"
                              : "ring-2 ring-zinc-900/20 dark:ring-white/30",
                          )
                        : isAns
                          ? cn(
                              "bg-zinc-200 text-zinc-950 border-zinc-400/50 dark:bg-white/20 dark:text-white dark:border-white/25",
                              isFlg && "border-amber-500/60 ring-1 ring-amber-500/70",
                            )
                          : isFlg
                            ? "bg-amber-500/15 text-amber-800 dark:text-amber-300 border-amber-500/50 ring-1 ring-amber-500/55"
                            : "bg-black/[0.04] text-zinc-500 border-black/[0.08] dark:bg-white/[0.04] dark:text-zinc-400 dark:border-white/[0.08] hover:text-zinc-900 dark:hover:text-white",
                    )}
                  >
                    {idx + 1}
                    {isFlg && (
                      <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-amber-400 ring-2 ring-[var(--bg-card)]"
                      />
                    )}
                  </button>
                );
              })}
            </div>
          )}
        </div>

        <div className="shrink-0 p-4 border-t border-[var(--glass-border)]">
          <button
            type="button"
            disabled={submitting}
            onClick={onOpenSubmit}
            className="w-full py-2.5 px-4 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center justify-center gap-2 hover:opacity-90 disabled:opacity-50"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>Selesaikan &amp; Nilai</span>
          </button>
        </div>
      </>
    );
  },
);

export const WebQuizRunner: React.FC = () => {
  const { theme, textScale: fontSize, cycleTextScale: cycleFontSize } = useTheme();
  const { user } = useAuth();
  const {
    activeQuiz,
    quotaStatus,
    resumedDraftSnapshot,
    persistQuizDraftProgress,
    pauseAndSaveQuizSession,
    dismissUnstartedQuizSession,
    closeQuizSession,
    completeQuizSession,
    savedQuestionsMap,
    toggleBookmark,
    cpnsQuotaTrack,
  } = useKarirfyData();

  const [questions, setQuestions] = useState<QuestionItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [briefingPending, setBriefingPending] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [flaggedIndices, setFlaggedIndices] = useState<number[]>([]);
  const [revealedIndices, setRevealedIndices] = useState<number[]>([]);
  const [initialTimerSeconds, setInitialTimerSeconds] = useState<number>(0);
  const [deadlineMs, setDeadlineMs] = useState<number | null>(null);
  const [underFiveMinutes, setUnderFiveMinutes] = useState<boolean>(false);
  const [paceAnchor, setPaceAnchor] = useState<{ baseSec: number; switchedAtMs: number }>({
    baseSec: 0,
    switchedAtMs: Date.now(),
  });
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [mobileToolsOpen, setMobileToolsOpen] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<QuestionItem | null>(null);
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [mapSubtestFilter, setMapSubtestFilter] = useState<string>("ALL");
  const [mapStatusFilter, setMapStatusFilter] = useState<"ALL" | "UNANSWERED" | "FLAGGED">("ALL");
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, string[]>>({});
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [scratchpadText, setScratchpadText] = useState("");
  const [studyFeedbackOn, setStudyFeedbackOn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [isDesktop, setIsDesktop] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );
  const [drawerOpen, setDrawerOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );

  const startedAtRef = useRef<number>(Date.now());
  const durationsRef = useRef<number[]>([]);
  const lastSwitchRef = useRef<number>(Date.now());
  const readingScrollRef = useRef<HTMLDivElement | null>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement | null>(null);
  const mobileToolsRef = useRef<HTMLDivElement | null>(null);
  const deadlineMsRef = useRef<number | null>(null);
  const secondsLeftRef = useRef<number>(0);
  const submittingRef = useRef<boolean>(false);
  const questionsRef = useRef<QuestionItem[]>([]);
  const userAnswersRef = useRef<(string | null)[]>([]);
  const firstAnswersRef = useRef<(string | null)[]>([]);
  const answerSwitchCountsRef = useRef<number[]>([]);
  const flaggedIndicesRef = useRef<number[]>([]);
  const revealedIndicesRef = useRef<number[]>([]);
  const currentIndexRef = useRef<number>(0);
  const studyFeedbackOnRef = useRef<boolean>(false);
  const canUseStudyFeedbackRef = useRef<boolean>(false);
  const historySentinelPushedRef = useRef<boolean>(false);
  const allowExitNavigationRef = useRef<boolean>(false);
  const trackedQuizStartRef = useRef<unknown>(null);
  const isAuthenticatedRef = useRef<boolean>(false);
  const isProRef = useRef<boolean>(false);

  const canUseStudyFeedback = Boolean(
    activeQuiz &&
      activeQuiz.source === "exercise" &&
      !activeQuiz.challengeMeta &&
      activeQuiz.studySession?.kind !== "diagnostic",
  );

  isAuthenticatedRef.current = Boolean(user);
  isProRef.current = Boolean(quotaStatus.isPro);
  questionsRef.current = questions;
  userAnswersRef.current = userAnswers;
  flaggedIndicesRef.current = flaggedIndices;
  revealedIndicesRef.current = revealedIndices;
  currentIndexRef.current = currentIndex;
  studyFeedbackOnRef.current = studyFeedbackOn;
  canUseStudyFeedbackRef.current = canUseStudyFeedback;

  const handleCloseConfirmSubmit = useCallback(() => {
    if (submittingRef.current) return;
    setConfirmSubmit(false);
  }, []);

  const confirmSubmitRef = useModalDialog({
    open: confirmSubmit,
    onClose: handleCloseConfirmSubmit,
  });
  const confirmExitRef = useModalDialog({
    open: confirmExit,
    onClose: () => setConfirmExit(false),
  });
  const shortcutsRef = useModalDialog({
    open: showShortcuts,
    onClose: () => setShowShortcuts(false),
  });
  const mobileDrawerRef = useModalDialog({
    open: drawerOpen && !isDesktop && !loading && !briefingPending,
    onClose: () => setDrawerOpen(false),
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const mq =
      typeof window.matchMedia === "function" ? window.matchMedia("(min-width: 1024px)") : null;
    const update = () => {
      setIsDesktop(mq ? mq.matches : window.innerWidth >= 1024);
    };
    if (mq?.addEventListener) {
      mq.addEventListener("change", update);
      return () => mq.removeEventListener("change", update);
    }
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  useEffect(() => {
    if (!mobileToolsOpen) return;
    const handlePointerDown = (event: MouseEvent | TouchEvent) => {
      const target = event.target as Node | null;
      if (mobileToolsRef.current && target && !mobileToolsRef.current.contains(target)) {
        setMobileToolsOpen(false);
      }
    };
    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("touchstart", handlePointerDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("touchstart", handlePointerDown);
    };
  }, [mobileToolsOpen]);

  useEffect(() => {
    if (!activeQuiz) return;
    let active = true;
    submittingRef.current = false;
    allowExitNavigationRef.current = false;
    setSubmitting(false);
    setSubmitError(null);
    setUnderFiveMinutes(false);
    setMobileToolsOpen(false);
    setConfirmExit(false);
    setConfirmSubmit(false);
    setLoading(true);
    const now = Date.now();
    lastSwitchRef.current = now;

    const allowStudyForSession =
      activeQuiz.source === "exercise" &&
      !activeQuiz.challengeMeta &&
      activeQuiz.studySession?.kind !== "diagnostic";
    const initialStudyOn = allowStudyForSession && Boolean(activeQuiz.instantFeedback);

    const computeInitialSeconds = (fallbackSec: number): number => {
      let rem = fallbackSec;
      if (activeQuiz.weekendDeadline) {
        const deadlineEpoch = Date.parse(activeQuiz.weekendDeadline);
        if (Number.isFinite(deadlineEpoch)) {
          const untilDeadline = Math.max(0, Math.floor((deadlineEpoch - Date.now()) / 1000));
          rem = rem > 0 ? Math.min(rem, untilDeadline) : untilDeadline;
        }
      }
      return rem;
    };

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
        const initialRevealed = initialStudyOn
          ? safeAnswers.reduce<number[]>((acc, ans, idx) => {
              if (ans) acc.push(idx);
              return acc;
            }, [])
          : [];
        const elapsedSec = Math.max(0, resumedDraftSnapshot.elapsedSeconds ?? 0);
        const loadedNow = Date.now();
        startedAtRef.current = loadedNow - elapsedSec * 1000;
        lastSwitchRef.current = loadedNow;
        durationsRef.current = safeDurations;
        questionsRef.current = items;
        userAnswersRef.current = safeAnswers;
        firstAnswersRef.current =
          Array.isArray(resumedDraftSnapshot.firstAnswers) &&
          resumedDraftSnapshot.firstAnswers.length === items.length
            ? [...resumedDraftSnapshot.firstAnswers]
            : [...safeAnswers];
        answerSwitchCountsRef.current =
          Array.isArray(resumedDraftSnapshot.answerSwitchCounts) &&
          resumedDraftSnapshot.answerSwitchCounts.length === items.length
            ? [...resumedDraftSnapshot.answerSwitchCounts]
            : items.map(() => 0);
        flaggedIndicesRef.current = safeFlags;
        revealedIndicesRef.current = initialRevealed;
        currentIndexRef.current = safePos;
        const baseRemaining =
          activeQuiz.timeLimit > 0
            ? Math.max(1, resumedDraftSnapshot.remainingSeconds ?? activeQuiz.timeLimit * 60)
            : 0;
        const resolvedRemaining = computeInitialSeconds(baseRemaining);
        const resolvedDeadline =
          activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline
            ? loadedNow + resolvedRemaining * 1000
            : null;
        deadlineMsRef.current = resolvedDeadline;
        secondsLeftRef.current = resolvedRemaining;
        setQuestions(items);
        setUserAnswers(safeAnswers);
        setFlaggedIndices(safeFlags);
        setRevealedIndices(initialRevealed);
        setCurrentIndex(safePos);
        setMapSubtestFilter("ALL");
        setMapStatusFilter("ALL");
        setEliminatedMap({});
        setScratchpadOpen(false);
        setScratchpadText("");
        setStudyFeedbackOn(initialStudyOn);
        setPaceAnchor({ baseSec: safeDurations[safePos] ?? 0, switchedAtMs: loadedNow });
        setInitialTimerSeconds(resolvedRemaining);
        setDeadlineMs(resolvedDeadline);
        setBriefingPending(false);
        setLoading(false);
        if (trackedQuizStartRef.current !== activeQuiz) {
          trackedQuizStartRef.current = activeQuiz;
          const startSurface = activeQuiz.weekendEventId
            ? "weekend_tryout"
            : activeQuiz.source === "assessment"
              ? "cat_assessment"
              : "exercise_quiz";
          trackFunnelEvent(
            "quiz_start",
            startSurface,
            {
              source: activeQuiz.source,
              category: activeQuiz.category,
              total_questions: items.length,
              resumed: true,
            },
            { isAuthenticated: isAuthenticatedRef.current, isPro: isProRef.current },
          );
        }
        return;
      }

      startedAtRef.current = Date.now();
      try {
        const items = activeQuiz.customQuestions?.length
          ? activeQuiz.customQuestions
          : await fetchQuizQuestions(activeQuiz);
        if (!active) return;
        const loadedNow = Date.now();
        const safeItems = Array.isArray(items) ? items : [];
        const initial = safeItems.map((q) => activeQuiz.initialAnswers?.[q.id] ?? null);
        const initialRevealed = initialStudyOn
          ? initial.reduce<number[]>((acc, ans, idx) => {
              if (ans) acc.push(idx);
              return acc;
            }, [])
          : [];
        const configuredSec = activeQuiz.timeLimit > 0 ? activeQuiz.timeLimit * 60 : 0;
        const initialSeconds = computeInitialSeconds(configuredSec);
        const shouldShowBriefing =
          activeQuiz.source === "assessment" &&
          activeQuiz.timeLimit > 0 &&
          !activeQuiz.customQuestions?.length &&
          !activeQuiz.weekendEventId &&
          isSkdSessionConfig(activeQuiz) &&
          safeItems.length > 0;
        const resolvedDeadline =
          !shouldShowBriefing && (activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline)
            ? loadedNow + initialSeconds * 1000
            : null;
        startedAtRef.current = loadedNow;
        lastSwitchRef.current = loadedNow;
        deadlineMsRef.current = resolvedDeadline;
        secondsLeftRef.current = initialSeconds;
        durationsRef.current = safeItems.map(() => 0);
        questionsRef.current = safeItems;
        userAnswersRef.current = initial;
        firstAnswersRef.current = [...initial];
        answerSwitchCountsRef.current = safeItems.map(() => 0);
        flaggedIndicesRef.current = [];
        revealedIndicesRef.current = initialRevealed;
        currentIndexRef.current = 0;
        setQuestions(safeItems);
        setUserAnswers(initial);
        setFlaggedIndices([]);
        setRevealedIndices(initialRevealed);
        setCurrentIndex(0);
        setMapSubtestFilter("ALL");
        setMapStatusFilter("ALL");
        setEliminatedMap({});
        setScratchpadOpen(false);
        setScratchpadText("");
        setStudyFeedbackOn(initialStudyOn);
        setPaceAnchor({ baseSec: 0, switchedAtMs: loadedNow });
        setInitialTimerSeconds(initialSeconds);
        setDeadlineMs(resolvedDeadline);
        setBriefingPending(shouldShowBriefing);
        setLoading(false);
        if (safeItems.length > 0 && trackedQuizStartRef.current !== activeQuiz) {
          trackedQuizStartRef.current = activeQuiz;
          const startSurface = activeQuiz.weekendEventId
            ? "weekend_tryout"
            : activeQuiz.source === "assessment"
              ? "cat_assessment"
              : "exercise_quiz";
          trackFunnelEvent(
            "quiz_start",
            startSurface,
            {
              source: activeQuiz.source,
              category: activeQuiz.category,
              total_questions: safeItems.length,
              resumed: false,
            },
            { isAuthenticated: isAuthenticatedRef.current, isPro: isProRef.current },
          );
        }
      } catch {
        if (!active) return;
        deadlineMsRef.current = null;
        secondsLeftRef.current = 0;
        durationsRef.current = [];
        questionsRef.current = [];
        userAnswersRef.current = [];
        revealedIndicesRef.current = [];
        setQuestions([]);
        setUserAnswers([]);
        setFlaggedIndices([]);
        setRevealedIndices([]);
        setCurrentIndex(0);
        setInitialTimerSeconds(0);
        setDeadlineMs(null);
        setBriefingPending(false);
        setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [activeQuiz, resumedDraftSnapshot]);

  // Accidental exit guard: beforeunload + history sentinel popstate
  const exitGuardActive = Boolean(
    activeQuiz && !loading && !briefingPending && !submitting && questions.length > 0,
  );
  useEffect(() => {
    if (!exitGuardActive || typeof window === "undefined") return;

    const handleBeforeUnload = (e: BeforeUnloadEvent) => {
      if (allowExitNavigationRef.current || submittingRef.current) return;
      e.preventDefault();
      e.returnValue = "";
    };

    if (!historySentinelPushedRef.current && typeof window.history?.pushState === "function") {
      try {
        window.history.pushState(
          { ...(window.history.state ?? {}), karirfyQuizGuard: true },
          "",
          window.location.href,
        );
        historySentinelPushedRef.current = true;
      } catch {
        // ignore restricted history environments
      }
    }

    const handlePopState = () => {
      if (allowExitNavigationRef.current || submittingRef.current) return;
      setConfirmExit(true);
      if (typeof window.history?.pushState === "function") {
        try {
          window.history.pushState(
            { ...(window.history.state ?? {}), karirfyQuizGuard: true },
            "",
            window.location.href,
          );
          historySentinelPushedRef.current = true;
        } catch {
          // ignore
        }
      }
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    window.addEventListener("popstate", handlePopState);
    return () => {
      window.removeEventListener("beforeunload", handleBeforeUnload);
      window.removeEventListener("popstate", handlePopState);
    };
  }, [exitGuardActive]);

  useEffect(() => {
    return () => {
      if (
        historySentinelPushedRef.current &&
        typeof window !== "undefined" &&
        window.history?.state?.karirfyQuizGuard &&
        typeof window.history.replaceState === "function"
      ) {
        try {
          const nextState = { ...window.history.state };
          delete nextState.karirfyQuizGuard;
          window.history.replaceState(nextState, "", window.location.href);
        } catch {
          // ignore
        }
      }
      historySentinelPushedRef.current = false;
    };
  }, []);

  // Lock already-answered question if user views it with Mode Belajar active
  useEffect(() => {
    if (!canUseStudyFeedback || !studyFeedbackOn) return;
    if (!userAnswers[currentIndex]) return;
    setRevealedIndices((prev) => {
      if (prev.includes(currentIndex)) return prev;
      const next = [...prev, currentIndex];
      revealedIndicesRef.current = next;
      return next;
    });
  }, [canUseStudyFeedback, studyFeedbackOn, currentIndex, userAnswers]);

  const buildDraftSnapshot = useCallback(() => {
    if (!activeQuiz || questionsRef.current.length === 0) return null;
    const now = Date.now();
    const elapsedSeconds = Math.max(0, Math.round((now - startedAtRef.current) / 1000));
    const currentRemaining =
      deadlineMsRef.current !== null
        ? Math.max(0, Math.ceil((deadlineMsRef.current - now) / 1000))
        : secondsLeftRef.current;
    const liveDurations = [...durationsRef.current];
    const activeIdx = currentIndexRef.current;
    if (activeIdx >= 0 && activeIdx < liveDurations.length) {
      const liveDelta = Math.max(0, Math.floor((now - lastSwitchRef.current) / 1000));
      liveDurations[activeIdx] = (liveDurations[activeIdx] || 0) + liveDelta;
    }
    return {
      config: activeQuiz,
      questions: questionsRef.current,
      answers: userAnswersRef.current,
      firstAnswers: [...firstAnswersRef.current],
      answerSwitchCounts: [...answerSwitchCountsRef.current],
      flags: flaggedIndicesRef.current,
      position: activeIdx,
      startedAt: startedAtRef.current,
      durations: liveDurations,
      fromOfflinePack: Boolean(activeQuiz.fromOfflinePack),
      remainingSeconds:
        activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline ? currentRemaining : undefined,
      elapsedSeconds,
      updatedAt: now,
    };
  }, [activeQuiz]);

  const handleStartFromBriefing = useCallback(() => {
    const now = Date.now();
    startedAtRef.current = now;
    lastSwitchRef.current = now;
    if (activeQuiz && (activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline)) {
      const nextDeadline = now + secondsLeftRef.current * 1000;
      deadlineMsRef.current = nextDeadline;
      setDeadlineMs(nextDeadline);
    }
    setPaceAnchor({ baseSec: 0, switchedAtMs: now });
    setBriefingPending(false);
  }, [activeQuiz]);

  // Persist draft only when answers, flags, or question index changes (NOT every timer tick)
  useEffect(() => {
    if (loading || briefingPending || !activeQuiz || questions.length === 0 || submittingRef.current) {
      return;
    }
    const snap = buildDraftSnapshot();
    if (snap) persistQuizDraftProgress(snap);
  }, [
    loading,
    briefingPending,
    activeQuiz,
    questions.length,
    userAnswers,
    flaggedIndices,
    currentIndex,
    persistQuizDraftProgress,
    buildDraftSnapshot,
  ]);

  // Periodic 12s checkpoint + pagehide flush for remaining timer state
  useEffect(() => {
    if (loading || briefingPending || !activeQuiz || questions.length === 0) return;
    const flushDraft = () => {
      if (submittingRef.current) return;
      const snap = buildDraftSnapshot();
      if (snap) persistQuizDraftProgress(snap);
    };
    const timer = window.setInterval(flushDraft, 12000);
    window.addEventListener("pagehide", flushDraft);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener("pagehide", flushDraft);
    };
  }, [loading, briefingPending, activeQuiz, questions.length, buildDraftSnapshot, persistQuizDraftProgress]);

  const recordDwell = useCallback((idx: number) => {
    const now = Date.now();
    const deltaSec = Math.max(0, Math.floor((now - lastSwitchRef.current) / 1000));
    durationsRef.current[idx] = (durationsRef.current[idx] || 0) + deltaSec;
    lastSwitchRef.current = now;
  }, []);

  const handleSaveAndPauseExit = useCallback(() => {
    if (submittingRef.current) return;
    allowExitNavigationRef.current = true;
    recordDwell(currentIndexRef.current);
    const snap = buildDraftSnapshot();
    setConfirmExit(false);
    pauseAndSaveQuizSession(snap);
  }, [recordDwell, buildDraftSnapshot, pauseAndSaveQuizSession]);

  const handleConfirmDiscardSession = useCallback(() => {
    if (submittingRef.current) return;
    allowExitNavigationRef.current = true;
    setConfirmExit(false);
    closeQuizSession();
  }, [closeQuizSession]);

  const submitQuiz = useCallback(async () => {
    const activeQuestions = questionsRef.current;
    if (submittingRef.current || !activeQuiz || activeQuestions.length === 0) return;
    submittingRef.current = true;
    allowExitNavigationRef.current = true;
    setSubmitting(true);
    setSubmitError(null);
    setConfirmExit(false);
    setMobileToolsOpen(false);
    recordDwell(currentIndexRef.current);

    const activeAnswers = userAnswersRef.current;
    const activeFlags = flaggedIndicesRef.current;
    const totalTimeSec = activeQuiz.timeLimit > 0 ? activeQuiz.timeLimit * 60 : 0;
    const elapsedSec = Math.max(1, Math.round((Date.now() - startedAtRef.current) / 1000));

    try {
      if (activeQuiz.weekendEventId) {
        const status = await saveWeekendAnswers(
          activeQuiz.weekendEventId,
          rankedSelections(activeQuestions, activeAnswers),
          true,
        );
        const answeredCount = activeAnswers.filter(Boolean).length;
        await completeQuizSession({
          score: 0,
          rawPoints: 0,
          maxPoints: activeQuestions.length,
          isSJT: false,
          questions: activeQuestions,
          userAnswers: activeAnswers,
          flaggedIndices: activeFlags,
          timeTaken: elapsedSec,
          totalTime: totalTimeSec,
          correctAnswers: 0,
          incorrectAnswers: 0,
          unanswered: Math.max(0, activeQuestions.length - answeredCount),
          source: activeQuiz.source,
          quizName: activeQuiz.title || activeQuiz.category,
          categoryBreakdown: [],
          questionDurationsSec: [...durationsRef.current],
          weekendEventId: activeQuiz.weekendEventId,
          weekendTrack: activeQuiz.weekendTrack,
          weekendSubmissionStatus: status,
          isWeekendPending: true,
        });
        trackFunnelEvent(
          "quiz_complete",
          "weekend_tryout",
          {
            source: activeQuiz.source,
            track: activeQuiz.weekendTrack ?? "weekend",
            total_questions: activeQuestions.length,
            answered: answeredCount,
            elapsed_sec: elapsedSec,
          },
          { isAuthenticated: isAuthenticatedRef.current, isPro: isProRef.current },
        );
        return;
      }

      const effectiveTrack: CpnsQuotaTrack = isKedinasanSessionConfig(activeQuiz)
        ? "umum"
        : (activeQuiz.cpnsQuotaTrack ?? cpnsQuotaTrack);

      const result = evaluateQuizSession(
        activeQuestions,
        activeAnswers,
        activeFlags,
        elapsedSec,
        totalTimeSec,
        activeQuiz.source,
        activeQuiz.title || activeQuiz.category,
        durationsRef.current,
        {
          cpnsQuotaTrack: effectiveTrack,
          cpnsSensoryNetra: activeQuiz.cpnsSensoryNetra,
        },
      );
      result.isMistakeDrill = activeQuiz.isMistakeDrill;
      result.isDailySprint = activeQuiz.isDailySprint;
      result.studySession = activeQuiz.studySession;
      result.firstAnswers = [...firstAnswersRef.current];
      result.answerSwitchCounts = [...answerSwitchCountsRef.current];
      result.challengeMeta = activeQuiz.challengeMeta;
      await completeQuizSession(result);
      trackFunnelEvent(
        "quiz_complete",
        activeQuiz.source === "assessment" ? "cat_assessment" : "exercise_quiz",
        {
          source: activeQuiz.source,
          category: activeQuiz.category,
          total_questions: activeQuestions.length,
          score: Math.round(result.score),
          elapsed_sec: elapsedSec,
        },
        { isAuthenticated: isAuthenticatedRef.current, isPro: isProRef.current },
      );
    } catch {
      submittingRef.current = false;
      allowExitNavigationRef.current = false;
      setSubmitting(false);
      setSubmitError("Gagal mengirim jawaban. Periksa koneksi internet Anda lalu coba kirim ulang.");
    }
  }, [activeQuiz, recordDwell, cpnsQuotaTrack, completeQuizSession]);

  const handleTimerExpire = useCallback(() => {
    void submitQuiz();
  }, [submitQuiz]);

  const jumpTo = useCallback(
    (nextIdx: number) => {
      if (submittingRef.current) return;
      if (nextIdx < 0 || nextIdx >= questionsRef.current.length) return;
      recordDwell(currentIndexRef.current);
      const switchedAt = lastSwitchRef.current;
      currentIndexRef.current = nextIdx;
      setCurrentIndex(nextIdx);
      setPaceAnchor({
        baseSec: durationsRef.current[nextIdx] || 0,
        switchedAtMs: switchedAt,
      });
      setLiveAnnouncement(`Soal ${nextIdx + 1} dari ${questionsRef.current.length}`);
      readingScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
      if (typeof window !== "undefined") {
        window.requestAnimationFrame(() => {
          try {
            questionHeadingRef.current?.focus({ preventScroll: true });
          } catch {
            questionHeadingRef.current?.focus();
          }
        });
      }
    },
    [recordDwell],
  );

  const handleMapJump = useCallback(
    (idx: number) => {
      jumpTo(idx);
      if (!isDesktop) {
        setDrawerOpen(false);
      }
    },
    [jumpTo, isDesktop],
  );

  const handleOpenSubmitModal = useCallback(() => {
    if (submittingRef.current) return;
    setConfirmSubmit(true);
  }, []);

  const handleCloseMobileDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const toggleEliminate = useCallback((questionId: string, optionId: string) => {
    if (submittingRef.current) return;
    if (revealedIndicesRef.current.includes(currentIndexRef.current)) return;
    setEliminatedMap((prev) => {
      const curr = prev[questionId] ?? [];
      const exists = curr.includes(optionId);
      return {
        ...prev,
        [questionId]: exists ? curr.filter((id) => id !== optionId) : [...curr, optionId],
      };
    });
  }, []);

  const selectOption = useCallback(
    (optionId: string) => {
      if (submittingRef.current) return;
      const idx = currentIndexRef.current;
      if (revealedIndicesRef.current.includes(idx)) return;
      const activeQuestions = questionsRef.current;
      const q = activeQuestions[idx];
      if (q) {
        setEliminatedMap((prev) => {
          const curr = prev[q.id];
          if (!curr || !curr.includes(optionId)) return prev;
          return { ...prev, [q.id]: curr.filter((id) => id !== optionId) };
        });
      }
      const prevAnswer = userAnswersRef.current[idx] ?? null;
      if (firstAnswersRef.current[idx] == null) {
        firstAnswersRef.current[idx] = optionId;
      } else if (prevAnswer !== null && prevAnswer !== optionId) {
        answerSwitchCountsRef.current[idx] = (answerSwitchCountsRef.current[idx] || 0) + 1;
      }
      const next = [...userAnswersRef.current];
      next[idx] = optionId;
      userAnswersRef.current = next;
      setUserAnswers(next);

      if (canUseStudyFeedbackRef.current && studyFeedbackOnRef.current) {
        if (!revealedIndicesRef.current.includes(idx)) {
          const nextRevealed = [...revealedIndicesRef.current, idx];
          revealedIndicesRef.current = nextRevealed;
          setRevealedIndices(nextRevealed);
        }
      }

      if (activeQuiz?.weekendEventId && activeQuestions.length > 0) {
        void saveWeekendAnswers(
          activeQuiz.weekendEventId,
          rankedSelections(activeQuestions, next),
          false,
        );
      }
    },
    [activeQuiz?.weekendEventId],
  );

  const clearCurrentAnswer = useCallback(() => {
    if (submittingRef.current) return;
    const idx = currentIndexRef.current;
    if (revealedIndicesRef.current.includes(idx)) return;
    if (userAnswersRef.current[idx] == null) return;
    const next = [...userAnswersRef.current];
    next[idx] = null;
    userAnswersRef.current = next;
    firstAnswersRef.current[idx] = null;
    answerSwitchCountsRef.current[idx] = 0;
    setUserAnswers(next);
    if (activeQuiz?.weekendEventId && questionsRef.current.length > 0) {
      void saveWeekendAnswers(
        activeQuiz.weekendEventId,
        rankedSelections(questionsRef.current, next),
        false,
      );
    }
  }, [activeQuiz?.weekendEventId]);

  const toggleFlag = useCallback(() => {
    if (submittingRef.current) return;
    const idx = currentIndexRef.current;
    setFlaggedIndices((prev) =>
      prev.includes(idx) ? prev.filter((x) => x !== idx) : [...prev, idx],
    );
  }, []);

  const toggleStudyFeedback = useCallback(() => {
    if (submittingRef.current || !canUseStudyFeedbackRef.current) return;
    setStudyFeedbackOn((prev) => {
      const next = !prev;
      studyFeedbackOnRef.current = next;
      if (next) {
        const idx = currentIndexRef.current;
        if (userAnswersRef.current[idx] && !revealedIndicesRef.current.includes(idx)) {
          const nextRevealed = [...revealedIndicesRef.current, idx];
          revealedIndicesRef.current = nextRevealed;
          setRevealedIndices(nextRevealed);
        }
      }
      return next;
    });
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (submittingRef.current) return;
      if (e.repeat) return;
      if (loading || !questions.length) return;
      if (briefingPending) {
        if (e.key === "Escape") {
          e.preventDefault();
          dismissUnstartedQuizSession();
        }
        return;
      }
      if (reportingQuestion) return;
      if (confirmExit || confirmSubmit || showShortcuts) {
        if (e.key === "Escape") {
          if (confirmSubmit && submittingRef.current) return;
          setConfirmExit(false);
          setConfirmSubmit(false);
          setShowShortcuts(false);
        }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;

      if (e.key === "Escape") {
        e.preventDefault();
        if (mobileToolsOpen) {
          setMobileToolsOpen(false);
          return;
        }
        if (scratchpadOpen) {
          setScratchpadOpen(false);
          return;
        }
        if (drawerOpen && !isDesktop) {
          setDrawerOpen(false);
          return;
        }
        setConfirmExit(true);
        return;
      }

      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.isContentEditable || ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName))
      ) {
        return;
      }

      if (e.key === "Enter") {
        if (
          target &&
          (target.closest(
            "button, a, input, textarea, select, [role='button'], [role='menuitem'], [role='menuitemcheckbox']",
          ) ||
            target.isContentEditable)
        ) {
          return;
        }
        e.preventDefault();
        if (currentIndex < questions.length - 1) {
          jumpTo(currentIndex + 1);
        } else {
          handleOpenSubmitModal();
        }
        return;
      }

      const key = e.key.toUpperCase();
      if (e.key === "?") {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
        return;
      }
      if (key === "F") {
        e.preventDefault();
        setDrawerOpen((prev) => !prev);
        return;
      }
      if (key === "N") {
        e.preventDefault();
        setScratchpadOpen((prev) => !prev);
        return;
      }
      if (key === "R") {
        e.preventDefault();
        toggleFlag();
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
      } else if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        if (target?.closest('.q-visual-scroll[tabindex="0"]')) return;
        jumpTo(e.key === "ArrowRight" ? currentIndex + 1 : currentIndex - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [
    loading,
    briefingPending,
    questions,
    currentIndex,
    confirmExit,
    confirmSubmit,
    showShortcuts,
    reportingQuestion,
    mobileToolsOpen,
    scratchpadOpen,
    drawerOpen,
    isDesktop,
    dismissUnstartedQuizSession,
    toggleFlag,
    selectOption,
    jumpTo,
    handleOpenSubmitModal,
  ]);

  const resolvedSessionTitle = activeQuiz ? activeQuiz.title || activeQuiz.category : "";

  const examSections = useMemo(() => {
    const order: string[] = [];
    const labels: Record<string, string> = {};
    const groups: Record<string, number[]> = {};
    questions.forEach((q, idx) => {
      const meta = getRunnerSubtestMeta(q.type, resolvedSessionTitle);
      if (!meta) return;
      if (!groups[meta.key]) {
        groups[meta.key] = [];
        labels[meta.key] = meta.label;
        order.push(meta.key);
      }
      groups[meta.key].push(idx);
    });
    return order.map((key) => ({
      key,
      label: labels[key],
      indices: groups[key],
      answered: groups[key].filter((i) => Boolean(userAnswers[i])).length,
    }));
  }, [questions, userAnswers, resolvedSessionTitle]);

  const hasMultiSubtests = examSections.length >= 2;
  const isSkdSession = useMemo(() => {
    const skdKeys = new Set(questions.map((q) => getSkdSubtestKey(q.type)).filter(Boolean));
    return skdKeys.size >= 2;
  }, [questions]);

  const unansweredTkpCount = useMemo(() => {
    return questions.reduce((count, q, idx) => {
      const isTkp =
        getSkdSubtestKey(q.type) === "TKP" ||
        Boolean(q.scores && Object.keys(q.scores).length > 0);
      return isTkp && !userAnswers[idx] ? count + 1 : count;
    }, 0);
  }, [questions, userAnswers]);

  const flaggedSet = useMemo(() => new Set(flaggedIndices), [flaggedIndices]);

  const visibleMapIndices = useMemo(() => {
    const base =
      hasMultiSubtests && mapSubtestFilter !== "ALL"
        ? examSections.find((s) => s.key === mapSubtestFilter)?.indices ?? questions.map((_, i) => i)
        : questions.map((_, i) => i);
    if (mapStatusFilter === "UNANSWERED") return base.filter((idx) => !userAnswers[idx]);
    if (mapStatusFilter === "FLAGGED") return base.filter((idx) => flaggedSet.has(idx));
    return base;
  }, [hasMultiSubtests, mapSubtestFilter, examSections, questions, mapStatusFilter, userAnswers, flaggedSet]);

  const activeStemQuestion = questions[currentIndex];
  const parsedCurrentStem = useMemo(
    () => (activeStemQuestion ? parseQuestionStem(activeStemQuestion.question) : null),
    [activeStemQuestion],
  );
  const currentStemPhaseTone = useMemo(
    () =>
      activeStemQuestion
        ? resolveQuestionPhaseTone(
            activeStemQuestion,
            parsedCurrentStem?.primaryVisualKind,
          )
        : "c-sapphire",
    [activeStemQuestion, parsedCurrentStem],
  );

  if (!activeQuiz) return null;

  const sessionTitle = activeQuiz.title || activeQuiz.category;

  if (loading) {
    return (
      <SpatialPopupSheet
        ariaLabel={`Memuat ${sessionTitle}`}
        header={
          <>
            <div className="flex items-center gap-2 min-w-0">
              <span className="spatial-popup-btn px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0">
                {activeQuiz.source === "assessment" ? "Simulasi CAT" : "Latihan"}
              </span>
              <h2 className="text-sm font-bold text-[var(--text-primary)] truncate">
                {sessionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={dismissUnstartedQuizSession}
              aria-label="Batalkan sesi"
              className="spatial-popup-btn w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center">
          <p className="text-sm font-bold text-[var(--text-primary)]">
            Menyiapkan bank soal {sessionTitle}...
          </p>
          <p className="text-xs text-[var(--text-tertiary)] mt-1">
            Mengambil paket soal latihan...
          </p>
        </div>
      </SpatialPopupSheet>
    );
  }

  const currentQuestion = questions[currentIndex];
  if (!currentQuestion) {
    return (
      <SpatialPopupSheet
        ariaLabel={sessionTitle}
        header={
          <>
            <h2 className="text-sm font-bold text-[var(--text-primary)] truncate">
              {sessionTitle}
            </h2>
            <button
              type="button"
              onClick={dismissUnstartedQuizSession}
              aria-label="Tutup"
              className="spatial-popup-btn w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 flex flex-col items-center justify-center p-10 text-center gap-3">
          <p className="text-sm font-bold text-[var(--text-primary)]">
            Soal tidak dapat dimuat saat ini.
          </p>
          <p className="text-xs text-[var(--text-tertiary)] max-w-sm">
            Periksa koneksi internet Anda atau coba kembali membuka topik latihan lain.
          </p>
          <button
            type="button"
            onClick={dismissUnstartedQuizSession}
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
          >
            Kembali ke Workstation
          </button>
        </div>
      </SpatialPopupSheet>
    );
  }

  if (briefingPending) {
    const activeTrack: CpnsQuotaTrack = isKedinasanSessionConfig(activeQuiz)
      ? "umum"
      : (activeQuiz.cpnsQuotaTrack ?? cpnsQuotaTrack);
    const trackMeta = getCpnsTrackBriefingLabel(activeTrack);
    const totalMinutes = activeQuiz.timeLimit;
    const skdSections = (["TWK", "TIU", "TKP"] as const)
      .map((key) => {
        const indices: number[] = [];
        questions.forEach((q, idx) => {
          if (getSkdSubtestKey(q.type) === key) indices.push(idx);
        });
        if (indices.length === 0) return null;
        const firstNo = indices[0] + 1;
        const lastNo = indices[indices.length - 1] + 1;
        const suggestedMin =
          key === "TWK"
            ? Math.round(totalMinutes * 0.22)
            : key === "TIU"
              ? Math.round(totalMinutes * 0.33)
              : Math.max(1, totalMinutes - Math.round(totalMinutes * 0.22) - Math.round(totalMinutes * 0.33));
        return {
          key,
          count: indices.length,
          rangeLabel: firstNo === lastNo ? `No. ${firstNo}` : `No. ${firstNo}-${lastNo}`,
          scoring: key === "TKP" ? "Poin 1-5 · Kosong 0" : "Benar +5 · Salah/Kosong 0",
          pacing: `~${suggestedMin} mnt`,
        };
      })
      .filter((x): x is NonNullable<typeof x> => Boolean(x));

    return (
      <SpatialPopupSheet
        ariaLabel={`Briefing ${sessionTitle}`}
        header={
          <>
            <div className="flex items-center gap-2 min-w-0">
              <span className="spatial-popup-btn px-2.5 py-1 rounded-full text-[11px] font-bold shrink-0 whitespace-nowrap">
                Simulasi CAT
              </span>
              <h2 className="text-sm font-bold text-[var(--text-primary)] truncate">
                {sessionTitle}
              </h2>
            </div>
            <button
              type="button"
              onClick={dismissUnstartedQuizSession}
              aria-label="Batalkan sesi"
              className="spatial-popup-btn w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 min-h-0 slab-scroll flex justify-center p-4 sm:p-8">
          <div className="my-auto w-full max-w-2xl apple-sub-box p-4 sm:p-6 rounded-[20px] border border-[var(--glass-border)] space-y-5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-[var(--text-primary)]">
                  Tata Tertib &amp; Briefing Ujian CAT
                </h3>
                <p className="text-xs text-[var(--text-tertiary)] mt-1">
                  Timer {totalMinutes} menit belum berjalan dan baru dimulai saat Anda menekan Mulai Ujian CAT.
                </p>
              </div>
              <span className="px-3 py-1 rounded-full border border-[var(--glass-border)] text-xs font-bold amount text-[var(--text-primary)] whitespace-nowrap">
                {questions.length} Soal · {totalMinutes} Menit
              </span>
            </div>

            {skdSections.length > 0 && (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {skdSections.map((sec) => (
                  <div
                    key={sec.key}
                    className="rounded-2xl border border-[var(--glass-border)] bg-black/[0.02] dark:bg-white/[0.025] p-3.5 space-y-1"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-bold text-[var(--text-primary)]">
                        {sec.key} · {sec.count} Soal
                      </span>
                      <span className="text-[10px] font-semibold text-[var(--text-tertiary)] amount">
                        {sec.rangeLabel}
                      </span>
                    </div>
                    <p className="text-[11px] text-[var(--text-secondary)]">{sec.scoring}</p>
                    <p className="text-[10px] text-[var(--text-tertiary)]">
                      Saran ritme: {sec.pacing}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
              <div className="rounded-2xl border border-[var(--glass-border)] p-3.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Ambang Batas Aktif ({trackMeta.name})
                </div>
                <div className="font-bold text-[var(--text-primary)] amount">{trackMeta.rule}</div>
                <p className="text-[11px] text-[var(--text-tertiary)]">
                  Urutan tie-breaker nilai sama: TKP -&gt; TIU -&gt; TWK.
                </p>
              </div>
              <div className="rounded-2xl border border-[var(--glass-border)] p-3.5 space-y-1">
                <div className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
                  Aturan Pengerjaan CAT
                </div>
                <div className="font-semibold text-[var(--text-primary)]">
                  Tanpa nilai minus · TKP wajib diisi penuh
                </div>
                <p className="text-[11px] text-[var(--text-tertiary)]">
                  {activeQuiz.cpnsSensoryNetra
                    ? "Akomodasi disabilitas netra aktif (+30 menit). "
                    : ""}
                  Gunakan tombol Simpan &amp; Lanjutkan, Ragu, atau Peta Soal untuk lompat antar subtes.
                </p>
              </div>
            </div>

            <div className="flex items-center justify-end gap-2 flex-nowrap pt-1 border-t border-[var(--glass-border)]">
              <button
                type="button"
                onClick={dismissUnstartedQuizSession}
                className="inner-pseudo-glass px-4 py-2 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
              >
                Batal
              </button>
              <button
                type="button"
                data-testid="start-cat-exam-btn"
                onClick={handleStartFromBriefing}
                className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90"
              >
                Mulai Ujian CAT
              </button>
            </div>
          </div>
        </div>
      </SpatialPopupSheet>
    );
  }

  const currentAnswer = userAnswers[currentIndex] ?? null;
  const isFlagged = flaggedSet.has(currentIndex);
  const isCurrentLocked = revealedIndices.includes(currentIndex);
  const isBookmarked = Boolean(savedQuestionsMap[currentQuestion.id]?.isBookmarked);
  const answeredCount = userAnswers.filter(Boolean).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);
  const progressPct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;

  const stemFontClass =
    fontSize === "sm"
      ? "text-[14px] leading-[1.7]"
      : fontSize === "lg"
        ? "text-[19.5px] leading-[1.86]"
        : "text-[16px] leading-[1.78]";

  const optionFontClass =
    fontSize === "sm"
      ? "text-[13px] leading-relaxed"
      : fontSize === "lg"
        ? "text-[17.5px] leading-relaxed"
        : "text-[14.5px] leading-relaxed";

  const currentQuestionSubtest = getSkdSubtestKey(currentQuestion.type);
  const currentSubtestMeta = getRunnerSubtestMeta(currentQuestion.type, sessionTitle);
  const currentQuestionWeighted = Boolean(
    currentQuestion.scores && Object.keys(currentQuestion.scores).length > 0,
  );
  const showSkdFormatting =
    isSkdSession ||
    (activeQuiz.source === "assessment" &&
      (sessionTitle.toLowerCase().includes("skd") ||
        sessionTitle.toLowerCase().includes("twk") ||
        sessionTitle.toLowerCase().includes("tiu") ||
        sessionTitle.toLowerCase().includes("tkp")));

  const displayTopicLabel = showSkdFormatting
    ? getSkdTopicDisplayLabel(currentQuestion.type)
    : currentSubtestMeta
      ? currentSubtestMeta.topicDisplayLabel
      : currentQuestion.type;

  const isCatSimulationMode =
    activeQuiz.sessionMode === "simulation" || activeQuiz.source === "assessment";

  const runnerBadgeLabel =
    isCatSimulationMode && showSkdFormatting && currentQuestionSubtest
      ? currentQuestionSubtest
      : displayTopicLabel;

  const hasQuestionVisual = Boolean(
    currentQuestion.imageUrl ||
      currentQuestion.visual ||
      currentQuestion.matrixData ||
      currentQuestion.digitSymbolData,
  );
  const useCompactVisualOptionGrid =
    hasQuestionVisual &&
    currentQuestion.options.length >= 4 &&
    currentQuestion.options.length <= 5 &&
    currentQuestion.options.every((opt) => opt.text.trim().length <= 18);

  const targetSecPerQuestion =
    activeQuiz.timeLimit > 0 && questions.length > 0
      ? Math.max(15, Math.round((activeQuiz.timeLimit * 60) / questions.length))
      : 0;

  const isStructuredVisualStem =
    parsedCurrentStem?.primaryVisualKind === "table" ||
    parsedCurrentStem?.primaryVisualKind === "route-graph";

  const isLongPassage =
    !currentQuestion.visual &&
    !currentQuestion.imageUrl &&
    (currentQuestion.question.trim().length >= 340 || isStructuredVisualStem);

  const showInstantDiscussion =
    canUseStudyFeedback && Boolean(currentAnswer) && (studyFeedbackOn || isCurrentLocked);

  const bestScoreForCurrent = currentQuestionWeighted
    ? Math.max(0, ...Object.values(currentQuestion.scores ?? {}).map((v) => Number(v) || 0))
    : 0;

  const eliminatedForCurrent = eliminatedMap[currentQuestion.id] ?? [];
  const hasSecondaryActive = scratchpadOpen || studyFeedbackOn || isBookmarked;
  const isWeekendSession = Boolean(activeQuiz.weekendEventId);

  const overlays = (
    <>
      {submitting && !confirmSubmit && (
        <div
          className="fixed inset-0 z-[75] flex items-center justify-center bg-black/65 backdrop-blur-sm p-4"
          role="status"
          aria-live="assertive"
          aria-busy="true"
        >
          <div className="dynamic-island-shell relative max-w-[360px] w-full p-5 text-center space-y-2">
            <div className="dynamic-island-specular-rim" />
            <p className="text-sm font-bold text-[var(--text-primary)]">Mengirim...</p>
            <p className="text-xs text-[var(--text-tertiary)]">
              {isWeekendSession
                ? "Menyimpan jawaban Tryout Akhir Pekan ke server..."
                : "Sedang menghitung skor dan menyimpan hasil sesi Anda..."}
            </p>
          </div>
        </div>
      )}

      {confirmSubmit && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={handleCloseConfirmSubmit}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-confirm-submit-title"
        >
          <div
            ref={confirmSubmitRef}
            tabIndex={-1}
            className="dynamic-island-shell relative max-w-[440px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div>
              <h4 id="quiz-confirm-submit-title" className="text-sm font-bold text-[var(--text-primary)]">
                Kumpulkan Sesi Sekarang?
              </h4>
              <p className="text-xs text-[var(--text-tertiary)] mt-1">
                Periksa ringkasan jawaban sebelum skor dihitung.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="apple-sub-box px-2.5 py-2">
                <div className="text-base font-bold amount text-[var(--text-primary)]">
                  {answeredCount}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Terjawab</div>
              </div>
              <div className="apple-sub-box px-2.5 py-2">
                <div className="text-base font-bold amount text-amber-700 dark:text-amber-300">
                  {flaggedIndices.length}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Ragu-ragu</div>
              </div>
              <div className="apple-sub-box px-2.5 py-2">
                <div className="text-base font-bold amount text-[var(--text-tertiary)]">
                  {unansweredCount}
                </div>
                <div className="text-[10px] text-[var(--text-tertiary)]">Kosong</div>
              </div>
            </div>

            {hasMultiSubtests && (
              <div
                className={cn(
                  "grid gap-1.5",
                  examSections.length >= 4 ? "grid-cols-2 sm:grid-cols-4" : "grid-cols-3",
                )}
              >
                {examSections.map((sec) => (
                  <div
                    key={sec.key}
                    className="apple-sub-box px-2.5 py-1.5 flex items-center justify-between gap-1"
                  >
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] truncate">
                      {sec.label}
                    </span>
                    <span className="text-[11px] font-bold amount text-[var(--text-primary)] shrink-0">
                      {sec.answered}/{sec.indices.length}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {unansweredTkpCount > 0 && (
              <div className="rounded-xl border border-amber-500/40 bg-amber-500/10 px-3 py-2.5 flex items-start gap-2 text-xs text-amber-700 dark:text-amber-300">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>
                  Masih ada <strong>{unansweredTkpCount} soal TKP</strong> yang belum dijawab. Pada
                  TKP, setiap jawaban tetap bernilai 1 sampai 5 poin, sedangkan jawaban kosong
                  bernilai 0.
                </span>
              </div>
            )}

            {submitError && (
              <div
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 px-3 py-2.5 flex items-start gap-2 text-xs text-red-600 dark:text-red-300"
              >
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{submitError}</span>
              </div>
            )}

            <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                disabled={submitting}
                onClick={handleCloseConfirmSubmit}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 disabled:opacity-40"
              >
                Periksa Lagi
              </button>
              <button
                type="button"
                disabled={submitting}
                onClick={() => void submitQuiz()}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90 disabled:opacity-50"
              >
                {submitting
                  ? "Mengirim..."
                  : submitError
                    ? "Coba Kirim Ulang"
                    : isWeekendSession
                      ? "Kirim ke Server"
                      : "Ya, Nilai Sekarang"}
              </button>
            </div>
          </div>
        </div>
      )}

      {confirmExit && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setConfirmExit(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-confirm-exit-title"
        >
          <div
            ref={confirmExitRef}
            tabIndex={-1}
            className="dynamic-island-shell relative max-w-[460px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div>
              <h4 id="quiz-confirm-exit-title" className="text-sm font-bold text-[var(--text-primary)]">
                {isWeekendSession
                  ? "Keluar sementara dari Tryout Akhir Pekan?"
                  : "Keluar dari sesi ujian?"}
              </h4>
              <p className="text-xs text-[var(--text-tertiary)] leading-relaxed mt-1">
                {isWeekendSession
                  ? "Timer Tryout Akhir Pekan berjalan mengikuti jadwal server dan tidak pernah dijeda. Jawaban Anda tetap tersimpan dan bisa dilanjutkan sebelum batas waktu berakhir."
                  : "Simpan draf untuk lanjut nanti, atau hapus sesi untuk mengulang dari awal."}
              </p>
            </div>
            {isWeekendSession ? (
              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => {
                    setConfirmExit(false);
                    setConfirmSubmit(true);
                  }}
                  className="px-3 py-1.5 rounded-full border border-[var(--glass-border)] text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0 hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                >
                  Kumpulkan Sekarang
                </button>
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap">
                  <button
                    type="button"
                    onClick={() => setConfirmExit(false)}
                    className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
                  >
                    Lanjutkan
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSaveAndPauseExit}
                    className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                  >
                    Keluar Sementara
                  </button>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between gap-2 flex-nowrap pt-0.5">
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleConfirmDiscardSession}
                  className="px-3 py-1.5 rounded-full border border-red-500/30 bg-red-500/10 text-red-600 dark:text-red-400 text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-red-500/15 transition-colors"
                >
                  Hapus Sesi
                </button>
                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0 flex-nowrap">
                  <button
                    type="button"
                    onClick={() => setConfirmExit(false)}
                    className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
                  >
                    Lanjutkan
                  </button>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={handleSaveAndPauseExit}
                    className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                  >
                    Simpan Draf
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {showShortcuts && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setShowShortcuts(false)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-shortcuts-title"
        >
          <div
            ref={shortcutsRef}
            tabIndex={-1}
            className="dynamic-island-shell relative max-w-[420px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div className="flex items-center justify-between gap-2">
              <h4 id="quiz-shortcuts-title" className="text-sm font-bold text-[var(--text-primary)] inline-flex items-center gap-1.5">
                <Keyboard className="w-4 h-4" />
                <span>Pintasan Keyboard CAT</span>
              </h4>
              <button
                type="button"
                onClick={() => setShowShortcuts(false)}
                aria-label="Tutup pintasan keyboard"
                className="inner-pseudo-glass w-7 h-7 rounded-full flex items-center justify-center shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {[
                ["A - E / 1 - 5", "Pilih jawaban"],
                ["Enter", "Simpan & lanjutkan"],
                ["← / →", "Soal sebelum / lanjut"],
                ["R", "Tandai ragu-ragu"],
                ["F", "Buka / tutup peta soal"],
                ["N", "Buka / tutup coretan"],
                ["?", "Tampilkan pintasan"],
                ["Esc", "Tutup panel / keluar"],
              ].map(([keys, desc]) => (
                <div
                  key={keys}
                  className="apple-sub-box px-2.5 py-2 flex items-center justify-between gap-2"
                >
                  <span className="text-[11px] text-[var(--text-secondary)] truncate">{desc}</span>
                  <kbd className="px-1.5 py-0.5 rounded-md border border-[var(--glass-border)] text-[10px] font-bold text-[var(--text-primary)] whitespace-nowrap shrink-0">
                    {keys}
                  </kbd>
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={() => setShowShortcuts(false)}
                className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}

      <QuestionReportModal
        question={reportingQuestion}
        eventId={activeQuiz.weekendEventId ?? null}
        onClose={() => setReportingQuestion(null)}
      />
    </>
  );

  return (
    <SpatialPopupSheet
      ariaLabel={sessionTitle}
      progressPct={progressPct}
      overlayChildren={overlays}
      header={
        <>
          <div className="flex items-center gap-2 min-w-0 flex-1">
            <span className="spatial-popup-btn min-h-[36px] sm:min-h-0 px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold amount shrink-0 whitespace-nowrap inline-flex items-center gap-1">
              <span className="hidden sm:inline">Soal </span>
              <span>
                {currentIndex + 1}/{questions.length}
              </span>
            </span>
            <div className="hidden sm:flex min-w-0 items-center gap-2">
              <h2 className="text-sm sm:text-[15px] font-bold text-[var(--text-primary)] truncate">
                {sessionTitle}
              </h2>
              <span className="hidden xl:inline text-xs font-medium text-[var(--text-tertiary)] shrink-0">
                · {activeQuiz.source === "assessment" ? "Simulasi CAT CBT" : "Mode Latihan"}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <QuizCountdownBadge
              deadlineMs={deadlineMs}
              initialSeconds={initialTimerSeconds}
              active={!loading && !briefingPending && !submitting}
              showBadge={activeQuiz.timeLimit > 0 || Boolean(activeQuiz.weekendDeadline)}
              secondsLeftRef={secondsLeftRef}
              onExpire={handleTimerExpire}
              onUnderFiveMinChange={setUnderFiveMinutes}
            />

            {/* Desktop secondary controls (>= sm); on < sm these collapse into MoreHorizontal menu */}
            {canUseStudyFeedback && (
              <button
                type="button"
                disabled={submitting}
                onClick={toggleStudyFeedback}
                aria-pressed={studyFeedbackOn}
                title="Pembahasan Langsung: tampilkan kunci dan penjelasan setelah memilih jawaban"
                className={cn(
                  "spatial-popup-btn hidden sm:flex w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold items-center justify-center gap-1",
                  studyFeedbackOn
                    ? "border-emerald-500/50 text-emerald-600 dark:text-emerald-300"
                    : "text-[var(--text-secondary)]",
                )}
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  {studyFeedbackOn ? "Pembahasan: Aktif" : "Pembahasan Langsung"}
                </span>
              </button>
            )}

            <button
              type="button"
              disabled={submitting}
              onClick={() => setScratchpadOpen((prev) => !prev)}
              aria-expanded={scratchpadOpen}
              title="Buka/tutup catatan coretan (Pintasan: N)"
              aria-label="Catatan coretan"
              className={cn(
                "spatial-popup-btn hidden sm:flex w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold items-center justify-center gap-1",
                scratchpadOpen
                  ? "border-blue-500/50 text-blue-600 dark:text-blue-300"
                  : "text-[var(--text-secondary)]",
              )}
            >
              <PencilLine className="w-3.5 h-3.5" />
              <span className="hidden lg:inline">Coretan</span>
            </button>

            <button
              type="button"
              onClick={cycleFontSize}
              title="Ubah ukuran teks soal"
              aria-label={`Ukuran teks ${fontSize.toUpperCase()}`}
              className="spatial-popup-btn hidden sm:flex sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold items-center justify-center gap-1"
            >
              <Type className="w-3.5 h-3.5" />
              <span className="uppercase">{fontSize}</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => toggleBookmark(currentQuestion)}
              aria-pressed={isBookmarked}
              title={isBookmarked ? "Hapus dari tersimpan" : "Simpan soal"}
              aria-label={isBookmarked ? "Hapus dari tersimpan" : "Simpan soal"}
              className={cn(
                "spatial-popup-btn hidden sm:flex w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold items-center justify-center gap-1",
                !isBookmarked && "text-[var(--text-secondary)]",
              )}
            >
              <Bookmark className={cn("w-3.5 h-3.5", isBookmarked && "fill-current")} />
              <span className="hidden md:inline">{isBookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={toggleFlag}
              aria-pressed={isFlagged}
              title="Tandai ragu-ragu (Pintasan: R)"
              aria-label="Tandai ragu-ragu"
              className={cn(
                "spatial-popup-btn w-9 h-9 sm:w-8 sm:h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1",
                isFlagged
                  ? "border-amber-500/50 text-amber-500 dark:text-amber-300"
                  : "text-[var(--text-secondary)]",
              )}
            >
              <Flag className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Ragu</span>
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Tutup Panel Peta" : "Buka Peta Soal"}
              title={drawerOpen ? "Tutup Panel Peta (Pintasan: F)" : "Buka Peta Soal (Pintasan: F)"}
              className="spatial-popup-btn w-9 h-9 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              {drawerOpen ? (
                <PanelRightClose className="w-3.5 h-3.5" />
              ) : (
                <PanelRightOpen className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{drawerOpen ? "Tutup Panel" : "Buka Peta"}</span>
            </button>

            {/* Mobile overflow menu (< sm) */}
            <div ref={mobileToolsRef} className="relative sm:hidden">
              <button
                type="button"
                disabled={submitting}
                onClick={() => setMobileToolsOpen((prev) => !prev)}
                aria-expanded={mobileToolsOpen}
                aria-haspopup="menu"
                aria-label="Alat tambahan"
                className="spatial-popup-btn w-9 h-9 rounded-full flex items-center justify-center relative text-[var(--text-secondary)]"
              >
                <MoreHorizontal className="w-4 h-4" />
                {hasSecondaryActive && (
                  <span
                    aria-hidden="true"
                    className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-[var(--accent)]"
                  />
                )}
              </button>

              {mobileToolsOpen && (
                <div
                  role="menu"
                  aria-label="Alat tambahan sesi"
                  className="absolute right-0 top-full mt-2 w-56 rounded-2xl bg-[var(--bg-card)] border border-[var(--glass-border)] shadow-2xl p-1.5 z-40 space-y-1"
                >
                  {canUseStudyFeedback && (
                    <button
                      type="button"
                      role="menuitemcheckbox"
                      aria-checked={studyFeedbackOn}
                      onClick={() => {
                        toggleStudyFeedback();
                        setMobileToolsOpen(false);
                      }}
                      className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                    >
                      <span className="inline-flex items-center gap-2">
                        <BookOpenCheck className="w-3.5 h-3.5" />
                        <span>Pembahasan Langsung</span>
                      </span>
                      <span
                        className={cn(
                          "text-[10px] font-bold",
                          studyFeedbackOn
                            ? "text-emerald-600 dark:text-emerald-300"
                            : "text-[var(--text-tertiary)]",
                        )}
                      >
                        {studyFeedbackOn ? "Aktif" : "Mati"}
                      </span>
                    </button>
                  )}

                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={scratchpadOpen}
                    onClick={() => {
                      setScratchpadOpen((prev) => !prev);
                      setMobileToolsOpen(false);
                    }}
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <PencilLine className="w-3.5 h-3.5" />
                      <span>Coretan</span>
                    </span>
                    <span className="text-[10px] text-[var(--text-tertiary)]">
                      {scratchpadOpen ? "Buka" : "Tutup"}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitem"
                    onClick={cycleFontSize}
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Type className="w-3.5 h-3.5" />
                      <span>Ukuran Teks</span>
                    </span>
                    <span className="text-[10px] font-bold uppercase text-[var(--text-tertiary)]">
                      {fontSize}
                    </span>
                  </button>

                  <button
                    type="button"
                    role="menuitemcheckbox"
                    aria-checked={isBookmarked}
                    onClick={() => {
                      toggleBookmark(currentQuestion);
                      setMobileToolsOpen(false);
                    }}
                    className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-semibold flex items-center justify-between gap-2 text-[var(--text-primary)] hover:bg-black/[0.04] dark:hover:bg-white/[0.06]"
                  >
                    <span className="inline-flex items-center gap-2">
                      <Bookmark className={cn("w-3.5 h-3.5", isBookmarked && "fill-current")} />
                      <span>{isBookmarked ? "Soal Tersimpan" : "Simpan Soal"}</span>
                    </span>
                  </button>

                  <div className="pt-1 mt-1 border-t border-[var(--glass-border)]">
                    <button
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setMobileToolsOpen(false);
                        handleOpenSubmitModal();
                      }}
                      className="w-full min-h-[40px] px-3 py-2 rounded-xl text-xs font-bold flex items-center gap-2 bg-[var(--accent)] text-[var(--accent-ink)]"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      <span>Selesai &amp; Nilai</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setShowShortcuts(true)}
              aria-label="Pintasan keyboard CAT"
              title="Pintasan keyboard CAT (?)"
              className="spatial-popup-btn hidden sm:flex w-8 h-8 rounded-full items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
            >
              <Keyboard className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              disabled={submitting}
              onClick={() => {
                if (submittingRef.current) return;
                setConfirmExit(true);
              }}
              aria-label="Keluar Sesi"
              title="Keluar Sesi (Esc)"
              className="spatial-popup-btn w-9 h-9 sm:w-8 sm:h-8 rounded-full flex items-center justify-center disabled:opacity-40"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      }
    >
      {/* Screen-reader live region for question navigation announcements */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>

      {/* Recessed Split Body inside the Wide Pop-up */}
      <div className="relative flex-1 min-h-0 flex overflow-hidden">
        {/* Left / Main Spacious Exam Canvas */}
        <section className="flex-1 min-w-0 flex flex-col overflow-hidden">
          <div
            ref={readingScrollRef}
            className="flex-1 min-h-0 slab-scroll scroll-gpu-layer px-4 sm:px-8 lg:px-10 py-5 sm:py-6 lg:py-8"
          >
            <div
              className={cn(
                "mx-auto space-y-5 transition-[max-width] duration-200",
                isLongPassage
                  ? drawerOpen
                    ? "max-w-5xl"
                    : "max-w-6xl"
                  : drawerOpen
                    ? "max-w-4xl"
                    : "max-w-5xl",
              )}
            >
              <h3 ref={questionHeadingRef} tabIndex={-1} className="sr-only focus:outline-none">
                Soal {currentIndex + 1} dari {questions.length}: {runnerBadgeLabel}
              </h3>

              {submitError && !confirmSubmit && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-500/45 bg-red-500/12 px-3.5 py-2.5 flex items-center justify-between gap-3 flex-wrap sm:flex-nowrap text-xs text-red-600 dark:text-red-300"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <AlertTriangle className="w-4 h-4 shrink-0" />
                    <span className="font-medium">{submitError}</span>
                  </div>
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={() => void submitQuiz()}
                    className="px-3 py-1 rounded-full bg-red-500 text-white text-[11px] font-bold whitespace-nowrap shrink-0 hover:opacity-90 disabled:opacity-50"
                  >
                    {submitting ? "Mengirim..." : "Kirim Ulang"}
                  </button>
                </div>
              )}

              {activeQuiz.timeLimit >= 10 && underFiveMinutes && (
                <div
                  role="alert"
                  className="rounded-2xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 flex items-center justify-between gap-3 flex-nowrap text-xs text-red-600 dark:text-red-300"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <AlertTriangle className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate font-medium">
                      {unansweredTkpCount > 0
                        ? `Sisa waktu di bawah 5 menit · Masih ada ${unansweredTkpCount} soal TKP kosong (kosong = 0 poin).`
                        : unansweredCount > 0
                          ? `Sisa waktu di bawah 5 menit · Masih ada ${unansweredCount} soal belum dijawab.`
                          : "Sisa waktu di bawah 5 menit · Seluruh soal sudah terjawab."}
                    </span>
                  </div>
                  {(unansweredTkpCount > 0 || unansweredCount > 0) && (
                    <button
                      type="button"
                      onClick={() => {
                        const nextBlankIdx =
                          unansweredTkpCount > 0
                            ? questions.findIndex(
                                (q, idx) =>
                                  !userAnswers[idx] &&
                                  (getSkdSubtestKey(q.type) === "TKP" ||
                                    Boolean(q.scores && Object.keys(q.scores).length > 0)),
                              )
                            : userAnswers.findIndex((a) => !a);
                        if (nextBlankIdx >= 0) jumpTo(nextBlankIdx);
                      }}
                      className="px-2.5 py-1 rounded-full bg-red-500 text-white text-[11px] font-bold whitespace-nowrap shrink-0 hover:opacity-90"
                    >
                      {unansweredTkpCount > 0 ? "Isi TKP Kosong" : "Ke Soal Kosong"}
                    </button>
                  )}
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-1.5 sm:gap-2">
                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  <span className="px-2.5 sm:px-3 py-0.5 sm:py-1 rounded-full apple-sub-box text-[11px] sm:text-xs font-bold text-[var(--text-primary)] whitespace-nowrap">
                    {runnerBadgeLabel}
                  </span>
                  {showSkdFormatting && currentQuestionSubtest && (
                    <span className="px-2 sm:px-2.5 py-0.5 rounded-full border border-[var(--glass-border)] text-[10.5px] sm:text-[11px] font-semibold text-[var(--text-secondary)] whitespace-nowrap">
                      {currentQuestionSubtest === "TKP" || currentQuestionWeighted
                        ? "Skala 1-5 · Kosong 0"
                        : "Benar +5 · Salah 0"}
                    </span>
                  )}
                  {isFlagged && (
                    <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-500 dark:text-amber-300 text-[10.5px] sm:text-[11px] font-semibold whitespace-nowrap">
                      <span className="sm:hidden">Ragu</span>
                      <span className="hidden sm:inline">Ditandai Ragu-ragu</span>
                    </span>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
                  {activeQuiz.source === "assessment" && (
                    <span className="inline-flex items-center gap-1.5 px-2 sm:px-2.5 py-0.5 rounded-full apple-sub-box text-[10.5px] sm:text-[11px] font-semibold amount text-[var(--text-secondary)] whitespace-nowrap">
                      <span className="inline-flex items-center gap-1">
                        <span>Dijawab</span>{" "}
                        <strong className="text-[var(--text-primary)]">
                          {answeredCount}/{questions.length}
                        </strong>
                      </span>
                      <span className="opacity-40">·</span>
                      <span className="inline-flex items-center gap-1">
                        <span>Kosong</span>{" "}
                        <strong className="text-[var(--text-primary)]">{unansweredCount}</strong>
                      </span>
                    </span>
                  )}
                  {activeQuiz.challengeMeta && (
                    <span className="px-2 sm:px-2.5 py-0.5 rounded-full bg-[var(--accent)]/12 border border-[var(--glass-border)] text-[10.5px] sm:text-[11px] font-bold text-[var(--text-primary)] whitespace-nowrap">
                      Target {activeQuiz.challengeMeta.challengerName}:{" "}
                      {activeQuiz.challengeMeta.targetScorePct}%
                    </span>
                  )}
                  <QuestionPacePill
                    questionKey={currentIndex}
                    baseDurationSec={paceAnchor.baseSec}
                    switchedAtMs={paceAnchor.switchedAtMs}
                    targetSecPerQuestion={targetSecPerQuestion}
                    active={!loading && !briefingPending && !submitting}
                  />
                </div>
              </div>

              {scratchpadOpen && (
                <div className="apple-sub-box p-3.5 rounded-2xl space-y-2 border border-[var(--glass-border)]">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)] inline-flex items-center gap-1.5">
                      <PencilLine className="w-3.5 h-3.5" />
                      <span>Kertas Buram / Corat-Coret Sesi Ini</span>
                    </span>
                    <div className="flex items-center gap-2">
                      {scratchpadText.length > 0 && (
                        <button
                          type="button"
                          onClick={() => setScratchpadText("")}
                          className="text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1"
                        >
                          <Eraser className="w-3 h-3" />
                          <span>Bersihkan</span>
                        </button>
                      )}
                      <button
                        type="button"
                        onClick={() => setScratchpadOpen(false)}
                        className="text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
                      >
                        Tutup
                      </button>
                    </div>
                  </div>
                  <textarea
                    value={scratchpadText}
                    onChange={(e) => setScratchpadText(e.target.value)}
                    rows={3}
                    placeholder="Tulis persamaan, eliminasi urutan, atau catatan hitungan cepat di sini..."
                    className="w-full rounded-xl bg-black/[0.03] dark:bg-white/[0.04] border border-[var(--glass-border)] px-3 py-2 text-xs font-mono text-[var(--text-primary)] placeholder:text-[var(--text-tertiary)] focus:outline-none resize-y"
                  />
                </div>
              )}

              <QuestionVisual
                question={currentQuestion}
                theme={theme}
                selected={currentAnswer}
                onSelect={isCurrentLocked || submitting ? undefined : selectOption}
              />

              <div
                className={cn(
                  isLongPassage
                    ? "grid grid-cols-1 lg:grid-cols-[minmax(0,1.08fr)_minmax(0,0.92fr)] gap-5 lg:gap-7 items-start"
                    : "space-y-5",
                )}
              >
                <div
                  className={cn(
                    "font-medium text-[var(--text-primary)]",
                    stemFontClass,
                    isLongPassage &&
                      "apple-sub-box p-5 rounded-2xl border border-[var(--glass-border)] lg:sticky lg:top-0",
                  )}
                >
                  <QuestionStructuredStem question={currentQuestion} />
                </div>

                <div
                  role="radiogroup"
                  aria-label={`Pilihan jawaban soal ${currentIndex + 1}`}
                  data-phase-tone={currentStemPhaseTone}
                  className={cn(
                    useCompactVisualOptionGrid
                      ? "grid grid-cols-5 gap-1.5 sm:gap-2.5 pt-1"
                      : "space-y-2.5 pt-1",
                  )}
                >
                  {currentQuestion.options.map((opt, idx) => {
                    const selected = currentAnswer === opt.id;
                    const eliminated = !selected && eliminatedForCurrent.includes(opt.id);
                    const isBestWeighted =
                      currentQuestionWeighted &&
                      Number(currentQuestion.scores?.[opt.id.toLowerCase()] ?? 0) ===
                        bestScoreForCurrent;
                    const isCorrectOption = currentQuestionWeighted
                      ? isBestWeighted
                      : areAnswersEqual(opt.id, currentQuestion.correct);
                    const feedbackTone = showInstantDiscussion
                      ? isCorrectOption
                        ? "border-emerald-500/60 bg-emerald-500/12 text-[var(--text-primary)]"
                        : selected
                          ? "border-red-500/55 bg-red-500/12 text-[var(--text-primary)]"
                          : "spatial-popup-opt text-[var(--text-primary)] opacity-75"
                      : selected
                        ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent shadow-md"
                        : "spatial-popup-opt text-[var(--text-primary)]";

                    if (useCompactVisualOptionGrid) {
                      return (
                        <div
                          key={opt.id}
                          onContextMenu={(e) => {
                            e.preventDefault();
                            if (!selected && !isCurrentLocked && !submitting) {
                              toggleEliminate(currentQuestion.id, opt.id);
                            }
                          }}
                          className={cn(
                            "relative rounded-xl sm:rounded-2xl flex flex-col border transition-all min-w-0",
                            feedbackTone,
                            eliminated && "opacity-45",
                          )}
                        >
                          <button
                            type="button"
                            role="radio"
                            aria-checked={selected}
                            disabled={isCurrentLocked || submitting}
                            onClick={() => selectOption(opt.id)}
                            className={cn(
                              "flex-1 min-w-0 px-1.5 py-2.5 sm:px-2.5 sm:py-3 flex flex-col items-center justify-center gap-1.5 text-center",
                              isCurrentLocked || submitting ? "cursor-default" : "cursor-pointer",
                            )}
                          >
                            <span
                              className={cn(
                                "w-6 h-6 sm:w-7 sm:h-7 rounded-lg sm:rounded-xl text-[11px] sm:text-xs font-bold flex items-center justify-center shrink-0",
                                showInstantDiscussion && isCorrectOption
                                  ? "bg-emerald-500 text-white"
                                  : showInstantDiscussion && selected && !isCorrectOption
                                    ? "bg-red-500 text-white"
                                    : selected
                                      ? "bg-[var(--accent-ink)] text-[var(--accent)]"
                                      : "apple-sub-box text-[var(--text-secondary)]",
                              )}
                            >
                              {optionLabel(idx)}
                            </span>
                            <span
                              className={cn(
                                "text-[11px] sm:text-xs font-semibold leading-tight break-words w-full",
                                eliminated && "line-through",
                              )}
                            >
                              <RichMathText text={opt.text} allowRoutePills />
                            </span>
                            {selected && <Check className="w-3.5 h-3.5 shrink-0" />}
                          </button>

                          {!selected && !showInstantDiscussion && !isCurrentLocked && (
                            <button
                              type="button"
                              disabled={submitting}
                              onClick={() => toggleEliminate(currentQuestion.id, opt.id)}
                              title={
                                eliminated
                                  ? "Batalkan coretan opsi"
                                  : "Coret opsi pengalih (atau klik kanan)"
                              }
                              aria-label={
                                eliminated
                                  ? `Batalkan coretan opsi ${optionLabel(idx)}`
                                  : `Coret opsi ${optionLabel(idx)}`
                              }
                              aria-pressed={eliminated}
                              className="hidden sm:flex absolute top-1.5 right-1.5 w-5 h-5 rounded-md items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] hover:bg-black/10 dark:hover:bg-white/10 cursor-pointer"
                            >
                              <Strikethrough className="w-3 h-3" />
                            </button>
                          )}
                        </div>
                      );
                    }

                    return (
                      <div
                        key={opt.id}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          if (!selected && !isCurrentLocked && !submitting) {
                            toggleEliminate(currentQuestion.id, opt.id);
                          }
                        }}
                        className={cn(
                          "w-full rounded-2xl flex items-stretch border transition-all",
                          feedbackTone,
                          eliminated && "opacity-45",
                        )}
                      >
                        <button
                          type="button"
                          role="radio"
                          aria-checked={selected}
                          disabled={isCurrentLocked || submitting}
                          onClick={() => selectOption(opt.id)}
                          className={cn(
                            "flex-1 min-w-0 p-3.5 sm:p-4 text-left flex items-start justify-between gap-3",
                            isCurrentLocked || submitting ? "cursor-default" : "cursor-pointer",
                          )}
                        >
                          <div className="flex items-start gap-3.5 min-w-0">
                            <span
                              className={cn(
                                "w-7 h-7 rounded-xl text-xs font-bold flex items-center justify-center shrink-0 mt-0.5",
                                showInstantDiscussion && isCorrectOption
                                  ? "bg-emerald-500 text-white"
                                  : showInstantDiscussion && selected && !isCorrectOption
                                    ? "bg-red-500 text-white"
                                    : selected
                                      ? "bg-[var(--accent-ink)] text-[var(--accent)]"
                                      : "apple-sub-box text-[var(--text-secondary)]",
                              )}
                            >
                              {optionLabel(idx)}
                            </span>
                            <span
                              className={cn(
                                "pt-0.5",
                                optionFontClass,
                                eliminated && "line-through",
                              )}
                            >
                              <RichMathText text={opt.text} allowRoutePills />
                            </span>
                          </div>
                          {selected && <Check className="w-4 h-4 shrink-0 mt-1" />}
                        </button>

                        {!selected && !showInstantDiscussion && !isCurrentLocked && (
                          <button
                            type="button"
                            disabled={submitting}
                            onClick={() => toggleEliminate(currentQuestion.id, opt.id)}
                            title={
                              eliminated
                                ? "Batalkan coretan opsi"
                                : "Coret opsi pengalih (atau klik kanan)"
                            }
                            aria-label={
                              eliminated
                                ? `Batalkan coretan opsi ${optionLabel(idx)}`
                                : `Coret opsi ${optionLabel(idx)}`
                            }
                            aria-pressed={eliminated}
                            className="px-2.5 sm:px-3 shrink-0 flex items-center justify-center text-[var(--text-tertiary)] hover:text-[var(--text-primary)] border-l border-[var(--glass-border)]/60 rounded-r-2xl cursor-pointer"
                          >
                            <Strikethrough className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>

              {showInstantDiscussion && (
                <div className="pt-2 space-y-2.5">
                  <QuestionDiscussion question={currentQuestion} userAnswer={currentAnswer} />
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    {isCurrentLocked && (
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[var(--text-tertiary)]">
                        <Lock className="w-3 h-3" />
                        <span>Jawaban terkunci setelah pembahasan dibuka</span>
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setReportingQuestion(currentQuestion)}
                      className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5 ml-auto"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Laporkan Soal</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <footer className="shrink-0 px-3 sm:px-8 py-2.5 sm:py-3 border-t border-[var(--glass-border)] flex items-center justify-between gap-2 sm:gap-3">
            <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
              <button
                type="button"
                disabled={currentIndex === 0 || submitting}
                onClick={() => jumpTo(currentIndex - 1)}
                className="spatial-popup-btn min-h-[38px] sm:min-h-0 px-2.5 sm:px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1 disabled:opacity-40 whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4 shrink-0" />
                <span>Sebelumnya</span>
              </button>

              {activeQuiz.source === "assessment" &&
                currentAnswer &&
                !showInstantDiscussion &&
                !isCurrentLocked && (
                  <button
                    type="button"
                    disabled={submitting}
                    onClick={clearCurrentAnswer}
                    aria-label="Hapus Pilihan"
                    className="spatial-popup-btn min-h-[38px] sm:min-h-0 px-2.5 sm:px-3 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0 disabled:opacity-40"
                    title="Kosongkan jawaban pada soal ini"
                  >
                    <Eraser className="w-3.5 h-3.5 shrink-0" />
                    <span className="hidden sm:inline">Hapus Pilihan</span>
                  </button>
                )}
            </div>

            <div className="text-[11px] text-[var(--text-tertiary)] hidden xl:block whitespace-nowrap truncate">
              A-E pilih · Enter lanjut · R ragu · N coretan · F peta · ? pintasan
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2 flex-nowrap">
              {currentIndex < questions.length - 1 && (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleOpenSubmitModal}
                  aria-label="Selesai & Nilai"
                  title="Selesai & Nilai"
                  className={cn(
                    "spatial-popup-btn min-h-[38px] sm:min-h-0 px-2.5 sm:px-3.5 py-2 rounded-full text-xs font-semibold items-center gap-1 whitespace-nowrap shrink-0 disabled:opacity-40",
                    drawerOpen ? "inline-flex sm:hidden" : "inline-flex",
                  )}
                >
                  <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Selesai</span>
                  <span className="hidden sm:inline">Selesaikan</span>
                </button>
              )}

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={() => jumpTo(currentIndex + 1)}
                  className="min-h-[38px] sm:min-h-0 px-3 sm:px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1 hover:opacity-90 whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  {activeQuiz.source === "assessment" ? (
                    currentAnswer ? (
                      <>
                        <span className="sm:hidden">Lanjut</span>
                        <span className="hidden sm:inline">Simpan &amp; Lanjutkan</span>
                      </>
                    ) : (
                      <span>Lewati</span>
                    )
                  ) : (
                    <>
                      <span className="sm:hidden">Lanjut</span>
                      <span className="hidden sm:inline">Berikutnya</span>
                    </>
                  )}
                  <ChevronRight className="w-4 h-4 shrink-0" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={submitting}
                  onClick={handleOpenSubmitModal}
                  className="min-h-[38px] sm:min-h-0 px-3.5 sm:px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 whitespace-nowrap shrink-0 disabled:opacity-50"
                >
                  <Send className="w-3.5 h-3.5 shrink-0" />
                  <span className="sm:hidden">Kumpulkan</span>
                  <span className="hidden sm:inline">Kumpulkan Jawaban</span>
                </button>
              )}
            </div>
          </footer>
        </section>

        {/* Single responsive Peta Soal panel (Desktop inline OR Mobile modal drawer, never both) */}
        {drawerOpen && isDesktop && (
          <aside className="flex w-[276px] xl:w-[304px] shrink-0 border-l border-[var(--glass-border)] flex-col overflow-hidden">
            <QuestionMapPanel
              totalQuestions={questions.length}
              answeredCount={answeredCount}
              unansweredCount={unansweredCount}
              flaggedCount={flaggedIndices.length}
              hasMultiSubtests={hasMultiSubtests}
              examSections={examSections}
              mapSubtestFilter={mapSubtestFilter}
              onSelectSubtestFilter={setMapSubtestFilter}
              mapStatusFilter={mapStatusFilter}
              onSelectStatusFilter={setMapStatusFilter}
              visibleMapIndices={visibleMapIndices}
              currentIndex={currentIndex}
              userAnswers={userAnswers}
              flaggedSet={flaggedSet}
              submitting={submitting}
              onJump={handleMapJump}
              onOpenSubmit={handleOpenSubmitModal}
            />
          </aside>
        )}

        {drawerOpen && !isDesktop && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Peta Navigasi Soal"
            className="absolute inset-0 z-20 flex justify-end"
          >
            <div
              className="flex-1 bg-black/45 backdrop-blur-[2px]"
              onClick={handleCloseMobileDrawer}
              aria-hidden="true"
            />
            <aside
              ref={mobileDrawerRef}
              tabIndex={-1}
              className="w-[280px] max-w-[85%] h-full bg-[var(--bg-card)] border-l border-[var(--glass-border)] flex flex-col overflow-hidden shadow-2xl focus:outline-none"
            >
              <QuestionMapPanel
                totalQuestions={questions.length}
                answeredCount={answeredCount}
                unansweredCount={unansweredCount}
                flaggedCount={flaggedIndices.length}
                hasMultiSubtests={hasMultiSubtests}
                examSections={examSections}
                mapSubtestFilter={mapSubtestFilter}
                onSelectSubtestFilter={setMapSubtestFilter}
                mapStatusFilter={mapStatusFilter}
                onSelectStatusFilter={setMapStatusFilter}
                visibleMapIndices={visibleMapIndices}
                currentIndex={currentIndex}
                userAnswers={userAnswers}
                flaggedSet={flaggedSet}
                submitting={submitting}
                onJump={handleMapJump}
                onOpenSubmit={handleOpenSubmitModal}
                onCloseDrawer={handleCloseMobileDrawer}
              />
            </aside>
          </div>
        )}
      </div>
    </SpatialPopupSheet>
  );
};
