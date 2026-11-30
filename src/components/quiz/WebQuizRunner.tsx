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
import { useKarirfyData } from "../../contexts/KarirfyDataContext";
import { fetchQuizQuestions } from "../../lib/questionService";
import {
  areAnswersEqual,
  evaluateQuizSession,
  getRunnerSubtestMeta,
  getSkdSubtestKey,
  getSkdTopicDisplayLabel,
} from "../../lib/quizGrading";
import { optionLabel } from "../../lib/questionOptions";
import { rankedSelections, saveWeekendAnswers } from "../../lib/weekendTryoutService";
import { SpatialPopupSheet } from "../layout/SpatialPopupSheet";
import { useModalDialog } from "../../hooks/useModalDialog";
import { QuestionDiscussion } from "./QuestionDiscussion";
import { QuestionReportModal } from "./QuestionReportModal";
import { QuestionVisual } from "./QuestionVisual";
import { cn } from "../../lib/utils";
import type { CpnsQuotaTrack, QuestionItem, QuizFontSize } from "../../types";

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

function getCpnsTrackBriefingLabel(track: CpnsQuotaTrack): { name: string; rule: string } {
  if (track === "cumlaude_diaspora") {
    return { name: "Cum Laude / Diaspora", rule: "Total minimal 311 · TIU minimal 85" };
  }
  if (track === "disabilitas_papua") {
    return { name: "Disabilitas / Putra-Putri Papua", rule: "Total minimal 286 · TIU minimal 60" };
  }
  return { name: "Formasi Umum", rule: "TWK 65 · TIU 80 · TKP 166" };
}

export const WebQuizRunner: React.FC = () => {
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
  const [briefingPending, setBriefingPending] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [userAnswers, setUserAnswers] = useState<(string | null)[]>([]);
  const [flaggedIndices, setFlaggedIndices] = useState<number[]>([]);
  const [secondsLeft, setSecondsLeft] = useState<number>(0);
  const [fontSize, setFontSize] = useState<QuizFontSize>("md");
  const [confirmExit, setConfirmExit] = useState(false);
  const [confirmSubmit, setConfirmSubmit] = useState(false);
  const [showShortcuts, setShowShortcuts] = useState(false);
  const [reportingQuestion, setReportingQuestion] = useState<QuestionItem | null>(null);
  const confirmSubmitRef = useModalDialog({
    open: confirmSubmit,
    onClose: () => setConfirmSubmit(false),
  });
  const confirmExitRef = useModalDialog({
    open: confirmExit,
    onClose: () => setConfirmExit(false),
  });
  const shortcutsRef = useModalDialog({
    open: showShortcuts,
    onClose: () => setShowShortcuts(false),
  });
  const [mapSubtestFilter, setMapSubtestFilter] = useState<string>("ALL");
  const [mapStatusFilter, setMapStatusFilter] = useState<"ALL" | "UNANSWERED" | "FLAGGED">("ALL");
  const [eliminatedMap, setEliminatedMap] = useState<Record<string, string[]>>({});
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [scratchpadText, setScratchpadText] = useState("");
  const [studyFeedbackOn, setStudyFeedbackOn] = useState(false);
  const [currentQuestionSec, setCurrentQuestionSec] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState<boolean>(() =>
    typeof window !== "undefined" ? window.innerWidth >= 1024 : true,
  );

  const startedAtRef = useRef<number>(Date.now());
  const durationsRef = useRef<number[]>([]);
  const lastSwitchRef = useRef<number>(Date.now());
  const readingScrollRef = useRef<HTMLDivElement | null>(null);
  const deadlineMsRef = useRef<number | null>(null);
  const secondsLeftRef = useRef<number>(0);
  const submittingRef = useRef<boolean>(false);
  const questionsRef = useRef<QuestionItem[]>([]);
  const userAnswersRef = useRef<(string | null)[]>([]);
  const firstAnswersRef = useRef<(string | null)[]>([]);
  const answerSwitchCountsRef = useRef<number[]>([]);
  const flaggedIndicesRef = useRef<number[]>([]);
  const currentIndexRef = useRef<number>(0);

  questionsRef.current = questions;
  userAnswersRef.current = userAnswers;
  flaggedIndicesRef.current = flaggedIndices;
  currentIndexRef.current = currentIndex;

  useEffect(() => {
    if (!activeQuiz) return;
    let active = true;
    submittingRef.current = false;
    setSubmitting(false);
    setLoading(true);
    lastSwitchRef.current = Date.now();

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
        const elapsedSec = Math.max(0, resumedDraftSnapshot.elapsedSeconds ?? 0);
        startedAtRef.current = Date.now() - elapsedSec * 1000;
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
        currentIndexRef.current = safePos;
        const baseRemaining =
          activeQuiz.timeLimit > 0
            ? Math.max(1, resumedDraftSnapshot.remainingSeconds ?? activeQuiz.timeLimit * 60)
            : 0;
        const resolvedRemaining = computeInitialSeconds(baseRemaining);
        deadlineMsRef.current =
          activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline
            ? Date.now() + resolvedRemaining * 1000
            : null;
        secondsLeftRef.current = resolvedRemaining;
        setQuestions(items);
        setUserAnswers(safeAnswers);
        setFlaggedIndices(safeFlags);
        setCurrentIndex(safePos);
        setMapSubtestFilter("ALL");
        setMapStatusFilter("ALL");
        setEliminatedMap({});
        setScratchpadOpen(false);
        setScratchpadText("");
        setStudyFeedbackOn(activeQuiz.source === "exercise" && Boolean(activeQuiz.instantFeedback));
        setCurrentQuestionSec(safeDurations[safePos] ?? 0);
        setSecondsLeft(resolvedRemaining);
        setBriefingPending(false);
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
        const configuredSec = activeQuiz.timeLimit > 0 ? activeQuiz.timeLimit * 60 : 0;
        const initialSeconds = computeInitialSeconds(configuredSec);
        const shouldShowBriefing =
          activeQuiz.source === "assessment" &&
          activeQuiz.timeLimit > 0 &&
          !activeQuiz.customQuestions?.length &&
          !activeQuiz.weekendEventId &&
          isSkdSessionConfig(activeQuiz) &&
          safeItems.length > 0;
        deadlineMsRef.current =
          !shouldShowBriefing && (activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline)
            ? Date.now() + initialSeconds * 1000
            : null;
        secondsLeftRef.current = initialSeconds;
        durationsRef.current = safeItems.map(() => 0);
        questionsRef.current = safeItems;
        userAnswersRef.current = initial;
        firstAnswersRef.current = [...initial];
        answerSwitchCountsRef.current = safeItems.map(() => 0);
        flaggedIndicesRef.current = [];
        currentIndexRef.current = 0;
        setQuestions(safeItems);
        setUserAnswers(initial);
        setFlaggedIndices([]);
        setCurrentIndex(0);
        setMapSubtestFilter("ALL");
        setMapStatusFilter("ALL");
        setEliminatedMap({});
        setScratchpadOpen(false);
        setScratchpadText("");
        setStudyFeedbackOn(activeQuiz.source === "exercise" && Boolean(activeQuiz.instantFeedback));
        setCurrentQuestionSec(0);
        setSecondsLeft(initialSeconds);
        setBriefingPending(shouldShowBriefing);
        setLoading(false);
      } catch {
        if (!active) return;
        deadlineMsRef.current = null;
        secondsLeftRef.current = 0;
        durationsRef.current = [];
        questionsRef.current = [];
        userAnswersRef.current = [];
        setQuestions([]);
        setUserAnswers([]);
        setFlaggedIndices([]);
        setCurrentIndex(0);
        setSecondsLeft(0);
        setBriefingPending(false);
        setLoading(false);
      }
    };

    void load();
    return () => {
      active = false;
    };
  }, [activeQuiz, resumedDraftSnapshot]);

  const buildDraftSnapshot = useCallback(() => {
    if (!activeQuiz || questionsRef.current.length === 0) return null;
    const elapsedSeconds = Math.max(0, Math.round((Date.now() - startedAtRef.current) / 1000));
    const currentRemaining =
      deadlineMsRef.current !== null
        ? Math.max(0, Math.ceil((deadlineMsRef.current - Date.now()) / 1000))
        : secondsLeftRef.current;
    return {
      config: activeQuiz,
      questions: questionsRef.current,
      answers: userAnswersRef.current,
      firstAnswers: [...firstAnswersRef.current],
      answerSwitchCounts: [...answerSwitchCountsRef.current],
      flags: flaggedIndicesRef.current,
      position: currentIndexRef.current,
      startedAt: startedAtRef.current,
      durations: [...durationsRef.current],
      fromOfflinePack: Boolean(activeQuiz.fromOfflinePack),
      remainingSeconds:
        activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline ? currentRemaining : undefined,
      elapsedSeconds,
      updatedAt: Date.now(),
    };
  }, [activeQuiz]);

  const handleStartFromBriefing = useCallback(() => {
    const now = Date.now();
    startedAtRef.current = now;
    lastSwitchRef.current = now;
    if (activeQuiz && (activeQuiz.timeLimit > 0 || activeQuiz.weekendDeadline)) {
      deadlineMsRef.current = now + secondsLeftRef.current * 1000;
    }
    setBriefingPending(false);
  }, [activeQuiz]);

  // Persist draft only when answers, flags, or question index changes (NOT every timer tick)
  useEffect(() => {
    if (loading || briefingPending || !activeQuiz || questions.length === 0 || submittingRef.current) return;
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
    const deltaSec = Math.max(0, Math.round((now - lastSwitchRef.current) / 1000));
    durationsRef.current[idx] = (durationsRef.current[idx] || 0) + deltaSec;
    lastSwitchRef.current = now;
  }, []);

  const handleSaveAndPauseExit = () => {
    recordDwell(currentIndexRef.current);
    const snap = buildDraftSnapshot();
    setConfirmExit(false);
    pauseAndSaveQuizSession(snap);
  };

  const submitQuiz = useCallback(async () => {
    const activeQuestions = questionsRef.current;
    if (submittingRef.current || !activeQuiz || activeQuestions.length === 0) return;
    submittingRef.current = true;
    setSubmitting(true);
    setConfirmSubmit(false);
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
        return;
      }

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
          cpnsQuotaTrack: activeQuiz.cpnsQuotaTrack ?? cpnsQuotaTrack,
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
    } catch {
      submittingRef.current = false;
      setSubmitting(false);
    }
  }, [activeQuiz, recordDwell, cpnsQuotaTrack, completeQuizSession]);

  const submitQuizRef = useRef(submitQuiz);
  submitQuizRef.current = submitQuiz;

  // Stable single wall-clock countdown interval (never resets on option clicks)
  useEffect(() => {
    if (loading || briefingPending || !activeQuiz || deadlineMsRef.current === null) return;
    const tick = () => {
      if (submittingRef.current || deadlineMsRef.current === null) return;
      const remaining = Math.max(0, Math.ceil((deadlineMsRef.current - Date.now()) / 1000));
      secondsLeftRef.current = remaining;
      setSecondsLeft(remaining);
      if (remaining <= 0) {
        window.clearInterval(timer);
        void submitQuizRef.current();
      }
    };
    const timer = window.setInterval(tick, 1000);
    tick();
    return () => window.clearInterval(timer);
  }, [loading, briefingPending, activeQuiz]);

  useEffect(() => {
    if (loading || briefingPending || !activeQuiz || questions.length === 0) return;
    setCurrentQuestionSec(durationsRef.current[currentIndex] || 0);
    const id = window.setInterval(() => {
      setCurrentQuestionSec((prev) => prev + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [loading, briefingPending, activeQuiz, questions.length, currentIndex]);

  const jumpTo = useCallback(
    (nextIdx: number) => {
      if (nextIdx < 0 || nextIdx >= questions.length) return;
      recordDwell(currentIndex);
      setCurrentIndex(nextIdx);
      readingScrollRef.current?.scrollTo({ top: 0, behavior: "smooth" });
    },
    [questions.length, recordDwell, currentIndex],
  );

  const toggleEliminate = useCallback((questionId: string, optionId: string) => {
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
      const idx = currentIndexRef.current;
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
    const idx = currentIndexRef.current;
    if (userAnswersRef.current[idx] == null) return;
    const next = [...userAnswersRef.current];
    next[idx] = null;
    userAnswersRef.current = next;
    setUserAnswers(next);
    if (activeQuiz?.weekendEventId && questionsRef.current.length > 0) {
      void saveWeekendAnswers(
        activeQuiz.weekendEventId,
        rankedSelections(questionsRef.current, next),
        false,
      );
    }
  }, [activeQuiz?.weekendEventId]);

  const toggleFlag = () => {
    setFlaggedIndices((prev) =>
      prev.includes(currentIndex)
        ? prev.filter((x) => x !== currentIndex)
        : [...prev, currentIndex],
    );
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (loading || briefingPending || !questions.length) return;
      if (reportingQuestion) return;
      if (confirmExit || confirmSubmit || showShortcuts) {
        if (e.key === "Escape") {
          setConfirmExit(false);
          setConfirmSubmit(false);
          setShowShortcuts(false);
        }
        return;
      }
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && ["INPUT", "TEXTAREA", "SELECT"].includes(target.tagName)) return;

      const key = e.key.toUpperCase();
      if (e.key === "?") {
        e.preventDefault();
        setShowShortcuts((prev) => !prev);
        return;
      }
      if (e.key === "Escape") {
        setConfirmExit(true);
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
  }, [loading, briefingPending, questions, currentIndex, confirmExit, confirmSubmit, showShortcuts, reportingQuestion, selectOption, jumpTo]);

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
              onClick={closeQuizSession}
              aria-label="Batalkan sesi"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center shrink-0"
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
              onClick={closeQuizSession}
              aria-label="Tutup"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center shrink-0"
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
            onClick={closeQuizSession}
            className="px-4 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold"
          >
            Kembali ke Workstation
          </button>
        </div>
      </SpatialPopupSheet>
    );
  }

  if (briefingPending) {
    const activeTrack = activeQuiz.cpnsQuotaTrack ?? cpnsQuotaTrack;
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
              onClick={closeQuizSession}
              aria-label="Batalkan sesi"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            >
              <X className="w-4 h-4" />
            </button>
          </>
        }
      >
        <div className="flex-1 min-h-0 slab-scroll flex items-center justify-center p-5 sm:p-8">
          <div className="w-full max-w-2xl apple-sub-box p-5 sm:p-6 rounded-[20px] border border-[var(--glass-border)] space-y-5">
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
                onClick={closeQuizSession}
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
  const isFlagged = flaggedIndices.includes(currentIndex);
  const isBookmarked = Boolean(savedQuestionsMap[currentQuestion.id]?.isBookmarked);
  const answeredCount = userAnswers.filter(Boolean).length;
  const unansweredCount = Math.max(0, questions.length - answeredCount);
  const progressPct = questions.length ? Math.round((answeredCount / questions.length) * 100) : 0;

  const stemFontClass =
    fontSize === "sm"
      ? "text-[14.5px] leading-[1.72]"
      : fontSize === "lg"
        ? "text-[18.5px] leading-[1.82]"
        : "text-[16px] leading-[1.78]";

  const optionFontClass =
    fontSize === "sm"
      ? "text-[13px] leading-relaxed"
      : fontSize === "lg"
        ? "text-[16px] leading-relaxed"
        : "text-[14.5px] leading-relaxed";

  const cycleFontSize = () => {
    setFontSize((prev) => (prev === "sm" ? "md" : prev === "md" ? "lg" : "sm"));
  };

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

  const targetSecPerQuestion =
    activeQuiz.timeLimit > 0 && questions.length > 0
      ? Math.max(15, Math.round((activeQuiz.timeLimit * 60) / questions.length))
      : 0;
  const paceOverTarget =
    targetSecPerQuestion > 0 && currentQuestionSec > Math.round(targetSecPerQuestion * 1.25);

  const isLongPassage =
    !currentQuestion.visual &&
    !currentQuestion.imageUrl &&
    currentQuestion.question.trim().length >= 340;

  const canUseStudyFeedback = activeQuiz.source === "exercise";
  const showInstantDiscussion =
    canUseStudyFeedback && studyFeedbackOn && Boolean(currentAnswer);

  const bestScoreForCurrent = currentQuestionWeighted
    ? Math.max(0, ...Object.values(currentQuestion.scores ?? {}).map((v) => Number(v) || 0))
    : 0;

  const eliminatedForCurrent = eliminatedMap[currentQuestion.id] ?? [];

  const baseMapIndices =
    hasMultiSubtests && mapSubtestFilter !== "ALL"
      ? examSections.find((s) => s.key === mapSubtestFilter)?.indices ?? questions.map((_, i) => i)
      : questions.map((_, i) => i);

  const visibleMapIndices = baseMapIndices.filter((idx) => {
    if (mapStatusFilter === "UNANSWERED") return !userAnswers[idx];
    if (mapStatusFilter === "FLAGGED") return flaggedIndices.includes(idx);
    return true;
  });

  const renderQuestionMapPanel = (onAfterJump?: () => void) => (
    <>
      <div className="shrink-0 p-4 pb-3 border-b border-[var(--glass-border)]">
        <div className="flex items-center justify-between gap-2">
          <h3 className="text-[11px] font-bold uppercase tracking-wider text-[var(--text-tertiary)]">
            Peta Navigasi Soal
          </h3>
          <span className="text-xs font-bold amount text-[var(--text-primary)]">
            {answeredCount}/{questions.length}
          </span>
        </div>

        {hasMultiSubtests && (
          <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
            <button
              type="button"
              onClick={() => setMapSubtestFilter("ALL")}
              className={cn(
                "px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors",
                mapSubtestFilter === "ALL"
                  ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                  : "border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
              )}
            >
              Semua
            </button>
            {examSections.map((sec) => (
              <button
                key={sec.key}
                type="button"
                onClick={() => setMapSubtestFilter(sec.key)}
                className={cn(
                  "px-2 py-1 rounded-lg text-[10px] font-bold border transition-colors amount",
                  mapSubtestFilter === sec.key
                    ? "bg-[var(--accent)] text-[var(--accent-ink)] border-transparent"
                    : "border-[var(--glass-border)] text-[var(--text-secondary)] hover:text-[var(--text-primary)]",
                )}
              >
                {sec.label} {sec.answered}/{sec.indices.length}
              </button>
            ))}
          </div>
        )}

        <div className="flex flex-wrap items-center gap-1.5 mt-2.5">
          {(
            [
              { id: "ALL", label: "Semua" },
              { id: "UNANSWERED", label: `Kosong (${unansweredCount})` },
              { id: "FLAGGED", label: `Ragu (${flaggedIndices.length})` },
            ] as const
          ).map((flt) => (
            <button
              key={flt.id}
              type="button"
              onClick={() => setMapStatusFilter(flt.id)}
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

        <div className="flex flex-wrap items-center gap-3 mt-2 text-[10px] text-[var(--text-tertiary)]">
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-[var(--text-primary)]" /> Terjawab
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full bg-amber-400" /> Ragu
          </span>
          <span className="inline-flex items-center gap-1">
            <span className="w-2 h-2 rounded-full border border-[var(--glass-border)]" /> Kosong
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
            const isFlg = flaggedIndices.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  jumpTo(idx);
                  onAfterJump?.();
                }}
                className={cn(
                  "h-9 rounded-xl text-xs font-bold transition-colors border relative",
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
        )}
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
    </>
  );

  const overlays = (
    <>
      {confirmSubmit && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4"
          onClick={() => setConfirmSubmit(false)}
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

            <div className="flex items-center justify-end gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={() => setConfirmSubmit(false)}
                className="inner-pseudo-glass px-3.5 py-1.5 rounded-full text-xs font-semibold text-[var(--text-primary)] whitespace-nowrap shrink-0"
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
                  : activeQuiz.weekendEventId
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
            className="dynamic-island-shell relative max-w-[440px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="dynamic-island-specular-rim" />
            <div>
              <h4 id="quiz-confirm-exit-title" className="text-sm font-bold text-[var(--text-primary)]">
                Keluar dari sesi ujian?
              </h4>
              <p className="text-xs text-[var(--text-tertiary)] leading-relaxed mt-1">
                Simpan draf untuk lanjut nanti, atau hapus sesi untuk mengulang dari awal.
              </p>
            </div>
            <div className="flex items-center justify-between gap-2 flex-nowrap pt-0.5">
              <button
                type="button"
                onClick={closeQuizSession}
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
                  onClick={handleSaveAndPauseExit}
                  className="px-4 py-1.5 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold whitespace-nowrap shrink-0 hover:opacity-90 transition-opacity"
                >
                  Simpan Draf
                </button>
              </div>
            </div>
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
            className="dynamic-island-shell relative max-w-[400px] w-full p-4 sm:p-5 space-y-3.5 focus:outline-none"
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
                ["← / →", "Soal sebelum / lanjut"],
                ["F", "Buka / tutup peta soal"],
                ["N", "Buka / tutup coretan"],
                ["?", "Tampilkan pintasan"],
                ["Esc", "Keluar / tutup dialog"],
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
            <span className="spatial-popup-btn px-2 sm:px-2.5 py-1 rounded-full text-[11px] sm:text-xs font-bold amount shrink-0 whitespace-nowrap">
              <span className="hidden sm:inline">Soal </span>
              {currentIndex + 1}/{questions.length}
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
            {activeQuiz.timeLimit > 0 && (
              <div
                className={cn(
                  "px-2 sm:px-3 py-1 sm:py-1.5 rounded-full flex items-center gap-1 sm:gap-1.5 text-[11px] sm:text-xs font-bold amount border whitespace-nowrap",
                  secondsLeft <= 300
                    ? "bg-red-500/15 border-red-500/50 text-red-500 dark:text-red-300"
                    : secondsLeft <= 600
                      ? "bg-amber-500/15 border-amber-500/45 text-amber-500 dark:text-amber-300"
                      : "spatial-popup-btn",
                )}
              >
                <Clock className="w-3 h-3 sm:w-3.5 sm:h-3.5 shrink-0" />
                <span>{formatCatCountdown(secondsLeft)}</span>
              </div>
            )}

            {canUseStudyFeedback && (
              <button
                type="button"
                onClick={() => setStudyFeedbackOn((prev) => !prev)}
                aria-pressed={studyFeedbackOn}
                title="Mode Belajar: tampilkan pembahasan langsung setelah memilih jawaban"
                className={cn(
                  "spatial-popup-btn w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1",
                  studyFeedbackOn
                    ? "border-emerald-500/50 text-emerald-600 dark:text-emerald-300"
                    : "text-[var(--text-secondary)]",
                )}
              >
                <BookOpenCheck className="w-3.5 h-3.5" />
                <span className="hidden md:inline">
                  {studyFeedbackOn ? "Belajar: Aktif" : "Mode Belajar"}
                </span>
              </button>
            )}

            <button
              type="button"
              onClick={() => setScratchpadOpen((prev) => !prev)}
              aria-expanded={scratchpadOpen}
              title="Buka/tutup catatan coretan (Pintasan: N)"
              aria-label="Catatan coretan"
              className={cn(
                "spatial-popup-btn w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1",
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
              className="spatial-popup-btn w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1"
            >
              <Type className="w-3.5 h-3.5" />
              <span className="hidden sm:inline uppercase">{fontSize}</span>
            </button>

            <button
              type="button"
              onClick={() => toggleBookmark(currentQuestion)}
              title={isBookmarked ? "Hapus dari tersimpan" : "Simpan soal"}
              aria-label={isBookmarked ? "Hapus dari tersimpan" : "Simpan soal"}
              className={cn(
                "spatial-popup-btn w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1",
                !isBookmarked && "text-[var(--text-secondary)]",
              )}
            >
              <Bookmark className={cn("w-3.5 h-3.5", isBookmarked && "fill-current")} />
              <span className="hidden md:inline">{isBookmarked ? "Tersimpan" : "Simpan"}</span>
            </button>

            <button
              type="button"
              onClick={toggleFlag}
              title="Tandai ragu-ragu"
              aria-label="Tandai ragu-ragu"
              className={cn(
                "spatial-popup-btn w-8 h-8 md:w-auto md:h-auto md:px-3 md:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1",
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
              onClick={() => setDrawerOpen((prev) => !prev)}
              aria-expanded={drawerOpen}
              aria-label={drawerOpen ? "Tutup Panel Peta" : "Buka Peta Soal"}
              title={drawerOpen ? "Tutup Panel Peta (Pintasan: F)" : "Buka Peta Soal (Pintasan: F)"}
              className="spatial-popup-btn w-8 h-8 sm:w-auto sm:h-auto sm:px-3 sm:py-1.5 rounded-full text-xs font-semibold flex items-center justify-center gap-1.5"
            >
              {drawerOpen ? (
                <PanelRightClose className="w-3.5 h-3.5" />
              ) : (
                <PanelRightOpen className="w-3.5 h-3.5" />
              )}
              <span className="hidden sm:inline">{drawerOpen ? "Tutup Panel" : "Buka Peta"}</span>
            </button>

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
              onClick={() => setConfirmExit(true)}
              aria-label="Keluar Sesi"
              title="Keluar Sesi (Esc)"
              className="spatial-popup-btn w-8 h-8 rounded-full flex items-center justify-center"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </>
      }
    >
      {/* Recessed Split Body inside the Wide Pop-up */}
      <div className="relative flex-1 min-h-0 flex overflow-hidden">
        {/* Left / Main Spacious Exam Canvas */}
        <section className="flex-1 min-w-0 flex flex-col overflow-hidden">
          <div
            ref={readingScrollRef}
            className="flex-1 min-h-0 slab-scroll scroll-gpu-layer px-5 sm:px-8 lg:px-10 py-6 lg:py-8"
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
              {activeQuiz.timeLimit >= 10 && secondsLeft > 0 && secondsLeft <= 300 && (
                <div className="rounded-2xl border border-red-500/40 bg-red-500/10 px-3.5 py-2 flex items-center justify-between gap-3 flex-nowrap text-xs text-red-600 dark:text-red-300">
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

              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="px-3 py-1 rounded-full apple-sub-box text-xs font-bold text-[var(--text-primary)]">
                    {showSkdFormatting
                      ? getSkdTopicDisplayLabel(currentQuestion.type)
                      : currentSubtestMeta
                        ? currentSubtestMeta.topicDisplayLabel
                        : currentQuestion.type}
                  </span>
                  {showSkdFormatting && currentQuestionSubtest && (
                    <span className="px-2.5 py-0.5 rounded-full border border-[var(--glass-border)] text-[11px] font-semibold text-[var(--text-secondary)]">
                      {currentQuestionSubtest === "TKP" || currentQuestionWeighted
                        ? "Skala 1-5 · Kosong 0"
                        : "Benar +5 · Salah 0"}
                    </span>
                  )}
                  {currentQuestion.category &&
                    currentQuestion.category.toLowerCase() !== currentQuestion.type.toLowerCase() && (
                      <span className="px-2.5 py-0.5 rounded-full border border-[var(--glass-border)] text-[11px] font-medium text-[var(--text-tertiary)]">
                        {currentQuestion.category}
                      </span>
                    )}
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  {activeQuiz.source === "assessment" && (
                    <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full apple-sub-box text-[11px] font-semibold amount text-[var(--text-secondary)] whitespace-nowrap">
                      <span>
                        Dijawab <strong className="text-[var(--text-primary)]">{answeredCount}/{questions.length}</strong>
                      </span>
                      <span className="opacity-40">·</span>
                      <span>
                        Kosong <strong className="text-[var(--text-primary)]">{unansweredCount}</strong>
                      </span>
                    </span>
                  )}
                  {activeQuiz.challengeMeta && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[var(--accent)]/12 border border-[var(--glass-border)] text-[11px] font-bold text-[var(--text-primary)] whitespace-nowrap">
                      Target {activeQuiz.challengeMeta.challengerName}:{" "}
                      {activeQuiz.challengeMeta.targetScorePct}%
                    </span>
                  )}
                  {targetSecPerQuestion > 0 && (
                    <span
                      title="Durasi pada soal ini dibanding target rata-rata per soal"
                      className={cn(
                        "px-2.5 py-0.5 rounded-full border text-[11px] font-semibold amount inline-flex items-center gap-1",
                        paceOverTarget
                          ? "bg-amber-500/15 border-amber-500/40 text-amber-600 dark:text-amber-300"
                          : "border-[var(--glass-border)] text-[var(--text-tertiary)]",
                      )}
                    >
                      <Timer className="w-3 h-3" />
                      <span>
                        {currentQuestionSec} dtk / target {targetSecPerQuestion} dtk
                      </span>
                    </span>
                  )}
                  {isFlagged && (
                    <span className="px-2.5 py-0.5 rounded-full bg-amber-500/15 border border-amber-500/35 text-amber-500 dark:text-amber-300 text-[11px] font-semibold">
                      Ditandai Ragu-ragu
                    </span>
                  )}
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
                onSelect={selectOption}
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
                    "font-medium text-[var(--text-primary)] whitespace-pre-line",
                    stemFontClass,
                    isLongPassage &&
                      "apple-sub-box p-5 rounded-2xl border border-[var(--glass-border)] lg:sticky lg:top-0",
                  )}
                >
                  {currentQuestion.question}
                </div>

                <div className="space-y-2.5 pt-1">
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

                    return (
                      <div
                        key={opt.id}
                        onContextMenu={(e) => {
                          e.preventDefault();
                          if (!selected) toggleEliminate(currentQuestion.id, opt.id);
                        }}
                        className={cn(
                          "w-full rounded-2xl flex items-stretch border transition-all",
                          feedbackTone,
                          eliminated && "opacity-45",
                        )}
                      >
                        <button
                          type="button"
                          onClick={() => selectOption(opt.id)}
                          className="flex-1 min-w-0 p-3.5 sm:p-4 text-left flex items-start justify-between gap-3 cursor-pointer"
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
                              {opt.text}
                            </span>
                          </div>
                          {selected && <Check className="w-4 h-4 shrink-0 mt-1" />}
                        </button>

                        {!selected && !showInstantDiscussion && (
                          <button
                            type="button"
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
                  <div className="flex justify-end">
                    <button
                      type="button"
                      onClick={() => setReportingQuestion(currentQuestion)}
                      className="inner-pseudo-glass px-3 py-1.5 rounded-full text-[11px] font-semibold text-[var(--text-tertiary)] hover:text-[var(--text-primary)] inline-flex items-center gap-1.5"
                    >
                      <Flag className="w-3 h-3" />
                      <span>Laporkan Soal</span>
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          <footer className="shrink-0 px-5 sm:px-8 py-3 border-t border-[var(--glass-border)] flex items-center justify-between gap-3">
            <button
              type="button"
              disabled={currentIndex === 0}
              onClick={() => jumpTo(currentIndex - 1)}
              className="spatial-popup-btn px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1 disabled:opacity-40"
            >
              <ChevronLeft className="w-4 h-4" />
              <span>Sebelumnya</span>
            </button>

            <div className="text-[11px] text-[var(--text-tertiary)] hidden xl:block whitespace-nowrap truncate">
              A-E pilih · N coretan · F peta · ? pintasan
            </div>

            <div className="flex items-center gap-2 flex-nowrap">
              {activeQuiz.source === "assessment" && currentAnswer && !showInstantDiscussion && (
                <button
                  type="button"
                  onClick={clearCurrentAnswer}
                  className="spatial-popup-btn px-3 py-2 rounded-full text-xs font-semibold inline-flex items-center gap-1.5 text-[var(--text-secondary)] hover:text-[var(--text-primary)] whitespace-nowrap shrink-0"
                  title="Kosongkan jawaban pada soal ini"
                >
                  <Eraser className="w-3.5 h-3.5" />
                  <span className="hidden sm:inline">Hapus Pilihan</span>
                </button>
              )}

              {!drawerOpen && (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="spatial-popup-btn px-3.5 py-2 rounded-full text-xs font-semibold hidden sm:inline-flex items-center gap-1.5 whitespace-nowrap shrink-0"
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Selesaikan</span>
                </button>
              )}

              {currentIndex < questions.length - 1 ? (
                <button
                  type="button"
                  onClick={() => jumpTo(currentIndex + 1)}
                  className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1 hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  <span>
                    {activeQuiz.source === "assessment"
                      ? currentAnswer
                        ? "Simpan & Lanjutkan"
                        : "Lewati"
                      : "Berikutnya"}
                  </span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setConfirmSubmit(true)}
                  className="px-5 py-2 rounded-full bg-[var(--accent)] text-[var(--accent-ink)] text-xs font-bold flex items-center gap-1.5 hover:opacity-90 whitespace-nowrap shrink-0"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Kumpulkan Jawaban</span>
                </button>
              )}
            </div>
          </footer>
        </section>

        {/* Right Collapsible Peta Soal Drawer (Desktop Inline) */}
        {drawerOpen && (
          <aside className="hidden lg:flex w-[276px] xl:w-[304px] shrink-0 border-l border-[var(--glass-border)] flex-col overflow-hidden">
            {renderQuestionMapPanel()}
          </aside>
        )}

        {/* Right Slide-Over Peta Soal Drawer (Mobile & Tablet < lg) */}
        {drawerOpen && (
          <div className="lg:hidden absolute inset-0 z-20 flex justify-end">
            <div
              className="flex-1 bg-black/45 backdrop-blur-[2px]"
              onClick={() => setDrawerOpen(false)}
              aria-hidden="true"
            />
            <aside className="w-[280px] max-w-[85%] h-full bg-[var(--bg-card)] border-l border-[var(--glass-border)] flex flex-col overflow-hidden shadow-2xl">
              {renderQuestionMapPanel(() => setDrawerOpen(false))}
            </aside>
          </div>
        )}
      </div>
    </SpatialPopupSheet>
  );
};
